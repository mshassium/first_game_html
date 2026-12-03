package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Живой кофе в кружке (E9 р.1): жидкость медленно закручивается и идёт рябью,
 * а от удара по столу вздрагивает.
 *
 * Отдельной картинки нет — берём спрайт самой кружки ([TableProps]): эллипс
 * жидкости рисуется сеткой «кольца × сектора» поверх кружки, а текстурные
 * координаты внутри эллипса поворачиваются тем сильнее, чем ближе к центру. У края
 * поворот нулевой, поэтому шва нет. Кружка подпрыгнула — кофе едет вместе с ней.
 * Рисует его [TableProps] сразу после кружки.
 */
class Coffee(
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

    /** Кофе поверх спрайта кружки [cup]: та же текстура, сдвиг и подъём кружки. */
    fun drawOn(batch: Batch, parentAlpha: Float, cup: TableProps.Prop) {
        val space = spaceProvider() ?: return
        val texture = cup.region.texture
        tint.a = parentAlpha
        val packed = tint.toFloatBits()
        val swirl = 0.35f * MathUtils.sin(clock * 0.33f) + 0.18f * MathUtils.sin(clock * 0.81f + 1.3f)
        for (ring in 0 until RINGS) {
            for (sector in 0 until SECTORS) {
                corner(space, cup, ring, sector, swirl, 0)
                corner(space, cup, ring + 1, sector, swirl, 5)
                corner(space, cup, ring + 1, sector + 1, swirl, 10)
                corner(space, cup, ring, sector + 1, swirl, 15)
                for (k in 0 until 4) vertices[k * 5 + 2] = packed
                batch.draw(texture, vertices, 0, 20)
            }
        }
    }

    /** Вершина сетки: место — на эллипсе кружки, текстура — повёрнута к центру. */
    private fun corner(space: TableSpace, cup: TableProps.Prop, ring: Int, sector: Int, swirl: Float, offset: Int) {
        val r = ring.toFloat() / RINGS
        val a = sector.toFloat() / SECTORS * MathUtils.PI2
        val plate = space.plate
        val px = plate.cupX + MathUtils.cos(a) * plate.cupRX * r
        val py = plate.cupY + MathUtils.sin(a) * plate.cupRY * r
        space.plateToWorld(px + cup.ox, py + cup.oy, point)
        vertices[offset] = point.x
        vertices[offset + 1] = point.y + cup.lift * space.plateUnit

        // У края (r = 1) смещения нет — кружка стыкуется без шва. От толчка кофе
        // плещется: волна сильнее и быстрее, пока не уляжется.
        val edge = 1f - r * r
        val turn = swirl * edge + 0.05f * MathUtils.sin(clock * 1.3f) * edge
        val wave = (0.035f * MathUtils.sin(r * 9f - clock * 2.2f) + ripple * 0.12f * MathUtils.sin(r * 14f - clock * 9f)) * edge
        val tr = r * (1f + wave)
        val ta = a + turn
        val sx = plate.cupX + MathUtils.cos(ta) * plate.cupRX * tr
        val sy = plate.cupY + MathUtils.sin(ta) * plate.cupRY * tr
        val region = cup.region
        vertices[offset + 3] = region.u + (sx - cup.x0) / cup.w * (region.u2 - region.u)
        vertices[offset + 4] = region.v + (sy - cup.y0) / cup.h * (region.v2 - region.v)
    }

    private companion object {
        const val RINGS = 6
        const val SECTORS = 24
    }
}
