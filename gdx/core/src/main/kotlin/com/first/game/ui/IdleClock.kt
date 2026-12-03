package com.first.game.ui

/**
 * Общие часы покоя стола. Петли покоя (рука, фигурки, лампы) берут фазу отсюда,
 * а не из своего актёра: актёров руки пересоздают при каждой пересборке, и
 * собственные часы обнулялись бы скачком.
 */
object IdleClock {
    var time: Float = 0f
        private set

    fun advance(delta: Float) {
        time += delta
    }
}
