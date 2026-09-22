package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.Texture
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Живой кофе в кружке (E9 р.1): жидкость медленно закручивается и идёт рябью,
 * а от удара по столу вздрагивает.
 *
 * Отдельной картинки нет — берём саму плиту: эллипс жидкости рисуется сеткой
 * «кольца × сектора» поверх картины, а текстурные координаты внутри эллипса
 * поворачиваются тем сильнее, чем ближе к центру. У края поворот нулевой, поэтому
 * шва с неподвижной картиной не видно.
 */
class Coffee(
    private val plate: () -> Texture?,
    private val spaceProvider: () -> TableSpace?,
) : Actor() {

    private val vertices = FloatArray(20)
    private val point = Vector2()
    private val tint = Color(Color.WHITE)
    private var clock = 0f
    private var ripple = 0f

    /** Толчок: стол тряхнуло — по кофе расходится рябь. */
    fun shake(strength: Float) {
        ripple = maxOf(ripple, strength)
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        ripple *= kotlin.math.exp(-delta * 1.6f)
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val texture = plate() ?: return
        val space = spaceProvider() ?: return
        tint.a = parentAlpha
        val packed = tint.toFloatBits()
        val swirl = 0.35f * MathUtils.sin(clock * 0.33f) + 0.18f * MathUtils.sin(clock * 0.81f + 1.3f)
        for (ring in 0 until RINGS) {
            for (sector in 0 until SECTORS) {
                corner(space, ring, sector, swirl, 0)
                corner(space, ring + 1, sector, swirl, 5)
                corner(space, ring + 1, sector + 1, swirl, 10)
                corner(space, ring, sector + 1, swirl, 15)
                for (k in 0 until 4) vertices[k * 5 + 2] = packed
                batch.draw(texture, vertices, 0, 20)
            }
        }
    }

    /** Вершина сетки: место — на эллипсе картины, текстура — повёрнута к центру. */
    private fun corner(space: TableSpace, ring: Int, sector: Int, swirl: Float, offset: Int) {
        val r = ring.toFloat() / RINGS
        val a = sector.toFloat() / SECTORS * MathUtils.PI2
        val px = CX + MathUtils.cos(a) * RX * r
        val py = CY + MathUtils.sin(a) * RY * r
        space.plateToWorld(px, py, point)
        vertices[offset] = point.x
        vertices[offset + 1] = point.y

        // У края (r = 1) смещения нет — картина стыкуется без шва.
        val edge = 1f - r * r
        val turn = swirl * edge + 0.05f * MathUtils.sin(clock * 1.3f) * edge
        val wave = (0.035f * MathUtils.sin(r * 9f - clock * 2.2f) + ripple * 0.08f * MathUtils.sin(r * 14f - clock * 9f)) * edge
        val tr = r * (1f + wave)
        val ta = a + turn
        val sx = CX + MathUtils.cos(ta) * RX * tr
        val sy = CY + MathUtils.sin(ta) * RY * tr
        vertices[offset + 3] = sx / TableSpace.PLATE_WIDTH
        vertices[offset + 4] = sy / TableSpace.PLATE_HEIGHT
    }

    private companion object {
        /** Эллипс жидкости на картине M14 (пиксели плиты). */
        const val CX = 1237f
        const val CY = 718f
        const val RX = 52f
        const val RY = 34f

        const val RINGS = 6
        const val SECTORS = 24
    }
}
