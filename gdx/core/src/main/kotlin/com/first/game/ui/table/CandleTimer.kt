package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.MathUtils

/**
 * Таймер хода — свеча у фигурки того, чьего хода ждут (E6 р.3, вместо фитиля).
 *
 * Как и прежние песочные часы, появляется только на последних секундах: пока
 * времени много, отсчёт над столом лишь отвлекает. Воск сгорает к нулю, пламя
 * дрожит тем сильнее, чем меньше осталось, — цифр нет.
 */
class CandleTimer(private val art: TableArt) {

    var threshold = 10f

    private val wax = TextureRegion()
    private val tint = Color()
    private var clock = 0f

    /**
     * @param baseX центр подсвечника в мире
     * @param baseY низ подсвечника в мире
     * @param height полная высота свечи в мире
     */
    fun draw(batch: Batch, delta: Float, secondsLeft: Float, baseX: Float, baseY: Float, height: Float) {
        clock += delta
        if (secondsLeft > threshold || secondsLeft <= 0f) return
        val candle = art.region("candle") ?: return
        val flame = art.region("flame")
        val alpha = ((threshold - secondsLeft) / 0.8f).coerceIn(0f, 1f)
        // Подсвечник (нижняя треть) не сгорает, воск над ним — пропорционально времени.
        val left = (secondsLeft / threshold).coerceIn(0f, 1f)
        val keep = HOLDER + (1f - HOLDER) * (0.15f + 0.85f * left)
        wax.setRegion(candle)
        wax.setV(candle.v2 - (candle.v2 - candle.v) * keep)
        val width = height * candle.regionWidth / candle.regionHeight
        val drawn = height * keep

        tint.set(0f, 0f, 0f, 0.3f * alpha)
        batch.color = tint
        batch.draw(art.roundShadow, baseX - width * 0.55f + 4f, baseY - width * 0.25f - 3f, width * 1.1f, width * 0.5f)
        batch.setColor(1f, 1f, 1f, alpha)
        batch.draw(wax, baseX - width / 2f, baseY, width, drawn)

        flame ?: return
        val heat = 1f - left
        val flicker = 1f + MathUtils.sin(clock * (9f + heat * 10f)) * (0.06f + heat * 0.1f) +
            MathUtils.sin(clock * 23f) * 0.04f
        val fw = width * 0.34f * flicker
        val fh = fw * flame.regionHeight / flame.regionWidth * flicker
        val topY = baseY + drawn - height * WICK_DROP
        // Тёплый ореол — единственное свечение на столе: его даёт живой огонь.
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
        tint.set(1f, 0.7f, 0.35f, 0.25f * alpha * flicker)
        batch.color = tint
        batch.draw(art.dot, baseX - fw * 1.6f, topY - fw * 0.6f, fw * 3.2f, fw * 3.2f)
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
        batch.setColor(1f, 1f, 1f, alpha)
        batch.draw(flame, baseX - fw / 2f, topY, fw / 2f, 0f, fw, fh, 1f, 1f, MathUtils.sin(clock * 5f) * 4f)
        batch.color = Color.WHITE
    }

    private companion object {
        /** Доля высоты спрайта, занятая подсвечником: она не сгорает. */
        const val HOLDER = 0.22f

        /** Насколько ниже верхнего края спрайта начинается фитиль. */
        const val WICK_DROP = 0.02f
    }
}
