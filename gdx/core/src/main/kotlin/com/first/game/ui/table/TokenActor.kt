package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.BitmapFont
import com.badlogic.gdx.graphics.g2d.GlyphLayout
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Круглый предмет на столе: жетон эффекта, маркер хода, жетон-выбивка с буквой.
 *
 * Координаты — центр в единицах доски, размер — диаметр. Состояние на столе
 * показывается только так: жетон лежит на своём месте (E4), без свечения.
 * Надпись ([label]) пишется от руки прямо на лицевой стороне и следует за жетоном
 * в перспективе стола: считаем её позицию проекцией центра.
 */
class TokenActor(
    var region: TextureRegion,
    private val art: TableArt,
    diameter: Float,
) : Actor(), Liftable {

    /** Высота над столом в единицах мира: падение на место и подъём при снятии. */
    override var lift: Float = 0f

    /** Надпись на лицевой стороне (буква на выбивке) и её шрифт/цвет. */
    var label: String? = null
    var labelFont: BitmapFont? = null
    val labelColor = Color(0.16f, 0.12f, 0.08f, 1f)

    /** Где надпись: по центру лица (выбивка) или бумажным кружком на краю (замок). */
    var labelAt = LabelAt.CENTER

    enum class LabelAt { CENTER, BADGE }

    private val tint = Color()
    private val glyphs = GlyphLayout()
    private val centre = Vector2()

    init {
        setSize(diameter, diameter * region.regionHeight / region.regionWidth)
        setOrigin(width / 2f, height / 2f)
    }

    /** Ставит центр жетона в точку доски. */
    fun placeAt(cx: Float, cy: Float) = setPosition(cx - width / 2f, cy - height / 2f)

    val centreX: Float get() = x + width / 2f
    val centreY: Float get() = y + height / 2f

    override fun draw(batch: Batch, parentAlpha: Float) {
        val painter = PlaneGroup.painterOf(this) ?: return
        val alpha = color.a * parentAlpha
        if (alpha <= 0.01f) return
        val w = width * scaleX
        val h = height * scaleY
        val cx = centreX
        val cy = centreY

        val offset = 3f + lift * 0.12f
        tint.set(0f, 0f, 0f, alpha * (0.5f - (lift * 0.002f).coerceAtMost(0.3f)))
        painter.draw(batch, art.roundShadow, cx + offset * 0.4f, cy - offset, w * 1.12f, h * 1.12f, 0f, 0f, tint, 2, 2)

        tint.set(color.r, color.g, color.b, alpha)
        painter.draw(batch, region, cx, cy, w, h, rotation, lift, tint, 3, 3)

        val text = label ?: return
        val font = labelFont ?: return
        if (labelAt == LabelAt.BADGE) {
            Badge.draw(
                batch, painter, art, cx + w * 0.42f, cy + h * 0.38f, w * 0.55f, lift,
                text, font, labelColor, alpha,
            )
            return
        }
        val space = painter.space
        space.toWorld(cx, cy, centre)
        val grow = 1f + lift * TablePainter.LIFT_GROWTH
        val px = w * space.scaleAt(cx, cy) * grow
        font.data.setScale(px * 0.42f / font.capHeight)
        font.color = tint.set(labelColor.r, labelColor.g, labelColor.b, alpha * labelColor.a)
        glyphs.setText(font, text)
        font.draw(batch, glyphs, centre.x - glyphs.width / 2f, centre.y + lift + glyphs.height / 2f)
        font.data.setScale(1f)
        font.color = Color.WHITE
    }
}
