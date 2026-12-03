package com.first.game.ui.table

import com.badlogic.gdx.math.MathUtils

/**
 * Расписание фоновой жизни стола (pipeline-rules §5).
 *
 * Петли покоя (лампа 5.6 с, свет фигурок 3.4 и 4.3 с, рука 2.4 с) идут сами в
 * своих актёрах. Здесь — то, что поверх петель прячет их повтор:
 * - мелочи раз в 0.9–2.8 с: карта в руке поводит углом, искра в ладони фигурки,
 *   пылинка в луче, клуб пара, дракончик косится;
 * - акценты раз в 7–10 с и не два одинаковых подряд: фигурка противника
 *   «задумалась», дракончик фыркает, лампу качнул сквозняк, рябь по кофе.
 *
 * Пока на столе идёт событие, расписание стоит: фон уступает действию сразу.
 */
class IdleLife(
    private val micro: List<() -> Unit>,
    private val accents: List<() -> Unit>,
) {
    private var microTimer = MathUtils.random(0.9f, 2.8f)
    private var accentTimer = MathUtils.random(7f, 10f)
    private var lastMicro = -1
    private var lastAccent = -1

    fun update(delta: Float, idle: Boolean) {
        if (!idle) return
        microTimer -= delta
        if (microTimer <= 0f) {
            microTimer = MathUtils.random(0.9f, 2.8f)
            lastMicro = pick(micro.size, lastMicro)
            micro[lastMicro]()
        }
        accentTimer -= delta
        if (accentTimer <= 0f) {
            accentTimer = MathUtils.random(7f, 10f)
            lastAccent = pick(accents.size, lastAccent)
            accents[lastAccent]()
            // Мелочь сразу после акцента затёрла бы его.
            microTimer = maxOf(microTimer, 1.2f)
        }
    }

    /** Случайный номер, но не тот же, что в прошлый раз. */
    private fun pick(size: Int, last: Int): Int {
        if (size <= 1) return 0
        if (last < 0) return MathUtils.random(size - 1)
        var i = MathUtils.random(size - 2)
        if (i >= last) i++
        return i
    }
}
