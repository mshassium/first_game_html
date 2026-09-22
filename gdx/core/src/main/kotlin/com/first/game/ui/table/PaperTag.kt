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
) : Actor() {

    private val glyphs = GlyphLayout()
    private val point = Vector2()
    private val tint = Color()

    init {
        touchable = Touchable.disabled
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val painter = PlaneGroup.painterOf(this) ?: return
        val region = assets.table.region("paper_tag") ?: return
        val font = assets.handFont
        val space = painter.space
        space.toWorld(boardX, boardY, point)

        val textHeight = 24f * space.scaleAt(boardX, boardY) / 0.84f
        font.data.setScale(textHeight / font.capHeight)
        // Цвет — до разметки: GlyphLayout запоминает его при setText.
        font.color = tint.set(Notepad.INK.r, Notepad.INK.g, Notepad.INK.b, parentAlpha * color.a)
        glyphs.setText(font, text)
        // Бирка по тексту: слева шнурок и дырка — туда текст не заходит.
        val height = textHeight * 2.6f
        val width = glyphs.width + textHeight * 4f
        val x = point.x - width / 2f
        val y = point.y - height / 2f

        tint.set(0f, 0f, 0f, 0.35f * parentAlpha * color.a)
        batch.color = tint
        batch.draw(assets.table.cardShadow, x + 3f, y - 6f, width, height)
        batch.setColor(1f, 1f, 1f, parentAlpha * color.a)
        batch.draw(region, x, y, width / 2f, height / 2f, width, height, 1f, 1f, -1.2f)

        font.draw(batch, glyphs, x + width - glyphs.width - textHeight * 1.1f, y + height / 2f + glyphs.height / 2f)
        font.data.setScale(1f)
        font.color = Color.WHITE
        batch.color = Color.WHITE
    }
}
