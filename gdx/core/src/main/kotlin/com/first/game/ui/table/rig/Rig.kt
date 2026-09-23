package com.first.game.ui.table.rig

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureAtlas
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.utils.JsonReader
import com.badlogic.gdx.utils.JsonValue

/**
 * Скелет фигурки (E9 р.5): персонаж собран из нарисованных частей, как
 * бумажная кукла для скелетной анимации.
 *
 * Кости: таз (корень) → туловище → голова и руки; ноги висят на тазу и решаются
 * обратной кинематикой — ступни стоят, где им велено (на подставке), а колени
 * сгибаются сами, когда таз опускается. Геометрия частей (суставы в долях
 * картинки) лежит в `rig/rig.json`, картинки — в атласе `rig`.
 *
 * Пространство фигурки: пиксели листа частей, ось Y вверх, таз в начале координат.
 */
class Rig(val character: String, atlas: TextureAtlas, geometry: JsonValue) {

    private class Part(val region: TextureRegion?, val w: Float, val h: Float, private val g: JsonValue) {
        /** Точка картинки → вектор от [origin] в пространстве фигурки (Y вверх). */
        fun vec(key: String, origin: String, out: Vector2): Vector2 {
            val p = g.get(key)
            val o = g.get(origin)
            return out.set((p.getFloat(0) - o.getFloat(0)) * w, -(p.getFloat(1) - o.getFloat(1)) * h)
        }

        fun point(key: String): Vector2 = g.get(key).let { Vector2(it.getFloat(0) * w, it.getFloat(1) * h) }
        fun has(key: String) = g.has(key)
    }

    private val parts = mutableMapOf<String, Part>()

    init {
        for (entry in geometry) {
            parts[entry.name] = Part(atlas.findRegion("${character}_${entry.name}"), entry.getFloat("w"), entry.getFloat("h"), entry)
        }
    }

    private fun part(name: String) = parts.getValue(name)
    val isWizard = character == "wizard"

    // Покой: векторы суставов и длины звеньев ног.
    private val torsoNeck = part("torso").vec("neck", "pivot", Vector2())
    private val torsoShL = part("torso").vec("sh_l", "pivot", Vector2())
    private val torsoShR = part("torso").vec("sh_r", "pivot", Vector2())
    private val hipL = part("torso").vec("hip_l", "pivot", Vector2())
    private val hipR = part("torso").vec("hip_r", "pivot", Vector2())
    private val upperLVec = part("upper_l").vec("dist", "prox", Vector2())
    private val upperRVec = part("upper_r").vec("dist", "prox", Vector2())
    private val foreLVec = part("fore_l").vec("dist", "prox", Vector2())
    private val foreRVec = part("fore_r").vec("dist", "prox", Vector2())

    private inner class Leg(side: String, val hip: Vector2) {
        val thigh = part("thigh_$side")
        val shin = part("shin_$side")
        val thighVec = thigh.vec("dist", "prox", Vector2())
        val shinVec = shin.vec("dist", "prox", Vector2())
        val l1 = thighVec.len()
        val l2 = shinVec.len()
        val thighRest = thighVec.angleDeg()
        val shinRest = shinVec.angleDeg()
        /** Где ступня стоит в покое — туда её держит решатель. */
        val restFoot = Vector2(hip).add(thighVec).add(shinVec)
        /**
         * С какой стороны колено. Из двух решений треугольника берём то, что в покое
         * даёт нарисованный угол бедра, — так нога не выворачивается.
         */
        val bend: Float = run {
            val d = Vector2(restFoot).sub(hip)
            val base = MathUtils.atan2(d.y, d.x)
            val a = kotlin.math.acos(((l1 * l1 + d.len2() - l2 * l2) / (2f * l1 * d.len())).coerceIn(-1f, 1f))
            val rest = thighRest * MathUtils.degRad
            fun diff(x: Float) = kotlin.math.abs(MathUtils.atan2(MathUtils.sin(x - rest), MathUtils.cos(x - rest)))
            if (diff(base - a) <= diff(base + a)) 1f else -1f
        }

        // Решение на текущий кадр.
        val hipW = Vector2()
        val knee = Vector2()
        var thighRot = 0f
        var shinRot = 0f

        fun solve(pelvis: Vector2, footDx: Float, footDy: Float) {
            hipW.set(pelvis).add(hip)
            val fx = restFoot.x + footDx
            val fy = restFoot.y + footDy
            var dx = fx - hipW.x
            var dy = fy - hipW.y
            val dist = Vector2.len(dx, dy).coerceIn(1f, (l1 + l2) * 0.999f)
            val base = MathUtils.atan2(dy, dx)
            val cosA = ((l1 * l1 + dist * dist - l2 * l2) / (2f * l1 * dist)).coerceIn(-1f, 1f)
            val a = kotlin.math.acos(cosA)
            val thighAngle = base - bend * a
            knee.set(hipW.x + MathUtils.cos(thighAngle) * l1, hipW.y + MathUtils.sin(thighAngle) * l1)
            dx = fx - knee.x
            dy = fy - knee.y
            thighRot = thighAngle * MathUtils.radDeg - thighRest
            shinRot = MathUtils.atan2(dy, dx) * MathUtils.radDeg - shinRest
        }
    }

    private val legL = Leg("l", hipL)
    private val legR = Leg("r", hipR)

    /** Рост фигурки в покое (от подошв до макушки) — для масштаба на столе. */
    val restHeight: Float
    /** Y подошв в покое — «пол» фигурки. */
    val floorY: Float
    /** Середина между ступнями в покое: этой точкой фигурка ставится на подставку. */
    val footCenterX: Float

    init {
        val head = part("head")
        val neckToTop = head.point("pivot").y
        floorY = minOf(legL.restFoot.y, legR.restFoot.y)
        footCenterX = (legL.restFoot.x + legR.restFoot.x) / 2f
        restHeight = torsoNeck.y + neckToTop - floorY
    }

    // --- решение позы -------------------------------------------------------------

    private val pelvis = Vector2()
    private val torsoPos = Vector2()
    private var torsoRot = 0f
    private val headPos = Vector2()
    private var headRot = 0f
    private val upperLPos = Vector2()
    private val upperRPos = Vector2()
    private var upperLRot = 0f
    private var upperRRot = 0f
    private val foreLPos = Vector2()
    private val foreRPos = Vector2()
    private var foreLRot = 0f
    private var foreRRot = 0f
    val palm = Vector2()
    val fist = Vector2()
    private val tmp = Vector2()

    fun solve(p: FloatArray) {
        pelvis.set(p[Ch.PELVIS_X.ordinal], p[Ch.PELVIS_Y.ordinal])
        torsoPos.set(pelvis)
        torsoRot = p[Ch.TORSO.ordinal]
        attach(torsoPos, torsoRot, torsoNeck, headPos)
        headRot = torsoRot + p[Ch.HEAD.ordinal]
        attach(torsoPos, torsoRot, torsoShL, upperLPos)
        attach(torsoPos, torsoRot, torsoShR, upperRPos)
        upperLRot = torsoRot + p[Ch.UPPER_L.ordinal]
        upperRRot = torsoRot + p[Ch.UPPER_R.ordinal]
        attach(upperLPos, upperLRot, upperLVec, foreLPos)
        attach(upperRPos, upperRRot, upperRVec, foreRPos)
        foreLRot = upperLRot + p[Ch.FORE_L.ordinal]
        foreRRot = upperRRot + p[Ch.FORE_R.ordinal]
        attach(foreLPos, foreLRot, foreLVec, palm)
        attach(foreRPos, foreRRot, foreRVec, fist)
        legL.solve(pelvis, p[Ch.FOOT_LX.ordinal], p[Ch.FOOT_LY.ordinal])
        legR.solve(pelvis, p[Ch.FOOT_RX.ordinal], p[Ch.FOOT_RY.ordinal])
    }

    private fun attach(parent: Vector2, rot: Float, local: Vector2, out: Vector2) {
        tmp.set(local).rotateDeg(rot)
        out.set(parent).add(tmp)
    }

    // --- отрисовка ----------------------------------------------------------------

    private val tint = Color()
    private var ox = 0f
    private var oy = 0f
    private var s = 1f

    /**
     * Рисует фигурку: подошвы покоя — в точке мира ([worldX], [worldY]), масштаб [scale]
     * единиц мира на пиксель листа. [face] и [faceWeight] — выражение поверх нейтрального лица.
     */
    fun draw(
        batch: Batch, worldX: Float, worldY: Float, scale: Float, alpha: Float,
        face: Face, faceWeight: Float, p: FloatArray,
    ) {
        s = scale
        ox = worldX - footCenterX * scale
        oy = worldY - floorY * scale
        tint.set(1f, 1f, 1f, alpha)
        if (!isWizard) drawTail(batch, p)
        drawPart(batch, "thigh_l", legL.hipW, legL.thighRot, "prox")
        drawPart(batch, "thigh_r", legR.hipW, legR.thighRot, "prox")
        drawPart(batch, "shin_l", legL.knee, legL.shinRot, "prox")
        drawPart(batch, "shin_r", legR.knee, legR.shinRot, "prox")
        drawPart(batch, "torso", torsoPos, torsoRot, "pivot")
        drawPart(batch, "upper_l", upperLPos, upperLRot, "prox")
        drawPart(batch, "fore_l", foreLPos, foreLRot, "prox")
        drawPart(batch, "head", headPos, headRot, "pivot")
        if (faceWeight > 0.01f && face != Face.NEUTRAL) {
            tint.a = alpha * faceWeight
            drawPart(batch, "head_" + face.name.lowercase().let { if (it == "closed") "blink" else it }, headPos, headRot, "pivot")
            tint.a = alpha
        }
        drawPart(batch, "upper_r", upperRPos, upperRRot, "prox")
        if (isWizard) drawStaff(batch, p)
        drawPart(batch, "fore_r", foreRPos, foreRRot, "prox")
        drawMagic(batch, p)
        batch.color = Color.WHITE
    }

    /** Огонёк мага или магия девушки парит над ладонью и растёт на всплесках. */
    private fun drawMagic(batch: Batch, p: FloatArray) {
        val name = if (isWizard) "flame" else "wisp"
        val part = part(name)
        val region = part.region ?: return
        val grow = 1f + p[Ch.MAGIC_SCALE.ordinal]
        val w = part.w * MAGIC_SIZE * grow
        val h = part.h * MAGIC_SIZE * grow
        val x = palm.x
        val y = palm.y + p[Ch.MAGIC_Y.ordinal] + MAGIC_LIFT
        batch.color = tint
        batch.draw(region, ox + (x - w / 2f) * s, oy + y * s, w / 2f * s, 0f, w * s, h * s, 1f, 1f, 0f)
    }

    /** Посох держится в кулаке: точка хвата — на трети длины от верха. */
    private fun drawStaff(batch: Batch, p: FloatArray) {
        val part = part("staff")
        val region = part.region ?: return
        val w = part.w
        val h = part.h
        val grip = STAFF_GRIP
        val slide = p[Ch.PROP_Y.ordinal]
        batch.color = tint
        batch.draw(
            region,
            ox + (fist.x - w / 2f) * s, oy + (fist.y - h * (1f - grip) + slide) * s,
            w / 2f * s, h * (1f - grip) * s - slide * s, w * s, h * s, 1f, 1f, p[Ch.PROP_ROT.ordinal],
        )
    }

    /** Хвост волос за головой: качается вокруг места крепления на макушке. */
    private fun drawTail(batch: Batch, p: FloatArray) {
        val head = part("head")
        val top = head.vec("top_l", "pivot", Vector2()).rotateDeg(headRot)
        val at = Vector2(headPos).add(top)
        val part = part("tail")
        val region = part.region ?: return
        batch.color = tint
        // Крепление хвоста — его нижний правый край.
        val px = part.w * 0.72f
        val py = part.h * 0.28f
        batch.draw(
            region, ox + (at.x - px) * s, oy + (at.y - py) * s, px * s, py * s, part.w * s, part.h * s, 1f, 1f,
            headRot + p[Ch.PROP_ROT.ordinal],
        )
    }

    private fun drawPart(batch: Batch, name: String, at: Vector2, rotation: Float, pivotKey: String) {
        val part = parts[name] ?: return
        val region = part.region ?: return
        val pv = part.point(pivotKey)
        val originX = pv.x
        val originY = part.h - pv.y
        batch.color = tint
        batch.draw(
            region, ox + (at.x - originX) * s, oy + (at.y - originY) * s,
            originX * s, originY * s, part.w * s, part.h * s, 1f, 1f, rotation,
        )
    }

    companion object {
        const val STAFF_GRIP = 0.5f
        const val MAGIC_SIZE = 0.55f
        const val MAGIC_LIFT = 6f

        fun load(atlas: TextureAtlas): Map<String, Rig> {
            val json = JsonReader().parse(Gdx.files.internal("rig/rig.json"))
            return listOf("wizard", "girl").associateWith { Rig(it, atlas, json.get(it)) }
        }
    }
}
