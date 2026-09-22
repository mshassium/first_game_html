package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.scenes.scene2d.Group
import com.badlogic.gdx.scenes.scene2d.InputEvent
import com.badlogic.gdx.scenes.scene2d.Touchable
import com.badlogic.gdx.scenes.scene2d.actions.Actions
import com.badlogic.gdx.scenes.scene2d.ui.Image
import com.badlogic.gdx.scenes.scene2d.ui.Label
import com.badlogic.gdx.scenes.scene2d.utils.ClickListener
import com.badlogic.gdx.utils.Align
import com.first.game.assets.Assets
import com.first.game.ui.Theme

/**
 * Раскрытый блокнот на столе — вместо модальных окон (E6 U3, E8 р.2).
 *
 * Меню, пауза, итог партии пишутся от руки на его страницах: слева заголовок
 * и пояснение, справа пункты, по которым можно нажать. Окно «из интерфейса»
 * судья отверг — всё, что игрок читает, лежит на том же столе.
 */
class Notepad(
    private val assets: Assets,
    private val theme: Theme,
    worldWidth: Float,
    worldHeight: Float,
    /** Насколько притушить стол под блокнотом: 0 — не трогать. */
    dim: Float = 0.38f,
    /** Ширина блокнота в долях экрана. */
    size: Float = 0.78f,
    /** Где центр блокнота по высоте, в долях экрана. */
    centerY: Float = 0.5f,
) : Group() {

    private val pad = assets.table.region("notepad")
    val pageWidth: Float
    val pageHeight: Float
    private val left: Float
    private val bottom: Float
    private val height: Float

    init {
        setSize(worldWidth, worldHeight)
        if (dim > 0f) {
            val shade = Image(theme.dim(dim))
            shade.setBounds(0f, 0f, worldWidth, worldHeight)
            addActor(shade)
        }
        val region = pad
        val w = minOf(worldWidth * size, worldHeight * 0.95f * ASPECT)
        val h = w / ASPECT
        left = (worldWidth - w) / 2f
        bottom = (worldHeight * centerY - h / 2f).coerceIn(worldHeight * 0.01f, worldHeight * 0.99f - h)
        height = h
        pageWidth = w * PAGE
        pageHeight = h
        if (region != null) {
            val image = Image(region)
            image.setBounds(left, bottom, w, h)
            image.setOrigin(w / 2f, h / 2f)
            image.rotation = TILT
            image.touchable = Touchable.disabled
            addActor(image)
        }
        color.a = 0f
        addAction(Actions.fadeIn(0.22f))
    }

    /** Заголовок и пояснение на левой странице. */
    fun leftPage(title: String, body: String?, titleColor: Color = INK) {
        val x = left + pageWidth * 0.18f
        val width = pageWidth * 0.72f
        val heading = label(title, large = true, color = titleColor)
        heading.setWrap(true)
        heading.width = width
        heading.setAlignment(Align.center)
        heading.pack()
        heading.width = width
        heading.setPosition(x, bottom + height * 0.72f - heading.height / 2f)
        addActor(heading)
        if (body != null) {
            val text = label(body, large = false, color = INK_SOFT)
            text.setWrap(true)
            text.width = width
            text.setAlignment(Align.center)
            text.pack()
            text.width = width
            text.setPosition(x, heading.y - text.height - height * 0.05f)
            addActor(text)
        }
    }

    /** Пункт на правой странице: строка почерком, по которой можно нажать. */
    fun item(index: Int, text: String, onClick: () -> Unit) {
        val x = left + pageWidth + pageWidth * 0.14f
        val lineHeight = height * 0.112f
        val line = label("— $text", large = false, color = INK)
        line.setPosition(x, bottom + height * 0.72f - index * lineHeight - line.height / 2f)
        line.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) = onClick()
            override fun enter(event: InputEvent?, x: Float, y: Float, pointer: Int, fromActor: com.badlogic.gdx.scenes.scene2d.Actor?) {
                line.color = HOVER
            }
            override fun exit(event: InputEvent?, x: Float, y: Float, pointer: Int, toActor: com.badlogic.gdx.scenes.scene2d.Actor?) {
                line.color = INK
            }
        })
        addActor(line)
    }

    private fun label(text: String, large: Boolean, color: Color): Label {
        val font = if (large) assets.handLargeFont else assets.handFont
        val label = Label(text, Label.LabelStyle(font, Color.WHITE))
        label.color = color
        val target = if (large) height * 0.085f else height * 0.052f
        label.setFontScale(target / font.capHeight)
        return label
    }

    companion object {
        /** Графит карандаша и тёмно-синие чернила ручки — цвета записей в блокноте. */
        val INK = Color(0.17f, 0.2f, 0.33f, 1f)
        val INK_SOFT = Color(0.3f, 0.31f, 0.38f, 1f)
        val HOVER = Color(0.72f, 0.36f, 0.2f, 1f)
        val WIN = Color(0.23f, 0.45f, 0.22f, 1f)
        val LOSE = Color(0.62f, 0.2f, 0.18f, 1f)

        private const val ASPECT = 821f / 572f
        private const val PAGE = 0.5f
        private const val TILT = -1.2f
    }
}
