package com.first.game.ui.table

import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Vector2

/**
 * Спрайт, нарисованный на картине и оживлённый деформацией сетки.
 *
 * Фигурка стоит на плите в прямоугольнике [plateX]..+[plateW], низом на [plateY]
 * (пиксели картины). Точки спрайта задаются долями (u вправо, v вверх от низа);
 * [deform] сдвигает их — так дышат, кивают и машут руками фигурки, у которых
 * есть только одна нарисованная поза. Заплатки (моргание, выражение лица)
 * рисуются той же сеткой, поэтому едут вместе с головой.
 */
class SpriteMesh(
    private val plateX: Float,
    private val plateY: Float,
    private val plateH: Float,
    /** Ширина к высоте спрайта: нужна, чтобы повороты не плющили. */
    val aspect: Float,
    private val columns: Int = 10,
    private val rows: Int = 12,
) {
    val plateW: Float = plateH * aspect

    private val vertices = FloatArray(20)
    private val grid = Array((columns + 1) * (rows + 1)) { Vector2() }
    private val point = Vector2()

    /** Точка спрайта (u, v) → пиксели картины. */
    fun toPlate(u: Float, v: Float, out: Vector2 = Vector2()): Vector2 =
        out.set(plateX + u * plateW, plateY - v * plateH)

    /** Точка спрайта (u, v) → мир. */
    fun toWorld(space: TableSpace, u: Float, v: Float, out: Vector2 = Vector2()): Vector2 {
        toPlate(u, v, point)
        return space.plateToWorld(point.x, point.y, out)
    }

    /**
     * Рисует [region], занимающий прямоугольник спрайта (u0, v0, w, h),
     * пропуская каждую вершину через [deform] и поднимая на [lift] единиц мира.
     */
    fun draw(
        batch: Batch,
        space: TableSpace,
        region: TextureRegion,
        color: Float,
        u0: Float, v0: Float, w: Float, h: Float,
        lift: Float = 0f,
        deform: (u: Float, v: Float, out: Vector2) -> Unit,
    ) {
        for (j in 0..rows) {
            for (i in 0..columns) {
                val p = grid[j * (columns + 1) + i]
                deform(u0 + w * i / columns, v0 + h * j / rows, p)
                toWorld(space, p.x, p.y, p)
                p.y += lift
            }
        }
        val texture = region.texture
        for (j in 0 until rows) {
            for (i in 0 until columns) {
                val a = grid[j * (columns + 1) + i]
                val b = grid[j * (columns + 1) + i + 1]
                val c = grid[(j + 1) * (columns + 1) + i + 1]
                val d = grid[(j + 1) * (columns + 1) + i]
                val ua = region.u + (region.u2 - region.u) * i / columns
                val ub = region.u + (region.u2 - region.u) * (i + 1) / columns
                val va = region.v2 + (region.v - region.v2) * j / rows
                val vb = region.v2 + (region.v - region.v2) * (j + 1) / rows
                put(0, a, color, ua, va)
                put(5, d, color, ua, vb)
                put(10, c, color, ub, vb)
                put(15, b, color, ub, va)
                batch.draw(texture, vertices, 0, 20)
            }
        }
    }

    /** Поворот точки вокруг (cx, cy) на [angle] радиан — в пикселях, а не долях. */
    fun rotate(x: Float, y: Float, cx: Float, cy: Float, angle: Float, out: Vector2): Vector2 {
        val dx = (x - cx) * aspect
        val dy = y - cy
        val c = com.badlogic.gdx.math.MathUtils.cos(angle)
        val s = com.badlogic.gdx.math.MathUtils.sin(angle)
        return out.set(cx + (dx * c - dy * s) / aspect, cy + dx * s + dy * c)
    }

    private fun put(offset: Int, p: Vector2, color: Float, u: Float, v: Float) {
        vertices[offset] = p.x
        vertices[offset + 1] = p.y
        vertices[offset + 2] = color
        vertices[offset + 3] = u
        vertices[offset + 4] = v
    }

    companion object {
        fun smooth(a: Float, b: Float, x: Float): Float {
            val t = ((x - a) / (b - a)).coerceIn(0f, 1f)
            return t * t * (3f - 2f * t)
        }
    }
}
