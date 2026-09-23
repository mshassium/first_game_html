package com.first.game.ui.table.rig

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureAtlas
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Affine2
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.utils.JsonReader
import com.badlogic.gdx.utils.JsonValue

/**
 * Скелетная фигурка на сетках с весами (E9 р.6) — как mesh-вложения Spine.
 *
 * Персонаж — один цельный рисунок правильной анатомии, разрезанный на слои
 * (ноги, тело с головой, две руки, посох, магия; `tools/artlab/rigbuild.py`).
 * Каждый слой покрыт сеткой, вершины привязаны к 1–3 костям весами: сгиб локтя,
 * колена, шеи плавный, швов между частями нет. Выражения лица — наплыв заплатки,
 * привязанной к голове.
 *
 * Кости: таз → позвоночник → голова (→ колпак/пучок), плечи → предплечья;
 * ноги решаются обратной кинематикой — ступни стоят, где велено, колени гнутся
 * сами. Посох и магия не вращаются с рукой, а следуют за кистью, сохраняя свою
 * вертикаль, — как в руке у настоящего человека.
 *
 * Координаты рисунка: пиксели, ось Y вниз. Каналы позы ([Ch]) — ось Y вверх.
 */
class Rig(val character: String, private val atlas: TextureAtlas, json: JsonValue) {

    private class Bone(val name: String, val parent: Int, val x: Float, val y: Float, val tx: Float, val ty: Float)

    private class Layer(
        val region: TextureRegion?,
        val x: Float, val y: Float, val w: Float, val h: Float,
        val cols: Int, val rows: Int,
        val bones: Array<IntArray>, val weights: Array<FloatArray>, val cells: IntArray,
    ) {
        val count = (cols + 1) * (rows + 1)
        val restX = FloatArray(count) { x + w * (it % (cols + 1)) / cols }
        val restY = FloatArray(count) { y + h * (it / (cols + 1)) / rows }
        val outX = FloatArray(count)
        val outY = FloatArray(count)
    }

    private val bones: List<Bone> = json.get("bones").map {
        Bone(it.getString("name"), it.getInt("parent"), it.getFloat("x"), it.getFloat("y"), it.getFloat("tx"), it.getFloat("ty"))
    }

    private fun bone(name: String) = bones.indexOfFirst { it.name == name }
    private val world = Array(bones.size) { Affine2() }

    private fun layer(v: JsonValue, regionName: String) = Layer(
        atlas.findRegion(regionName),
        v.getFloat("x"), v.getFloat("y"), v.getFloat("w"), v.getFloat("h"), v.getInt("cols"), v.getInt("rows"),
        v.get("weights").map { vw -> vw.map { it.getInt(0) }.toIntArray() }.toTypedArray(),
        v.get("weights").map { vw -> vw.map { it.getFloat(1) }.toFloatArray() }.toTypedArray(),
        v.get("cells").asIntArray(),
    )

    private val layers = json.get("layers").associate { it.getString("name") to layer(it, "${character}_${it.getString("name")}") }
    private val faces = json.get("faces").associate { it.getString("name") to layer(it, "${character}_face_${it.getString("name")}") }

    val floorY = json.getFloat("floor")
    private val footL = json.get("feet").get("l").let { Vector2(it.getFloat(0), it.getFloat(1)) }
    private val footR = json.get("feet").get("r").let { Vector2(it.getFloat(0), it.getFloat(1)) }
    val footCenterX = (footL.x + footR.x) / 2f

    /** Рост фигурки в рисунке: рисунок обрезан по макушке, поэтому это Y подошв. */
    val restHeight: Float = floorY

    // --- ноги: двухзвенная обратная кинематика -------------------------------------

    private inner class Leg(thighName: String, shinName: String, val foot: Vector2, val outward: Float) {
        val thigh = bone(thighName)
        val shin = bone(shinName)
        val hip = Vector2(bones[thigh].x, bones[thigh].y)
        val l1 = Vector2.dst(hip.x, hip.y, bones[thigh].tx, bones[thigh].ty)
        val l2 = Vector2.dst(bones[shin].x, bones[shin].y, foot.x, foot.y)
        val restKnee = Vector2()
        var restThigh = 0f
        var restShin = 0f
        val knee = Vector2()
        var thighAngle = 0f
        var shinAngle = 0f

        init {
            solve(hip, foot)
            restKnee.set(knee)
            restThigh = thighAngle
            restShin = shinAngle
        }

        /** Колени уходят наружу — естественный присед в фас. */
        fun solve(h: Vector2, f: Vector2) {
            val dx = f.x - h.x
            val dy = f.y - h.y
            val d = Vector2.len(dx, dy).coerceIn(1f, (l1 + l2) * 0.9995f)
            val base = MathUtils.atan2(dy, dx)
            val a = kotlin.math.acos(((l1 * l1 + d * d - l2 * l2) / (2f * l1 * d)).coerceIn(-1f, 1f))
            thighAngle = base + outward * a
            knee.set(h.x + MathUtils.cos(thighAngle) * l1, h.y + MathUtils.sin(thighAngle) * l1)
            shinAngle = MathUtils.atan2(f.y - knee.y, f.x - knee.x)
        }
    }

    // Левая нога (слева на экране): колено наружу — к меньшему x (в рисунке Y вниз).
    private val legL = Leg("thigh_l", "shin_l", footL, outward = 1f)
    private val legR = Leg("thigh_r", "shin_r", footR, outward = -1f)

    // --- решение позы ---------------------------------------------------------------

    private val tmp = Vector2()
    private val hipW = Vector2()
    private val footT = Vector2()
    private var headPrev = 0f
    private var extraAngle = 0f
    private var extraVel = 0f

    /** Где кисть с магией и кисть с посохом в этом кадре (пиксели рисунка). */
    val magicHand = Vector2()
    private val propHand = Vector2()
    private val magicRest = Vector2()
    private val propRest = Vector2()
    private val propMatrix = Affine2()
    private var propY = 0f
    private var propRot = 0f

    init {
        bones[bone("magic")].let { magicRest.set(it.x, it.y) }
        bones[bone("fore_o")].let { propRest.set(it.tx, it.ty) }
    }

    fun solve(p: FloatArray, delta: Float) {
        for ((i, b) in bones.withIndex()) {
            val m = world[i]
            if (b.parent < 0) m.idt() else m.set(world[b.parent])
            var angle = 0f
            var sy = 1f
            when (b.name) {
                "root" -> m.translate(p[Ch.PELVIS_X.ordinal], -p[Ch.PELVIS_Y.ordinal])
                "spine" -> {
                    angle = p[Ch.SPINE.ordinal]
                    sy = 1f + p[Ch.BREATH.ordinal]
                }
                "head" -> angle = p[Ch.HEAD.ordinal]
                "extra" -> angle = p[Ch.EXTRA.ordinal] + extraAngle
                "upper_m" -> angle = p[Ch.ARM_M.ordinal]
                "fore_m" -> angle = p[Ch.ELBOW_M.ordinal]
                "upper_o" -> angle = -p[Ch.ARM_O.ordinal]
                "fore_o" -> angle = -p[Ch.ELBOW_O.ordinal]
                else -> continue
            }
            // Каналы — против часовой в осях с Y вверх; в рисунке Y вниз, поэтому знак меняется.
            m.translate(b.x, b.y).rotate(-angle).scale(1f, sy).translate(-b.x, -b.y)
        }

        // Инерция колпака/пучка: отстают от поворота головы и покачиваются.
        val head = p[Ch.HEAD.ordinal] + p[Ch.SPINE.ordinal]
        if (delta > 0f) {
            val speed = (head - headPrev) / delta
            extraVel += (-extraAngle * EXTRA_STIFF - extraVel * EXTRA_DAMP - speed * EXTRA_DRAG) * delta
            extraAngle = (extraAngle + extraVel * delta).coerceIn(-18f, 18f)
        }
        headPrev = head

        val root = world[bone("root")]
        solveLeg(legL, root, p[Ch.FOOT_LX.ordinal], p[Ch.FOOT_LY.ordinal])
        solveLeg(legR, root, p[Ch.FOOT_RX.ordinal], p[Ch.FOOT_RY.ordinal])

        world[bone("fore_m")].applyTo(magicHand.set(magicRest))
        world[bone("fore_o")].applyTo(propHand.set(propRest))
        propY = p[Ch.PROP_Y.ordinal]
        propRot = p[Ch.PROP_ROT.ordinal]
        // Магия: без вращения, над ладонью, растёт от основания.
        val scale = 1f + p[Ch.MAGIC_SCALE.ordinal]
        world[bone("magic")].idt()
            .translate(magicHand.x, magicHand.y - p[Ch.MAGIC_Y.ordinal])
            .scale(scale, scale)
            .translate(-magicRest.x, -magicRest.y)
    }

    private fun solveLeg(leg: Leg, root: Affine2, dx: Float, dy: Float) {
        root.applyTo(hipW.set(leg.hip))
        footT.set(leg.foot.x + dx, leg.foot.y - dy)
        leg.solve(hipW, footT)
        world[leg.thigh].idt().translate(hipW.x, hipW.y)
            .rotate((leg.thighAngle - leg.restThigh) * MathUtils.radDeg).translate(-leg.hip.x, -leg.hip.y)
        world[leg.shin].idt().translate(leg.knee.x, leg.knee.y)
            .rotate((leg.shinAngle - leg.restShin) * MathUtils.radDeg).translate(-leg.restKnee.x, -leg.restKnee.y)
    }

    // --- отрисовка ------------------------------------------------------------------

    private val vertices = FloatArray(20)
    private val tint = Color()
    private var ox = 0f
    private var oy = 0f
    private var s = 1f

    /**
     * Рисует фигурку: середина ступней покоя — в точке мира ([worldX], [worldY]),
     * масштаб [scale] единиц мира на пиксель рисунка.
     */
    fun draw(batch: Batch, worldX: Float, worldY: Float, scale: Float, alpha: Float, face: Face, faceWeight: Float) {
        s = scale
        ox = worldX - footCenterX * scale
        oy = worldY + floorY * scale
        tint.set(1f, 1f, 1f, alpha)
        layers["legs"]?.let { skin(batch, it) }
        layers["body"]?.let { skin(batch, it) }
        if (faceWeight > 0.01f && face != Face.NEUTRAL) {
            faces[face.name.lowercase()]?.let {
                tint.a = alpha * faceWeight
                skin(batch, it)
                tint.a = alpha
            }
        }
        layers["prop"]?.let { prop ->
            // Посох следует за кистью, держит вертикаль и свой наклон.
            propMatrix.idt().translate(propHand.x, propHand.y - propY)
                .rotate(-propRot).translate(-propRest.x, -propRest.y)
            rigid(batch, prop, propMatrix)
        }
        layers["arm_o"]?.let { skin(batch, it) }
        layers["arm_m"]?.let { skin(batch, it) }
        layers["magic"]?.let { rigid(batch, it, world[bone("magic")]) }
        batch.color = Color.WHITE
    }

    private fun skin(batch: Batch, l: Layer) {
        for (v in 0 until l.count) {
            var x = 0f
            var y = 0f
            val bs = l.bones[v]
            val ws = l.weights[v]
            for (k in bs.indices) {
                world[bs[k]].applyTo(tmp.set(l.restX[v], l.restY[v]))
                x += tmp.x * ws[k]
                y += tmp.y * ws[k]
            }
            l.outX[v] = x
            l.outY[v] = y
        }
        emit(batch, l)
    }

    private fun rigid(batch: Batch, l: Layer, m: Affine2) {
        for (v in 0 until l.count) {
            m.applyTo(tmp.set(l.restX[v], l.restY[v]))
            l.outX[v] = tmp.x
            l.outY[v] = tmp.y
        }
        emit(batch, l)
    }

    private fun emit(batch: Batch, l: Layer) {
        val region = l.region ?: return
        val color = tint.toFloatBits()
        val du = region.u2 - region.u
        val dv = region.v2 - region.v
        val stride = l.cols + 1
        for (c in l.cells) {
            val i = c % stride
            val j = c / stride
            put(0, l, c, color, region.u + du * i / l.cols, region.v + dv * j / l.rows)
            put(5, l, c + stride, color, region.u + du * i / l.cols, region.v + dv * (j + 1) / l.rows)
            put(10, l, c + stride + 1, color, region.u + du * (i + 1) / l.cols, region.v + dv * (j + 1) / l.rows)
            put(15, l, c + 1, color, region.u + du * (i + 1) / l.cols, region.v + dv * j / l.rows)
            batch.draw(region.texture, vertices, 0, 20)
        }
    }

    private fun put(o: Int, l: Layer, v: Int, color: Float, u: Float, vv: Float) {
        vertices[o] = ox + l.outX[v] * s
        vertices[o + 1] = oy - l.outY[v] * s
        vertices[o + 2] = color
        vertices[o + 3] = u
        vertices[o + 4] = vv
    }

    /** Точка рисунка → мир (для искр из ладони). Действительна после [draw]. */
    fun toWorld(x: Float, y: Float, out: Vector2): Vector2 = out.set(ox + x * s, oy - y * s)

    companion object {
        private const val EXTRA_STIFF = 60f
        private const val EXTRA_DAMP = 7f
        private const val EXTRA_DRAG = 0.9f

        fun load(atlas: TextureAtlas): Map<String, Rig> {
            val json = JsonReader().parse(Gdx.files.internal("rig/rig.json"))
            return listOf("wizard", "girl").filter { json.has(it) }.associateWith { Rig(it, atlas, json.get(it)) }
        }
    }
}
