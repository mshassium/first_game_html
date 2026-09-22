package com.first.game.ui.table

import com.badlogic.gdx.math.Vector2

/**
 * Плоскость стола: как точка «доски» попадает на экран.
 *
 * Доска — плоская система координат коврика, в которой живут карты, жетоны и их
 * анимации: ось X вдоль коврика, Y вверх, коврик занимает [0, WIDTH] × [0, HEIGHT].
 * Единицы изотропны в плоскости настоящего стола, поэтому круглый жетон остаётся
 * круглым, а карта — картой своих пропорций, какой бы ракурс ни был у картины.
 *
 * На экран доска выходит через гомографию: четыре угла коврика измерены на самой
 * картине (прототип E8, `MAT_QUAD`), поэтому слоты, карты и предметы ложатся в
 * перспективу стола, нарисованного художником. Ниже коврика (рука игрока) проекция
 * плавно переходит во фронтальную: карты в руке читаются прямо, без трапеции.
 *
 * Картина рисуется «cover» — по большей стороне экрана с обрезкой краёв, — и
 * пересчёт из пикселей картины в мир повторяет [com.first.game.ui.drawCover].
 */
class TableSpace(val worldWidth: Float, val worldHeight: Float) {

    private val plateScale = maxOf(worldWidth / PLATE_WIDTH, worldHeight / PLATE_HEIGHT)
    private val plateX = (worldWidth - PLATE_WIDTH * plateScale) / 2f
    private val plateY = (worldHeight - PLATE_HEIGHT * plateScale) / 2f

    /** Гомография «доли коврика (u, v) → пиксели картины», v растёт вниз, как на картине. */
    private val homography = Homography.unitSquareTo(MAT_QUAD)

    /** Линейное продолжение проекции в точке, где начинается фронтальная рука. */
    private val frontOrigin = Vector2()
    private val frontU = Vector2()
    private val frontV = Vector2()

    init {
        val eps = 1e-3f
        val c = rawToWorld(0.5f, FRONT_FROM_V)
        val du = rawToWorld(0.5f + eps, FRONT_FROM_V)
        frontOrigin.set(c)
        frontU.set((du.x - c.x) / eps, 0f)
        // Фронтальная часть изотропна: единица доски по вертикали равна единице по
        // горизонтали. Перспективное сокращение по v здесь сплющило бы карты руки.
        // Вертикаль строго вертикальна — иначе ряд карт «заваливается».
        frontV.set(0f, -frontU.x * HEIGHT / WIDTH)
    }

    /** Точка доски → точка мира. */
    fun toWorld(x: Float, y: Float, out: Vector2 = Vector2()): Vector2 {
        val u = x / WIDTH
        val v = 1f - y / HEIGHT
        val blend = smooth((v - BLEND_FROM_V) / (FRONT_FROM_V - BLEND_FROM_V))
        val raw = rawToWorld(u, v, scratch)
        if (blend <= 0f) return out.set(raw)
        val rx = raw.x
        val ry = raw.y
        val fx = frontOrigin.x + frontU.x * (u - 0.5f) + frontV.x * (v - FRONT_FROM_V)
        val fy = frontOrigin.y + frontU.y * (u - 0.5f) + frontV.y * (v - FRONT_FROM_V)
        return out.set(rx + (fx - rx) * blend, ry + (fy - ry) * blend)
    }

    /**
     * Точка мира → точка доски. Нужна для касаний: сцена отдаёт координаты экрана,
     * а карты знают только свою доску. Обратного выражения у смешанной проекции нет,
     * поэтому решаем численно — Ньютоном от обратной гомографии.
     */
    fun toBoard(worldX: Float, worldY: Float, out: Vector2 = Vector2()): Vector2 {
        val px = (worldX - plateX) / plateScale
        val py = PLATE_HEIGHT - (worldY - plateY) / plateScale
        val uv = homography.inverse(px, py)
        var x = uv.x * WIDTH
        var y = (1f - uv.y) * HEIGHT
        val probe = Vector2()
        val probeX = Vector2()
        val probeY = Vector2()
        repeat(8) {
            toWorld(x, y, probe)
            val ex = probe.x - worldX
            val ey = probe.y - worldY
            if (ex * ex + ey * ey < 1e-4f) return out.set(x, y)
            toWorld(x + 1f, y, probeX)
            toWorld(x, y + 1f, probeY)
            val a = probeX.x - probe.x
            val b = probeY.x - probe.x
            val c = probeX.y - probe.y
            val d = probeY.y - probe.y
            val det = a * d - b * c
            if (kotlin.math.abs(det) < 1e-9f) return out.set(x, y)
            x -= (d * ex - b * ey) / det
            y -= (-c * ex + a * ey) / det
        }
        return out.set(x, y)
    }

    /** Масштаб мира на единицу доски в точке: для размеров теней, пыли, толщины стопок. */
    fun scaleAt(x: Float, y: Float): Float {
        val a = toWorld(x - 5f, y)
        val b = toWorld(x + 5f, y)
        return (b.x - a.x) / 10f
    }

    /** Пиксель картины → мир: для предметов, нарисованных прямо на картине (колоды, лампы, кружка). */
    fun plateToWorld(px: Float, py: Float, out: Vector2 = Vector2()): Vector2 =
        out.set(plateX + px * plateScale, plateY + (PLATE_HEIGHT - py) * plateScale)

    /** Сколько единиц мира в пикселе картины. */
    val plateUnit: Float get() = plateScale

    private val scratch = Vector2()

    private fun rawToWorld(u: Float, v: Float, out: Vector2 = Vector2()): Vector2 {
        val p = homography.map(u, v, out)
        return plateToWorld(p.x, p.y, p)
    }

    private fun smooth(t: Float): Float {
        val c = t.coerceIn(0f, 1f)
        return c * c * (3f - 2f * c)
    }

    companion object {
        /** Размер картины-плиты, по которой измерены углы коврика. */
        const val PLATE_WIDTH = 1536f
        const val PLATE_HEIGHT = 864f

        /** Углы коврика на картине M13: левый верхний, правый верхний, правый нижний, левый нижний. */
        val MAT_QUAD = floatArrayOf(348f, 233f, 1179f, 219f, 1303f, 599f, 297f, 630f)

        /**
         * Размер коврика в единицах доски. Высота подобрана так, чтобы слот E8
         * (0.105 × 0.355 доли коврика) имел пропорции нарисованной карты — тогда
         * единицы доски изотропны в плоскости стола.
         */
        const val WIDTH = 1000f
        const val HEIGHT = 465f

        /** Где (в долях коврика по v) перспектива начинает переходить во фронтальную руку и где заканчивает. */
        private const val BLEND_FROM_V = 1.0f
        private const val FRONT_FROM_V = 1.16f
    }
}

/**
 * Проективное отображение единичного квадрата на четырёхугольник.
 * Формула та же, что в прототипе E8 (`unitTo`), только без матриц CSS.
 */
class Homography private constructor(private val m: FloatArray) {

    private val inv: FloatArray = invert(m)

    fun map(u: Float, v: Float, out: Vector2 = Vector2()): Vector2 {
        val d = m[6] * u + m[7] * v + m[8]
        return out.set((m[0] * u + m[1] * v + m[2]) / d, (m[3] * u + m[4] * v + m[5]) / d)
    }

    fun inverse(x: Float, y: Float, out: Vector2 = Vector2()): Vector2 {
        val d = inv[6] * x + inv[7] * y + inv[8]
        return out.set((inv[0] * x + inv[1] * y + inv[2]) / d, (inv[3] * x + inv[4] * y + inv[5]) / d)
    }

    companion object {
        /** Углы в порядке (0,0), (1,0), (1,1), (0,1): x0,y0, x1,y1, x2,y2, x3,y3. */
        fun unitSquareTo(q: FloatArray): Homography {
            val (x0, y0) = q[0] to q[1]
            val (x1, y1) = q[2] to q[3]
            val (x2, y2) = q[4] to q[5]
            val (x3, y3) = q[6] to q[7]
            val dx1 = x1 - x2
            val dx2 = x3 - x2
            val dx3 = x0 - x1 + x2 - x3
            val dy1 = y1 - y2
            val dy2 = y3 - y2
            val dy3 = y0 - y1 + y2 - y3
            val den = dx1 * dy2 - dx2 * dy1
            val g = (dx3 * dy2 - dx2 * dy3) / den
            val h = (dx1 * dy3 - dx3 * dy1) / den
            return Homography(
                floatArrayOf(
                    x1 - x0 + g * x1, x3 - x0 + h * x3, x0,
                    y1 - y0 + g * y1, y3 - y0 + h * y3, y0,
                    g, h, 1f,
                ),
            )
        }

        private fun invert(m: FloatArray): FloatArray {
            val (a, b, c) = Triple(m[0], m[1], m[2])
            val (d, e, f) = Triple(m[3], m[4], m[5])
            val (g, h, i) = Triple(m[6], m[7], m[8])
            val ca = e * i - f * h
            val cb = f * g - d * i
            val cc = d * h - e * g
            val det = a * ca + b * cb + c * cc
            return floatArrayOf(
                ca / det, (c * h - b * i) / det, (b * f - c * e) / det,
                cb / det, (a * i - c * g) / det, (c * d - a * f) / det,
                cc / det, (b * g - a * h) / det, (a * e - b * d) / det,
            )
        }
    }
}
