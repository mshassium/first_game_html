package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Дракончик-фигурка справа от коврика (E9 р.1: «хочу, чтобы он двигался»).
 *
 * Один нарисованный спрайт, оживлённый деформацией сетки: основание стоит, тело
 * дышит, голова чуть поворачивается, крыло вздрагивает, хвост покачивается.
 * Моргает заплаткой «закрытых глаз», которая едет вместе с головой. На партию
 * реагирует: смотрит на сыгранную карту, фыркает дымком на запрет и ловушку,
 * хлопает крыльями на победе, опускает голову на поражении.
 *
 * Координаты зон — в долях спрайта: u вправо, v вверх от низа основания.
 */
class Dragon(
    private val art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    private val puff: (Float, Float) -> Unit,
) : Actor() {

    enum class Mood { LOOK, PUFF, CHEER, SULK }

    private val body: TextureRegion? = art.region("dragon")
    private val eyes: TextureRegion? = art.region("dragon_eyes")
    private val vertices = FloatArray(20)
    private val grid = Array((COLUMNS + 1) * (ROWS + 1)) { Vector2() }
    private val tint = Color()

    private var clock = MathUtils.random(10f)
    private var nextBlink = 2f
    private var blink = 0f
    private var mood: Mood? = null
    private var moodTime = 0f
    private var puffed = false

    // Текущие отклонения частей — сглаживаются к целям, без рывков.
    private var head = 0f
    private var wing = 0f
    private var hop = 0f

    fun react(kind: Mood) {
        mood = kind
        moodTime = 0f
        puffed = false
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        moodTime += delta
        if (mood != null && moodTime > MOOD_TIME[mood!!.ordinal]) mood = null

        nextBlink -= delta
        if (nextBlink <= 0f) {
            blink = BLINK_TIME
            // Иногда моргает дважды подряд — так живее.
            nextBlink = if (MathUtils.randomBoolean(0.2f)) 0.35f else MathUtils.random(2.5f, 6f)
        }
        blink = (blink - delta).coerceAtLeast(0f)

        val t = moodTime
        val headTarget = 0.025f * MathUtils.sin(clock * 0.6f) + when (mood) {
            Mood.LOOK -> 0.09f * bump(t, 1.4f)
            Mood.PUFF -> -0.05f * bump(t, 0.9f)
            Mood.SULK -> -0.14f * bump(t, 2.4f)
            Mood.CHEER -> 0.06f * MathUtils.sin(t * 9f) * bump(t, 1.8f)
            null -> 0f
        }
        val wingTarget = 0.04f * MathUtils.sin(clock * 1.1f) + when (mood) {
            Mood.CHEER -> 0.22f * MathUtils.sin(t * 16f) * bump(t, 1.8f)
            Mood.PUFF -> 0.08f * bump(t, 0.9f)
            else -> 0f
        }
        head += (headTarget - head) * (1f - kotlin.math.exp(-delta * 10f))
        wing += (wingTarget - wing) * (1f - kotlin.math.exp(-delta * 14f))
        hop = if (mood == Mood.CHEER) kotlin.math.abs(MathUtils.sin(t * 7f)) * 10f * bump(t, 1.8f) else 0f

        if (mood == Mood.PUFF && !puffed && t > 0.25f) {
            puffed = true
            val space = spaceProvider() ?: return
            val (px, py) = toPlate(NOSTRIL_U, NOSTRIL_V)
            val w = space.plateToWorld(px, py)
            puff(w.x, w.y)
        }
    }

    /** Плавный горб 0→1→0 за [length] секунд: подъём и возврат без щелчка. */
    private fun bump(t: Float, length: Float): Float {
        val k = (t / length).coerceIn(0f, 1f)
        return Interpolation.sine.apply(if (k < 0.3f) k / 0.3f else 1f - (k - 0.3f) / 0.7f)
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val region = body ?: return
        val alpha = color.a * parentAlpha

        // Тень основания на столе: при подскоке светлеет и расплывается.
        val shadowAt = space.plateToWorld(PLATE_X + PLATE_W * 0.42f, PLATE_Y - 6f)
        val sw = PLATE_W * 0.95f * space.plateUnit
        tint.set(0f, 0f, 0f, alpha * (0.42f - hop * 0.012f))
        batch.color = tint
        batch.draw(art.roundShadow, shadowAt.x - sw / 2f + 6f, shadowAt.y - sw * 0.16f, sw, sw * 0.32f)

        tint.set(1f, 1f, 1f, alpha)
        mesh(batch, space, region, 0f, 0f, 1f, 1f)
        if (blink > 0f) {
            eyes?.let {
                mesh(batch, space, it, EYES_U, EYES_V, EYES_W, EYES_H)
            }
        }
        batch.color = Color.WHITE
    }

    /** Рисует [region], занимающий прямоугольник спрайта (u0, v0, w, h), через деформацию. */
    private fun mesh(batch: Batch, space: TableSpace, region: TextureRegion, u0: Float, v0: Float, w: Float, h: Float) {
        for (j in 0..ROWS) {
            for (i in 0..COLUMNS) {
                val u = u0 + w * i / COLUMNS
                val v = v0 + h * j / ROWS
                val p = grid[j * (COLUMNS + 1) + i]
                deform(u, v, p)
                val (px, py) = toPlate(p.x, p.y)
                space.plateToWorld(px, py, p)
                p.y += hop
            }
        }
        val packed = tint.toFloatBits()
        val texture = region.texture
        for (j in 0 until ROWS) {
            for (i in 0 until COLUMNS) {
                val a = grid[j * (COLUMNS + 1) + i]
                val b = grid[j * (COLUMNS + 1) + i + 1]
                val c = grid[(j + 1) * (COLUMNS + 1) + i + 1]
                val d = grid[(j + 1) * (COLUMNS + 1) + i]
                val ua = region.u + (region.u2 - region.u) * i / COLUMNS
                val ub = region.u + (region.u2 - region.u) * (i + 1) / COLUMNS
                val va = region.v2 + (region.v - region.v2) * j / ROWS
                val vb = region.v2 + (region.v - region.v2) * (j + 1) / ROWS
                put(0, a, packed, ua, va)
                put(5, d, packed, ua, vb)
                put(10, c, packed, ub, vb)
                put(15, b, packed, ub, va)
                batch.draw(texture, vertices, 0, 20)
            }
        }
    }

    /** Смещение точки спрайта: дыхание, голова, крыло, хвост. Основание неподвижно. */
    private fun deform(u: Float, v: Float, out: Vector2) {
        var x = u
        var y = v
        val alive = smooth(0.2f, 0.32f, v)
        // Дыхание: тело чуть раздувается от центра над основанием.
        val breath = MathUtils.sin(clock * 1.7f) * alive
        x = BREATH_X + (x - BREATH_X) * (1f + 0.012f * breath)
        y = BREATH_Y + (y - BREATH_Y) * (1f + 0.02f * breath)

        // Голова: поворот вокруг шеи.
        val wHead = smooth(0.44f, 0.58f, v) * (1f - smooth(0.42f, 0.56f, u))
        if (wHead > 0f) rotate(x, y, NECK_U, NECK_V, head * wHead, out).also { x = out.x; y = out.y }

        // Крыло: вздрагивает вокруг плеча.
        val wWing = smooth(0.5f, 0.66f, u) * smooth(0.5f, 0.64f, v)
        if (wWing > 0f) rotate(x, y, SHOULDER_U, SHOULDER_V, wing * wWing, out).also { x = out.x; y = out.y }

        // Хвост: кончик покачивается, у основания хвоста — неподвижно.
        val wTail = smooth(0.6f, 0.85f, u) * (1f - smooth(0.4f, 0.52f, v)) * smooth(0.12f, 0.22f, v)
        x += 0.018f * MathUtils.sin(clock * 2.1f) * wTail
        out.set(x, y)
    }

    private fun rotate(x: Float, y: Float, cx: Float, cy: Float, angle: Float, out: Vector2): Vector2 {
        // Спрайт не квадратный: поворачиваем в пикселях, иначе голова «плющится».
        val dx = (x - cx) * ASPECT
        val dy = y - cy
        val c = MathUtils.cos(angle)
        val s = MathUtils.sin(angle)
        return out.set(cx + (dx * c - dy * s) / ASPECT, cy + dx * s + dy * c)
    }

    private fun smooth(a: Float, b: Float, x: Float): Float {
        val t = ((x - a) / (b - a)).coerceIn(0f, 1f)
        return t * t * (3f - 2f * t)
    }

    private fun toPlate(u: Float, v: Float): Pair<Float, Float> =
        (PLATE_X + u * PLATE_W) to (PLATE_Y - v * PLATE_H)

    private fun put(offset: Int, p: Vector2, color: Float, u: Float, v: Float) {
        vertices[offset] = p.x
        vertices[offset + 1] = p.y
        vertices[offset + 2] = color
        vertices[offset + 3] = u
        vertices[offset + 4] = v
    }

    private companion object {
        const val COLUMNS = 10
        const val ROWS = 12

        /** Где стоит фигурка на картине M14 (пиксели плиты): левый край и низ основания, размер. */
        const val PLATE_X = 1398f
        const val PLATE_Y = 608f
        const val PLATE_H = 222f
        const val PLATE_W = PLATE_H * 627f / 760f
        const val ASPECT = 627f / 760f

        /** Опорные точки деформации, доли спрайта. */
        const val BREATH_X = 0.45f
        const val BREATH_Y = 0.22f
        const val NECK_U = 0.38f
        const val NECK_V = 0.5f
        const val SHOULDER_U = 0.56f
        const val SHOULDER_V = 0.58f
        const val NOSTRIL_U = 0.03f
        const val NOSTRIL_V = 0.53f

        /** Заплатка закрытых глаз: её место в спрайте (из 627×760: x 0, y 200..350). */
        const val EYES_U = 0f
        const val EYES_V = 1f - 350f / 760f
        const val EYES_W = 220f / 627f
        const val EYES_H = 150f / 760f

        const val BLINK_TIME = 0.14f

        /** Сколько длится каждая реакция, по порядку Mood. */
        val MOOD_TIME = floatArrayOf(1.4f, 0.9f, 1.8f, 2.4f)
    }
}
