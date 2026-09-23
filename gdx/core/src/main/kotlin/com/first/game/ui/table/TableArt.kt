package com.first.game.ui.table

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Pixmap
import com.badlogic.gdx.graphics.Texture
import com.badlogic.gdx.graphics.g2d.TextureAtlas
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.utils.Disposable
import com.first.game.domain.Letter
import kotlin.math.exp
import kotlin.math.max
import kotlin.math.sqrt

/**
 * Предметы стола (E9): жетоны, бумага, кубики — из атласа `table`, и то, что
 * проще посчитать, чем нарисовать: мягкие тени и печатная разметка коврика.
 *
 * Тени и разметку не генерируем моделью намеренно. Тень должна ехать отдельно от
 * предмета (поднятая карта оставляет её на столе), а разметку коврика движок кладёт
 * в перспективу сам — нарисованная на картине, она не совпадала бы со слотами.
 */
class TableArt : Disposable {

    private val atlas: TextureAtlas? =
        Gdx.files.internal(ATLAS).takeIf { it.exists() }?.let { TextureAtlas(it) }

    val available: Boolean get() = atlas != null

    /** Позы и подставки фигурок игроков — свой атлас: их много и они крупные. */
    private val figures: TextureAtlas? =
        Gdx.files.internal(FIGURES).takeIf { it.exists() }?.let { TextureAtlas(it) }

    fun figureRegion(name: String): TextureRegion? = figures?.findRegion(name)

    /** Скелеты фигурок игроков (E9 р.5): части в атласе `rig`, суставы в `rig/rig.json`. */
    private val rigAtlas: TextureAtlas? =
        Gdx.files.internal(RIG).takeIf { it.exists() }?.let { TextureAtlas(it) }

    val rigs: Map<String, com.first.game.ui.table.rig.Rig> =
        rigAtlas?.let { com.first.game.ui.table.rig.Rig.load(it) } ?: emptyMap()

    private val generated = mutableListOf<Texture>()

    /** Мягкая тень карты: скруглённый прямоугольник, размытый по краю. */
    val cardShadow: TextureRegion = softRect(96, 144, radius = 10, blur = 14)

    /** Мягкая круглая тень жетона. */
    val roundShadow: TextureRegion = softDisc(96, blur = 14)

    /** Контур пустого слота, печатный на коврике: тонкая скруглённая рамка. */
    val slotOutline: TextureRegion = outlineRect(210, 330, radius = 14, stroke = 5)

    /** Кольцо гнезда для жетона. */
    val socketRing: TextureRegion = outlineDisc(128, stroke = 5)

    /** Белая точка — для пыли и конфетти. */
    val dot: TextureRegion = softDisc(32, blur = 10)

    fun token(letter: Letter): TextureRegion? = region("tok_${letter.name}")

    fun region(name: String): TextureRegion? = atlas?.findRegion(name)

    fun die(blue: Boolean, value: Int): TextureRegion? =
        region("die_${if (blue) "blue" else "green"}_${value.coerceIn(1, 6)}")

    private fun softRect(width: Int, height: Int, radius: Int, blur: Int): TextureRegion {
        val pad = blur
        val pixmap = blank(width + pad * 2, height + pad * 2)
        for (y in 0 until pixmap.height) {
            for (x in 0 until pixmap.width) {
                val d = roundedRectDistance(x - pad.toFloat(), y - pad.toFloat(), width.toFloat(), height.toFloat(), radius.toFloat())
                val a = falloff(d, blur.toFloat())
                pixmap.drawPixel(x, y, rgba(255, 255, 255, a))
            }
        }
        return keep(pixmap)
    }

    private fun softDisc(size: Int, blur: Int): TextureRegion {
        val pixmap = blank(size, size)
        val r = size / 2f - blur
        for (y in 0 until size) {
            for (x in 0 until size) {
                val dx = x + 0.5f - size / 2f
                val dy = y + 0.5f - size / 2f
                val d = sqrt(dx * dx + dy * dy) - r
                pixmap.drawPixel(x, y, rgba(255, 255, 255, falloff(d, blur.toFloat())))
            }
        }
        return keep(pixmap)
    }

    private fun outlineRect(width: Int, height: Int, radius: Int, stroke: Int): TextureRegion {
        val pixmap = blank(width, height)
        for (y in 0 until height) {
            for (x in 0 until width) {
                val inset = stroke.toFloat()
                val d = roundedRectDistance(x - inset, y - inset, width - inset * 2, height - inset * 2, radius.toFloat())
                val a = line(d, stroke / 2f)
                pixmap.drawPixel(x, y, rgba(255, 255, 255, a))
            }
        }
        return keep(pixmap)
    }

    private fun outlineDisc(size: Int, stroke: Int): TextureRegion {
        val pixmap = blank(size, size)
        val r = size / 2f - stroke
        for (y in 0 until size) {
            for (x in 0 until size) {
                val dx = x + 0.5f - size / 2f
                val dy = y + 0.5f - size / 2f
                val d = sqrt(dx * dx + dy * dy) - r
                pixmap.drawPixel(x, y, rgba(255, 255, 255, line(d, stroke / 2f)))
            }
        }
        return keep(pixmap)
    }

    /** Знаковое расстояние до скруглённого прямоугольника: < 0 внутри. */
    private fun roundedRectDistance(x: Float, y: Float, w: Float, h: Float, r: Float): Float {
        val qx = max(kotlin.math.abs(x - w / 2f) - (w / 2f - r), 0f)
        val qy = max(kotlin.math.abs(y - h / 2f) - (h / 2f - r), 0f)
        val outside = sqrt(qx * qx + qy * qy) - r
        val inside = minOf(max(kotlin.math.abs(x - w / 2f) - w / 2f, kotlin.math.abs(y - h / 2f) - h / 2f), 0f)
        return if (qx > 0f || qy > 0f) outside else inside
    }

    /** Прозрачность тени: внутри 1, наружу гаснет по гауссу. */
    private fun falloff(d: Float, blur: Float): Float =
        if (d <= -blur * 0.3f) 1f else exp(-((d + blur * 0.3f) / (blur * 0.55f)).let { it * it })

    /** Сглаженная линия толщиной 2·half вокруг нулевого уровня. */
    private fun line(d: Float, half: Float): Float = (half + 0.8f - kotlin.math.abs(d)).coerceIn(0f, 1f)

    private fun rgba(r: Int, g: Int, b: Int, a: Float): Int =
        (r shl 24) or (g shl 16) or (b shl 8) or (a * 255).toInt().coerceIn(0, 255)

    /** Пустой холст без смешивания: пиксели пишутся как есть, с нашей альфой. */
    private fun blank(width: Int, height: Int): Pixmap =
        Pixmap(width, height, Pixmap.Format.RGBA8888).apply { blending = Pixmap.Blending.None }

    private fun keep(pixmap: Pixmap): TextureRegion {
        // Всё сгенерированное — белое с альфой: цвет и плотность задаются при отрисовке.
        val texture = Texture(pixmap).apply {
            setFilter(Texture.TextureFilter.Linear, Texture.TextureFilter.Linear)
        }
        pixmap.dispose()
        generated += texture
        return TextureRegion(texture)
    }

    override fun dispose() {
        atlas?.dispose()
        figures?.dispose()
        rigAtlas?.dispose()
        generated.forEach { it.dispose() }
    }

    private companion object {
        const val ATLAS = "atlas/table.atlas"
        const val FIGURES = "atlas/figures.atlas"
        const val RIG = "atlas/rig.atlas"
    }
}
