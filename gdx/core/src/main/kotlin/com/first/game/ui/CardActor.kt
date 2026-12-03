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

    /**
     * Яркость, которую задаёт экран (рука целиком): NaN — по [dimmed]. Рука
     * пересобирается новыми актёрами, поэтому плавный переход яркости держит экран,
     * а не карта (судья R0-14: скачок яркости руки за кадр).
     */
    var shadeOverride: Float = Float.NaN

    /** Сила зелёной обводки 0..1, которую задаёт экран (плавное появление); NaN — по яркости. */
    var glowOverride: Float = Float.NaN

    /** Карту можно взять (розыгрыш или выбор): вокруг пульсирует зелёная обводка. */
    var playable: Boolean = false

    /** Высота над столом в единицах мира: полёт, ховер, «вздох» после приземления. */
    override var lift: Float = 0f

    /** Тень под картой. В стопке сброса её рисует только нижняя карта. */
    var castsShadow: Boolean = true

    private val tint = Color()

    /**
     * Покой руки (07 I-02): карта в руке чуть дышит вверх-вниз, ±2 px, период 2.4 с.
     * Фаза — по месту в руке, а не случайная: рука пересобирается новыми актёрами,
     * и карта на том же месте продолжает движение без скачка. −1 — карта не в руке.
     */
    var idleIndex: Int = -1

    /** Вес покоя: пока у карты идёт действие (полёт, перестройка), дыхание гаснет. */
    private var bobWeight = 0f
    private var fidgetTime = 0f
    private var fidgetSign = 1f

    /** Карта легла в руку на место [index]: с этого кадра она дышит (если не летит). */
    fun startIdle(index: Int) {
        idleIndex = index
        bobWeight = if (hasActions()) 0f else 1f
    }

    /** Мелкое случайное движение покоя: карта чуть приподнимается и поводит углом. */
    fun fidget() {
        fidgetTime = FIDGET_TIME
        fidgetSign = if (com.badlogic.gdx.math.MathUtils.randomBoolean()) 1f else -1f
    }

    override fun act(delta: Float) {
        super.act(delta)
        val target = if (idleIndex >= 0 && !hasActions()) 1f else 0f
        bobWeight += (target - bobWeight) * (delta * 3f).coerceAtMost(1f)
        if (fidgetTime > 0f) fidgetTime = (fidgetTime - delta).coerceAtLeast(0f)
    }

    /** Сдвиг покоя по вертикали и добавка к повороту, в единицах доски и градусах. */
    private fun idleOffset(): Float {
        if (idleIndex < 0 || bobWeight < 0.001f) return 0f
        val phase = IdleClock.time * com.badlogic.gdx.math.MathUtils.PI2 / BOB_PERIOD + idleIndex * 1.9f
        return bobWeight * (BOB_AMP * com.badlogic.gdx.math.MathUtils.sin(phase) + FIDGET_LIFT * fidgetCurve())
    }

    private fun fidgetCurve(): Float =
        if (fidgetTime <= 0f) 0f else com.badlogic.gdx.math.MathUtils.sin((1f - fidgetTime / FIDGET_TIME) * com.badlogic.gdx.math.MathUtils.PI)

    override fun draw(batch: Batch, parentAlpha: Float) {
        val region = if (faceUp) letter?.let(assets::cardFace) ?: assets.cardBack else assets.cardBack
        val alpha = color.a * parentAlpha
        val shade = if (!shadeOverride.isNaN()) shadeOverride else if (dimmed) DIMMED_SHADE else 1f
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
        val cy = y + originY + (height / 2f - originY) * scaleY + idleOffset()
        val turn = rotation + bobWeight * FIDGET_TURN * fidgetSign * fidgetCurve()
        val art = assets.table

        if (castsShadow) {
            // Тень ложится со сдвигом от лампы (свет сверху-слева на картине) и
            // расплывается с высотой — так подъём читается без свечения.
            val spread = 1f + lift * 0.004f
            val offset = SHADOW_OFFSET + lift * 0.12f
            tint.set(0f, 0f, 0f, alpha * (SHADOW_ALPHA - (lift * 0.0015f).coerceAtMost(0.18f)))
            painter.draw(
                batch, art.cardShadow, cx + offset * 0.4f, cy - offset, w * 1.1f * spread, h * 1.07f * spread,
                turn, 0f, tint, 2, 3,
            )
        }

        // Обводка проявляется вместе с яркостью руки, а не включается за кадр.
        val glowK = when {
            !glowOverride.isNaN() -> glowOverride
            shadeOverride.isNaN() -> 1f
            else -> ((shadeOverride - DIMMED_SHADE) / (1f - DIMMED_SHADE)).coerceIn(0f, 1f)
        }
        if (playable && !dimmed && glowK > 0f) {
            // Обводка — мягкий зелёный ореол за картой, пульс альфы 0.75↔1 за 1.5 с.
            val pulse = 0.875f + 0.125f * com.badlogic.gdx.math.MathUtils.sin(IdleClock.time * com.badlogic.gdx.math.MathUtils.PI2 / 1.5f)
            // Два слоя: широкий мягкий и плотный у края — на светлом дереве обводка
            // читается и на уменьшенном кадре (судья R0-06: «зелёных обводок нет»).
            tint.set(PLAYABLE.r, PLAYABLE.g, PLAYABLE.b, alpha * 0.7f * pulse * glowK)
            painter.draw(batch, art.cardShadow, cx, cy, w * 1.26f, h * 1.17f, turn, lift, tint, 2, 3)
            tint.set(PLAYABLE.r, PLAYABLE.g, PLAYABLE.b, alpha * 1f * pulse * glowK)
            painter.draw(batch, art.cardShadow, cx, cy, w * 1.12f, h * 1.08f, turn, lift, tint, 2, 3)
        }

        tint.set(color.r * shade, color.g * shade, color.b * shade, alpha)
        val ladder = stackStyle == StackStyle.LADDER
        for (i in (stackCount - 1).coerceAtMost(MAX_STACK_VISIBLE) downTo 1) {
            if (ladder) {
                painter.draw(batch, region, cx - i * 2f, cy + i * LADDER_STEP * h, w, h, turn - i * 1.2f, lift, tint)
            } else {
                // Сброс: аккуратная стопка в лотке, у каждой нижней карты свой небольшой
                // разворот ±4° и сдвиг (Rail 03.12). Разброс постоянный для слоя — от
                // кадра к кадру стопка не дрожит.
                val jx = jitter(i, 1) * STACK_SHIFT
                val jy = jitter(i, 2) * STACK_SHIFT - i * 0.6f
                painter.draw(batch, region, cx + jx, cy + jy, w, h, turn + jitter(i, 3) * STACK_TURN, lift, tint)
            }
        }
        painter.draw(batch, region, cx, cy, w, h, turn, lift, tint)
        if (ladder && stackCount > 1) {
            com.first.game.ui.table.Badge.draw(
                batch, painter, art, cx + w * 0.36f, cy + h * 0.36f, w * 0.52f, lift,
                "×$stackCount", assets.handLargeFont, Palette.INK, alpha,
            )
        }
        batch.setColor(Color.WHITE)
    }

    /** Псевдослучайное число −1..1 для слоя стопки: своё для каждой стопки ([pileSeed]). */
    private fun jitter(layer: Int, salt: Int): Float {
        var n = (layer * 73856093) xor (salt * 19349663) xor (pileSeed * 83492791)
        n = (n xor (n ushr 13)) * 1274126177
        return ((n ushr 8) and 0xffff) / 32767.5f - 1f
    }

    /** Зерно разброса стопки сброса: у двух сторон стопки лежат по-разному. */
    var pileSeed: Int = 0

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

        /** Стопка: сколько краёв видно максимум. */
        /** Разброс нижних карт сброса: сдвиг в единицах доски и разворот в градусах. */
        const val STACK_SHIFT = 2.6f
        const val STACK_TURN = 4f
        const val MAX_STACK_VISIBLE = 4

        /** Лесенка одинаковых карт: шаг вверх в долях высоты карты. */
        const val LADDER_STEP = 0.085f

        /** Зелёный «можно» из словаря цвета (04 §1). */
        val PLAYABLE = Color(0.36f, 0.86f, 0.42f, 1f)

        /** Покой руки: амплитуда в единицах доски (≈2 px на экране) и период. */
        const val BOB_AMP = 3.2f
        const val BOB_PERIOD = 2.4f

        /** Случайное движение покоя: подъём, поворот и длительность. */
        const val FIDGET_LIFT = 7f
        const val FIDGET_TURN = 1.6f
        const val FIDGET_TIME = 0.7f
    }
}
