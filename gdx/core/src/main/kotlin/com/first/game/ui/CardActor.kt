package com.first.game.ui

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.scenes.scene2d.Actor
import com.first.game.assets.Assets
import com.first.game.domain.Letter
import com.first.game.ui.table.PlaneGroup

/**
 * Карта на столе, в руке или в полёте.
 *
 * Буква нарисована на самой карте (E9, карты C1 «буква-герой»), поэтому поверх
 * картинки ничего не пишется. На столе (внутри [PlaneGroup]) карта ложится в
 * перспективу коврика и отбрасывает мягкую тень; поднятая над столом — растёт,
 * а тень остаётся внизу и расплывается. Вне стола рисуется плоско, как раньше.
 */
class CardActor(
    private val assets: Assets,
    var letter: Letter?,
    var faceUp: Boolean = true,
) : Actor(), com.first.game.ui.table.Liftable {

    /** Сколько карт лежит стопкой. */
    var stackCount: Int = 1

    /**
     * Как видна стопка. LADDER — одинаковые буквы в SPACE: нижние карты сдвинуты
     * лесенкой вверх, на углу — «×N» почерком (E9 р.1: по краям стопку не видно).
     * EDGES — сброс: аккуратная стопка, видны только края.
     */
    var stackStyle = StackStyle.EDGES

    enum class StackStyle { EDGES, LADDER }

    /**
     * Приглушить недоступную для розыгрыша карту.
     *
     * Гасим яркостью, а не прозрачностью: полупрозрачная карта показывает сквозь
     * себя стол и читается как ошибка отрисовки, а не как «сейчас не твой ход».
     */
    var dimmed: Boolean = false

    /** Высота над столом в единицах мира: полёт, ховер, «вздох» после приземления. */
    override var lift: Float = 0f

    /** Тень под картой. В стопке сброса её рисует только нижняя карта. */
    var castsShadow: Boolean = true

    private val tint = Color()

    override fun draw(batch: Batch, parentAlpha: Float) {
        val region = if (faceUp) letter?.let(assets::cardFace) ?: assets.cardBack else assets.cardBack
        val alpha = color.a * parentAlpha
        val shade = if (dimmed) DIMMED_SHADE else 1f
        val painter = PlaneGroup.painterOf(this)

        if (painter == null) {
            batch.setColor(color.r * shade, color.g * shade, color.b * shade, alpha)
            batch.draw(region, x, y, originX, originY, width, height, scaleX, scaleY, rotation)
            batch.setColor(Color.WHITE)
            return
        }

        val w = width * scaleX
        val h = height * scaleY
        val cx = x + originX + (width / 2f - originX) * scaleX
        val cy = y + originY + (height / 2f - originY) * scaleY
        val art = assets.table

        if (castsShadow) {
            // Тень ложится со сдвигом от лампы (свет сверху-слева на картине) и
            // расплывается с высотой — так подъём читается без свечения.
            val spread = 1f + lift * 0.004f
            val offset = SHADOW_OFFSET + lift * 0.12f
            tint.set(0f, 0f, 0f, alpha * (SHADOW_ALPHA - (lift * 0.0015f).coerceAtMost(0.18f)))
            painter.draw(
                batch, art.cardShadow, cx + offset * 0.4f, cy - offset, w * 1.1f * spread, h * 1.07f * spread,
                rotation, 0f, tint, 2, 3,
            )
        }

        tint.set(color.r * shade, color.g * shade, color.b * shade, alpha)
        val ladder = stackStyle == StackStyle.LADDER
        for (i in (stackCount - 1).coerceAtMost(MAX_STACK_VISIBLE) downTo 1) {
            if (ladder) {
                painter.draw(batch, region, cx - i * 2f, cy + i * LADDER_STEP * h, w, h, rotation - i * 1.2f, lift, tint)
            } else {
                painter.draw(batch, region, cx + i * STACK_STEP, cy - i * STACK_STEP, w, h, rotation + i * 1.5f, lift, tint)
            }
        }
        painter.draw(batch, region, cx, cy, w, h, rotation, lift, tint)
        if (ladder && stackCount > 1) {
            com.first.game.ui.table.Badge.draw(
                batch, painter, art, cx + w * 0.36f, cy + h * 0.36f, w * 0.52f, lift,
                "×$stackCount", assets.handLargeFont, Palette.INK, alpha,
            )
        }
        batch.setColor(Color.WHITE)
    }

    fun setBounds(x: Float, y: Float, width: Float, height: Float, centerOrigin: Boolean) {
        setBounds(x, y, width, height)
        if (centerOrigin) setOrigin(width / 2f, height / 2f)
    }

    private companion object {
        /** Насколько темнее рисуется карта, недоступная для розыгрыша. */
        const val DIMMED_SHADE = 0.66f

        /** Тень карты: смещение в единицах доски и плотность на столе. */
        const val SHADOW_OFFSET = 4f
        const val SHADOW_ALPHA = 0.46f

        /** Стопка: шаг сдвига нижней карты и сколько краёв видно максимум. */
        const val STACK_STEP = 3.2f
        const val MAX_STACK_VISIBLE = 4

        /** Лесенка одинаковых карт: шаг вверх в долях высоты карты. */
        const val LADDER_STEP = 0.085f
    }
}
