package com.first.game.ui

import com.first.game.AnimationSpeed

/**
 * Очередь анимаций поверх потока игровых событий.
 *
 * Состояние игры к моменту постановки в очередь уже изменено движком — режиссёр
 * только приводит картинку в соответствие. Поэтому упавшая или пропущенная
 * анимация не может испортить партию.
 */
class AnimationDirector(
    private val speed: () -> AnimationSpeed,
    /** Множитель темпа экрана поверх настройки игрока (стол клуба идёт медленнее). */
    private val tempo: () -> Float = { 1f },
) {

    /** Шаг анимации: делает своё дело и вызывает [onDone], когда закончил. */
    private val queue = ArrayDeque<(onDone: () -> Unit) -> Unit>()

    private var running = false

    val isIdle: Boolean get() = !running && queue.isEmpty()

    fun enqueue(step: (onDone: () -> Unit) -> Unit) {
        queue.addLast(step)
        pump()
    }

    fun clear() {
        queue.clear()
        running = false
    }

    /** Длительность с учётом настройки скорости и темпа экрана. */
    fun duration(seconds: Float): Float = seconds * speed().factor * tempo()

    private fun pump() {
        if (running) return
        val step = queue.removeFirstOrNull()
        if (step == null) return
        running = true
        step {
            running = false
            pump()
        }
    }
}
