package com.first.game

/**
 * Отладочный след партии для съёмки судьёй визуала (tools/judge).
 *
 * Игра сообщает сюда, что происходит на столе, а обёртка съёмки (ScreenshotRunner
 * на десктопе) решает, какие кадры снимать, и пишет журнал «кадр → событие». Без
 * ключей отладки объект ничего не делает и ничего не копит.
 *
 * - `first.seed=N` — партия, ходы ИИ и случайность эффектов воспроизводятся по сиду:
 *   так снимки «до» и «после» правки показывают одну и ту же партию.
 */
object DebugTrace {

    /** Сид партии из ключа `first.seed` или null — тогда случайность обычная. */
    val seed: Long? = System.getProperty("first.seed")?.toLongOrNull()

    /** Включён ли журнал: его заводит обёртка съёмки. */
    var enabled = false

    /** Номер текущего кадра; увеличивает обёртка съёмки. */
    var frame = 0

    /** На столе идёт анимация (очередь режиссёра не пуста). */
    var busy = false

    /** Кадр, на котором показан итог партии, или -1. */
    var resultFrame = -1

    /** Журнал: номер кадра и описание события. */
    val events = mutableListOf<Pair<Int, String>>()

    fun event(name: String) {
        if (enabled) events += frame to name
    }

    fun result() {
        if (!enabled) return
        if (resultFrame < 0) resultFrame = frame
        event("Result")
    }
}
