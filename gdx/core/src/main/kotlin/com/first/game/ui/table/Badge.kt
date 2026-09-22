package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.BitmapFont
import com.badlogic.gdx.graphics.g2d.GlyphLayout
import com.badlogic.gdx.math.Vector2

/**
 * Бумажный кружок с надписью почерком, лежащий на предмете стола: «×2» на стопке
 * карт, названная буква на замке запрета. Кружок — в плоскости стола, надпись —
 * фронтально поверх его проекции, чтобы читалась.
 */
object Badge {

    private val glyphs = GlyphLayout()
    private val point = Vector2()
    private val tint = Color()

    fun draw(
        batch: Batch,
        painter: TablePainter,
        art: TableArt,
        cx: Float,
        cy: Float,
        diameter: Float,
        lift: Float,
        text: String,
        font: BitmapFont,
        ink: Color,
        alpha: Float,
    ) {
        val paper = art.region("token_punch") ?: return
        tint.set(0f, 0f, 0f, 0.35f * alpha)
        painter.draw(batch, art.roundShadow, cx + 1.5f, cy - 2.5f, diameter * 1.1f, diameter * 1.1f, 0f, lift, tint, 2, 2)
        tint.set(1f, 1f, 1f, alpha)
        painter.draw(batch, paper, cx, cy, diameter, diameter, 0f, lift, tint, 2, 2)

        val space = painter.space
        space.toWorld(cx, cy, point)
        val grow = 1f + lift * TablePainter.LIFT_GROWTH
        val px = diameter * space.scaleAt(cx, cy) * grow
        font.data.setScale(px * 0.46f / font.capHeight)
        // Цвет — до разметки: GlyphLayout запоминает его при setText.
        font.color = tint.set(ink.r, ink.g, ink.b, ink.a * alpha)
        glyphs.setText(font, text)
        font.draw(batch, glyphs, point.x - glyphs.width / 2f, point.y + lift + glyphs.height / 2f)
        font.data.setScale(1f)
        font.color = Color.WHITE
    }
}
