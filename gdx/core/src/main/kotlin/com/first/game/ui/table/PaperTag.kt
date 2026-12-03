package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.GlyphLayout
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.scenes.scene2d.Touchable
import com.first.game.assets.Assets

/**
 * Бумажная бирка с надписью от руки — вопрос выбора на столе.
 *
 * Стоит в точке доски, но рисуется фронтально: это ближний край стола, и текст
 * в перспективе читался бы хуже, чем сама разница в ракурсе заметна глазу.
 */
class PaperTag(
    private val assets: Assets,
    private val text: String,
    private val boardX: Float,
    private val boardY: Float,
    /** Множитель размера: знаки результата крупнее подписи выбора, их читают на ходу. */
    private val size: Float = 1f,
) : Actor() {

    private val glyphs = GlyphLayout()
    private val point = Vector2()
    private val tint = Color()
    private var patch: com.badlogic.gdx.graphics.g2d.NinePatch? = null

    private fun patchFor(region: com.badlogic.gdx.graphics.g2d.TextureRegion): com.badlogic.gdx.graphics.g2d.NinePatch =
        patch ?: com.badlogic.gdx.graphics.g2d.NinePatch(
            region, (region.regionWidth * STRING_SHARE).toInt(), (region.regionWidth * 0.06f).toInt(), 0, 0,
        ).also { patch = it }

    private companion object {
        /** Доля ширины бирки, занятая шнурком и дыркой. */
        const val STRING_SHARE = 0.44f
    }

    init {
        touchable = Touchable.disabled
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val painter = PlaneGroup.painterOf(this) ?: return
        val region = assets.table.region("paper_tag") ?: return
        val font = assets.handFont
        val space = painter.space
        space.toWorld(boardX, boardY, point)

        // В портрете мир тот же по ширине, но экран уже: без поправки почерк
        // выходил меньше 16 px на телефоне (судья, R0-02).
        val portraitBoost = if (space.plate.portrait) 1.3f else 1f
        // scaleX — поп-перелёт бирки (появление с перелётом, а не проявление альфой).
        val textHeight = 24f * space.scaleAt(boardX, boardY) / 0.84f * portraitBoost * size * scaleX
        font.data.setScale(textHeight / font.capHeight)
        // Цвет — до разметки: GlyphLayout запоминает его при setText.
        font.color = tint.set(Notepad.INK.r, Notepad.INK.g, Notepad.INK.b, parentAlpha * color.a)
        glyphs.setText(font, text)
        // Бирка по тексту: слева шнурок и дырка — туда текст не заходит.
        val height = textHeight * 2.6f
        val width = glyphs.width + textHeight * 2.2f
        val x = point.x - width / 2f
        val y = point.y - height / 2f

        tint.set(0f, 0f, 0f, 0.35f * parentAlpha * color.a)
        batch.color = tint
        batch.draw(assets.table.cardShadow, x + 3f, y - 6f, width, height)
        // Бирка тремя частями: шнурок с дыркой и правый край не растягиваются,
        // середина тянется под длину надписи — текст не заходит на шнурок.
        val cap = height * region.regionWidth / region.regionHeight * STRING_SHARE
        val patch = patchFor(region)
        // Неподвижные края девятипатча — в пикселях спрайта; подгоняем их под высоту бирки.
        val k = height / region.regionHeight
        patch.leftWidth = region.regionWidth * STRING_SHARE * k
        patch.rightWidth = region.regionWidth * 0.06f * k
        batch.setColor(1f, 1f, 1f, parentAlpha * color.a)
        // Шнурок с дыркой — слева от текста, текст — в растянутой середине.
        patch.draw(batch, x - cap, y, cap + width, height)
        font.draw(batch, glyphs, x + (width - glyphs.width) / 2f - textHeight * 0.2f, y + height / 2f + glyphs.height / 2f)
        font.data.setScale(1f)
        font.color = Color.WHITE
        batch.color = Color.WHITE
    }
}
