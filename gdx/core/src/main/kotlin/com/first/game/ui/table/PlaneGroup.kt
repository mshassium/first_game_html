package com.first.game.ui.table

import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.scenes.scene2d.Group

/**
 * Группа, чьи дети живут в координатах доски, а не экрана.
 *
 * Анимации scene2d (moveTo, sizeTo, rotateTo) работают в плоских координатах —
 * здесь это плоскость стола, и карта едет по нему так же, как ехала по экрану.
 * На экран её выводит сам актёр через [painter]; касания экрана группа переводит
 * обратно в доску, поэтому ClickListener'ы карт работают без изменений.
 *
 * Пока [painter] не задан (портретная раскладка), группа прозрачна: координаты
 * детей — это координаты экрана, как было до стола.
 */
class PlaneGroup : Group() {

    var painter: TablePainter? = null

    init {
        isTransform = false
    }

    override fun parentToLocalCoordinates(parentCoords: Vector2): Vector2 {
        val space = painter?.space ?: return super.parentToLocalCoordinates(parentCoords)
        return space.toBoard(parentCoords.x, parentCoords.y, parentCoords)
    }

    override fun localToParentCoordinates(localCoords: Vector2): Vector2 {
        val space = painter?.space ?: return super.localToParentCoordinates(localCoords)
        return space.toWorld(localCoords.x, localCoords.y, localCoords)
    }

    companion object {
        /** Художник ближайшей группы стола или null, если актёр рисуется на экране. */
        fun painterOf(actor: Actor): TablePainter? {
            var parent = actor.parent
            while (parent != null) {
                if (parent is PlaneGroup) return parent.painter
                parent = parent.parent
            }
            return null
        }
    }
}
