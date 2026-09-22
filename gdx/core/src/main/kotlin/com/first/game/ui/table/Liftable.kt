package com.first.game.ui.table

import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.scenes.scene2d.actions.TemporalAction

/** Предмет, который можно поднять над столом: карта, жетон. */
interface Liftable {
    var lift: Float
}

/** Подъём до высоты [to] — ховер, падение жетона на место, снятие со стола. */
class LiftTo(private val to: Float, duration: Float, interpolation: Interpolation = Interpolation.sine) :
    TemporalAction(duration, interpolation) {
    private var from = 0f

    override fun begin() {
        from = (target as Liftable).lift
    }

    override fun update(percent: Float) {
        (target as Liftable).lift = from + (to - from) * percent
    }
}

/**
 * Дуга полёта: предмет поднимается на [height] к середине пути и опускается к концу.
 * Идёт параллельно с moveTo — так карта не скользит по столу, а перелетает.
 */
class LiftArc(private val height: Float, duration: Float) : TemporalAction(duration) {
    override fun update(percent: Float) {
        (target as Liftable).lift = MathUtils.sin(percent * MathUtils.PI) * height
    }

    override fun end() {
        (target as Liftable).lift = 0f
    }
}
