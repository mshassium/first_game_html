package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.OrthographicCamera
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.GlyphLayout
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.scenes.scene2d.Touchable
import com.first.game.assets.Assets

/**
 * Знак результата (04 §6): бумажная выбивка-печать на месте результата, а не
 * HUD-плашка и не бирка со словом. Текст в знаке — только символ или число
 * («−1», «+1», «0», «×»); вместо символа может лежать предмет мира — пламя свечи
 * у сгоревшей карты, жетон замка с трещиной у снятого запрета.
 *
 * Стоит в точке доски, рисуется фронтально, чтобы читался. Появляется поп-перелётом
 * (0.4 → 1.25 → 1 за 0.18 с), держится и переживает предмет, уходит, чуть оседая.
 * Знак всегда целиком в кадре: центр прижимается внутрь видимой области камеры с
 * отступом не меньше [EDGE_PX] пикселей экрана — в альбоме и в портрете одинаково.
 */
class ResultSeal(
    private val assets: Assets,
    private val symbol: String?,
    private val boardX: Float,
    private val boardY: Float,
    /** Предмет мира внутри печати вместо символа (пламя, жетон). */
    private val icon: TextureRegion? = null,
    /** Трещина поверх предмета — «сломано» (снятый запрет). */
    private val cracked: Boolean = false,
    private val ink: Color = Notepad.INK,
    /** Сколько знак держится после появления, секунды (уже с темпом). */
    private val hold: Float = 1.5f,
) : Actor() {

    private val glyphs = GlyphLayout()
    private val point = Vector2()
    private val tint = Color()
    private var age = 0f

    init {
        touchable = Touchable.disabled
    }

    override fun act(delta: Float) {
        super.act(delta)
        age += delta
        if (age > hold + POP + FADE) remove()
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val painter = PlaneGroup.painterOf(this) ?: return
        val paper = assets.table.region("token_punch") ?: return
        val space = painter.space
        space.toWorld(boardX, boardY, point)

        // Поп-перелёт и уход: масштаб только у самого знака, предметы стола не трогаем.
        val scale: Float
        val alpha: Float
        val left = hold + POP + FADE - age
        when {
            age < 0.1f -> { scale = 0.4f + 0.85f * (age / 0.1f); alpha = (age / 0.05f).coerceAtMost(1f) }
            age < POP -> { scale = 1.25f - 0.25f * ((age - 0.1f) / (POP - 0.1f)); alpha = 1f }
            left < FADE -> { scale = 0.9f + 0.1f * (left / FADE); alpha = (left / FADE).coerceAtLeast(0f) }
            else -> { scale = 1f; alpha = 1f }
        }
        val portraitBoost = if (space.plate.portrait) 1.25f else 1f
        val d = DIAMETER * space.scaleAt(boardX, boardY) * portraitBoost * scale
        val r = d / 2f
        val sink = if (left < FADE) (1f - left / FADE) * d * 0.15f else 0f

        // Прижимаем центр внутрь кадра: знак не обрезается краем экрана (судья R1-01).
        val cam = stage?.camera as? OrthographicCamera
        if (cam != null) {
            val perPx = cam.viewportWidth * cam.zoom / com.badlogic.gdx.Gdx.graphics.width.coerceAtLeast(1)
            val margin = DIAMETER * space.scaleAt(boardX, boardY) * portraitBoost * 0.65f + EDGE_PX * perPx
            val halfW = cam.viewportWidth * cam.zoom / 2f
            val halfH = cam.viewportHeight * cam.zoom / 2f
            point.x = point.x.coerceIn(cam.position.x - halfW + margin, cam.position.x + halfW - margin)
            point.y = point.y.coerceIn(cam.position.y - halfH + margin, cam.position.y + halfH - margin)
        }
        val cx = point.x
        val cy = point.y - sink
        val a = parentAlpha * color.a * alpha

        tint.set(0f, 0f, 0f, 0.4f * a)
        batch.color = tint
        batch.draw(assets.table.roundShadow, cx - r * 1.05f + 3f, cy - r * 1.05f - 6f, d * 1.1f, d * 1.1f)
        tint.set(1f, 1f, 1f, a)
        batch.color = tint
        batch.draw(paper, cx - r, cy - r, d, d)

        if (icon != null) {
            val ih = d * 0.62f
            val iw = ih * icon.regionWidth / icon.regionHeight
            batch.draw(icon, cx - iw / 2f, cy - ih / 2f, iw, ih)
            if (cracked) {
                val crack = assets.vfxRegion("fx_crack")
                if (crack != null) {
                    batch.setBlendFunction(com.badlogic.gdx.graphics.GL20.GL_SRC_ALPHA, com.badlogic.gdx.graphics.GL20.GL_ONE)
                    batch.draw(crack, cx - ih * 0.4f, cy - ih * 0.5f, ih * 0.8f, ih)
                    batch.setBlendFunction(com.badlogic.gdx.graphics.GL20.GL_SRC_ALPHA, com.badlogic.gdx.graphics.GL20.GL_ONE_MINUS_SRC_ALPHA)
                }
            }
        }
        if (symbol != null) {
            val font = assets.handLargeFont
            font.data.setScale(d * 0.46f / font.capHeight)
            font.color = tint.set(ink.r, ink.g, ink.b, ink.a * a)
            glyphs.setText(font, symbol)
            val ty = if (icon != null) cy - r * 0.1f else cy + glyphs.height / 2f
            val tx = if (icon != null) cx + r * 0.15f else cx - glyphs.width / 2f
            font.draw(batch, glyphs, tx, ty)
            font.data.setScale(1f)
            font.color = Color.WHITE
        }
        batch.color = Color.WHITE
    }

    companion object {
        /** Диаметр печати в единицах доски: чуть крупнее жетона, меньше карты. */
        const val DIAMETER = 110f
        const val POP = 0.18f
        const val FADE = 0.3f

        /** Отступ от края экрана, пиксели. */
        const val EDGE_PX = 14f
    }
}
