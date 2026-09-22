package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2

/**
 * Рисует плоские предметы в плоскости стола.
 *
 * Спрайт разбивается на сетку, и каждый её узел проецируется отдельно: SpriteBatch
 * умеет только аффинные четырёхугольники, а у проективного отображения прямая
 * через диагональ трапеции ломается. На сетке 4×6 излом уже не виден глазу.
 *
 * Прямоугольник задаётся в единицах доски ([TableSpace]) — центр, размер, поворот
 * в плоскости стола. «Подъём» [lift] — высота предмета над столом в единицах мира:
 * поднятая карта растёт и смещается вверх по экрану, а её тень остаётся на столе.
 */
class TablePainter(var space: TableSpace) {

    private val vertices = FloatArray(20)
    private val grid = Array(MAX_NODES) { Vector2() }
    private val corner = Vector2()

    /**
     * Спрайт в плоскости стола.
     *
     * @param cx центр по X доски
     * @param cy центр по Y доски
     * @param width ширина в единицах доски
     * @param height высота в единицах доски
     * @param rotation поворот в плоскости стола, градусы против часовой
     * @param lift подъём над столом в единицах мира
     */
    fun draw(
        batch: Batch,
        region: TextureRegion,
        cx: Float,
        cy: Float,
        width: Float,
        height: Float,
        rotation: Float = 0f,
        lift: Float = 0f,
        color: Color = Color.WHITE,
        columns: Int = 4,
        rows: Int = 6,
    ) {
        val cos = MathUtils.cosDeg(rotation)
        val sin = MathUtils.sinDeg(rotation)
        val centre = space.toWorld(cx, cy, corner)
        val centreX = centre.x
        val centreY = centre.y
        val grow = 1f + lift * LIFT_GROWTH
        for (j in 0..rows) {
            for (i in 0..columns) {
                val lx = (i.toFloat() / columns - 0.5f) * width
                val ly = (j.toFloat() / rows - 0.5f) * height
                val p = space.toWorld(cx + lx * cos - ly * sin, cy + lx * sin + ly * cos, grid[j * (columns + 1) + i])
                if (lift != 0f) p.set(centreX + (p.x - centreX) * grow, centreY + (p.y - centreY) * grow + lift)
            }
        }
        emit(batch, region, color, columns, rows)
    }

    /**
     * Спрайт по четырём углам в мире — для того, что уже спроецировано или
     * живёт на экране (полёт карты между рукой и столом, открытый блокнот).
     * Углы: левый нижний, правый нижний, правый верхний, левый верхний.
     */
    fun drawQuad(batch: Batch, region: TextureRegion, quad: FloatArray, color: Color = Color.WHITE) {
        val h = Homography.unitSquareTo(
            floatArrayOf(quad[0], quad[1], quad[2], quad[3], quad[4], quad[5], quad[6], quad[7]),
        )
        val columns = 4
        val rows = 6
        for (j in 0..rows) {
            for (i in 0..columns) {
                h.map(i.toFloat() / columns, j.toFloat() / rows, grid[j * (columns + 1) + i])
            }
        }
        emit(batch, region, color, columns, rows)
    }

    /** Углы прямоугольника доски в мире — чтобы полёт мог начинаться или кончаться на столе. */
    fun projectRect(cx: Float, cy: Float, width: Float, height: Float, rotation: Float, out: FloatArray): FloatArray {
        val cos = MathUtils.cosDeg(rotation)
        val sin = MathUtils.sinDeg(rotation)
        var k = 0
        for ((sx, sy) in CORNERS) {
            val lx = sx * width / 2f
            val ly = sy * height / 2f
            space.toWorld(cx + lx * cos - ly * sin, cy + lx * sin + ly * cos, corner)
            out[k++] = corner.x
            out[k++] = corner.y
        }
        return out
    }

    private fun emit(batch: Batch, region: TextureRegion, color: Color, columns: Int, rows: Int) {
        val packed = color.toFloatBits()
        val u0 = region.u
        val v0 = region.v2
        val du = region.u2 - region.u
        val dv = region.v - region.v2
        val texture = region.texture
        for (j in 0 until rows) {
            for (i in 0 until columns) {
                val a = grid[j * (columns + 1) + i]
                val b = grid[j * (columns + 1) + i + 1]
                val c = grid[(j + 1) * (columns + 1) + i + 1]
                val d = grid[(j + 1) * (columns + 1) + i]
                val ua = u0 + du * i / columns
                val ub = u0 + du * (i + 1) / columns
                val va = v0 + dv * j / rows
                val vb = v0 + dv * (j + 1) / rows
                put(0, a.x, a.y, packed, ua, va)
                put(5, d.x, d.y, packed, ua, vb)
                put(10, c.x, c.y, packed, ub, vb)
                put(15, b.x, b.y, packed, ub, va)
                batch.draw(texture, vertices, 0, 20)
            }
        }
    }

    private fun put(offset: Int, x: Float, y: Float, color: Float, u: Float, v: Float) {
        vertices[offset] = x
        vertices[offset + 1] = y
        vertices[offset + 2] = color
        vertices[offset + 3] = u
        vertices[offset + 4] = v
    }

    companion object {
        /** Насколько вырастает поднятый предмет на единицу подъёма (как `liftQ` в E8). */
        const val LIFT_GROWTH = 0.0016f

        private const val MAX_NODES = 11 * 11
        private val CORNERS = listOf(-1f to -1f, 1f to -1f, 1f to 1f, -1f to 1f)
    }
}
