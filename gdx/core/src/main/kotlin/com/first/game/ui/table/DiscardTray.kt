package com.first.game.ui.table

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.Texture
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.utils.Disposable

/**
 * Лоток сброса как предмет мира в портрете (Rail 03.12, судья R0-12).
 *
 * На портретной картине лотка нет, и стопки сброса лежали на голом дереве. Здесь
 * рисуется тот же лоток, что на альбомной картине (`gdx/tools/props/tray.py`
 * вырезает его по наружному контуру стенок). Он ставится так, чтобы центр его дна
 * совпал с [TableLayout.trayFloor], и масштабируется так, чтобы дно было ровно
 * 220 × 79 единиц доски — по этим же размерам [TableLayout.discard] раскладывает
 * стопки. Лоток лежит в слое стола, под картами: стопки лежат на его дне.
 * В альбоме лоток нарисован на самой картине — актёр ничего не рисует.
 */
class DiscardTray(
    private val spaceProvider: () -> TableSpace?,
    private val floor: () -> Pair<Float, Float>?,
) : Actor(), Disposable {

    private var texture: Texture? = null
    private val p = Vector2()
    private val tint = Color()

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val (bx, by) = floor() ?: return
        val tex = texture ?: Texture(Gdx.files.internal(FILE)).also {
            it.setFilter(Texture.TextureFilter.Linear, Texture.TextureFilter.Linear)
            texture = it
        }
        space.toWorld(bx, by, p)
        val unit = space.scaleAt(bx, by)
        val sx = TableLayout.TRAY_FLOOR_W * unit / FLOOR_W_PX
        val sy = TableLayout.TRAY_FLOOR_H * unit / FLOOR_H_PX
        val w = tex.width * sx
        val h = tex.height * sy
        val x = p.x - FLOOR_CX * sx
        val top = p.y + FLOOR_CY * sy
        // Тень лотка на столе: тот же силуэт тёмным, со сдвигом от ламп вниз-влево,
        // как у нарисованного лотка на альбомной картине.
        tint.set(0.12f, 0.06f, 0.02f, 0.38f * parentAlpha)
        batch.color = tint
        batch.draw(tex, x - w * 0.025f, top - h - h * 0.05f, w * 1.02f, h)
        tint.set(1f, 1f, 1f, parentAlpha)
        batch.color = tint
        batch.draw(tex, x, top - h, w, h)
        batch.color = Color.WHITE
    }

    override fun dispose() {
        texture?.dispose()
        texture = null
    }

    private companion object {
        const val FILE = "props/portrait/tray.png"

        /** Дно в пикселях спрайта (вывод tray.py): средняя ширина, глубина и центр, y вниз. */
        const val FLOOR_W_PX = 177.5f
        const val FLOOR_H_PX = 57.5f
        const val FLOOR_CX = 121.5f
        const val FLOOR_CY = 64.25f
    }
}
