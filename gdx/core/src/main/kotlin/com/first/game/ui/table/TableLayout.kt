package com.first.game.ui.table

import com.badlogic.gdx.math.Rectangle
import com.first.game.domain.Letter
import com.first.game.domain.Side

/**
 * Где что лежит на столе светлого клуба, в единицах доски [TableSpace].
 *
 * Числа — из прототипа E8 (раунд 8), где раскладку уже видел судья: пять слотов
 * в ряду, ряд противника сверху, свой снизу, гнёзда жетонов у левого края коврика,
 * колоды нарисованы на картине справа. Прямоугольники отдаются в том же виде, что
 * у [com.first.game.ui.BoardLayout], — левый нижний угол и размер, — чтобы экран
 * партии двигал карты теми же действиями scene2d.
 */
class TableLayout {

    val cardWidth: Float = CARD_W * TableSpace.WIDTH
    val cardHeight: Float = CARD_H * TableSpace.HEIGHT

    /** Слот буквы в SPACE стороны: у каждой буквы своё постоянное место. */
    fun spaceSlot(side: Side, letter: Letter): Rectangle =
        card(COLS[Letter.ALL.indexOf(letter)], rowV(side))

    fun spaceSlots(side: Side): List<Rectangle> = Letter.ALL.map { spaceSlot(side, it) }

    /** Сброс стороны — растущая стопка в конце её ряда, лицом вверх. */
    fun discard(side: Side): Rectangle = card(DISCARD_U, rowV(side), DISCARD_SCALE)

    /** Колода стороны: нарисована на картине, карты вылетают прямо из неё. */
    fun deck(side: Side): Rectangle =
        if (side == Side.AI) card(DECK_AI_U, DECK_AI_V, DECK_SCALE) else card(DECK_YOU_U, DECK_YOU_V, DECK_SCALE)

    /**
     * Рука противника: за дальним краем коврика. Карт его руки не видно, поэтому
     * взятая им карта уходит туда и там же растворяется.
     */
    fun opponentHand(): Rectangle = card(0.5f, OPP_HAND_V, 0.9f)

    /** Карты руки игрока, до семи, веером у нижнего края экрана (фронтально). */
    fun handSlots(count: Int): List<HandSlot> {
        if (count <= 0) return emptyList()
        val w = cardWidth * HAND_SCALE
        val h = cardHeight * HAND_SCALE
        val step = minOf(w * 1.1f, HAND_SPAN / maxOf(1, count - 1))
        val cy = y(HAND_V)
        return List(count) { i ->
            val k = i - (count - 1) / 2f
            val cx = TableSpace.WIDTH / 2f + k * step
            // Лёгкий веер: крайние карты чуть ниже и повёрнуты наружу.
            val drop = k * k * HAND_ARC
            HandSlot(Rectangle(cx - w / 2f, cy - h / 2f - drop, w, h), -k * HAND_TILT)
        }
    }

    /** Гнездо жетона стороны у левого края коврика. */
    fun socket(side: Side, kind: Socket): Pair<Float, Float> {
        val v = if (side == Side.AI) SOCKETS_AI[kind.ordinal] else SOCKETS_YOU[kind.ordinal]
        return x(SOCKET_U) to y(v)
    }

    val socketDiameter: Float = SOCKET_D * TableSpace.WIDTH
    val tokenDiameter: Float = TOKEN_D * TableSpace.WIDTH

    /** Жетон на угол карты (решение E8 р.6): правый нижний угол, чуть внутрь. */
    fun cornerOf(card: Rectangle): Pair<Float, Float> =
        (card.x + card.width * 0.86f) to (card.y + card.height * 0.12f)

    /** Жетон «рядом» с предметом стола — у колоды или сброса, со стороны центра коврика. */
    fun besideOf(target: Rectangle): Pair<Float, Float> =
        (target.x - tokenDiameter * 0.75f) to (target.y + target.height * 0.5f)

    /** Служебные жетоны на дереве слева от коврика: меню и правила. */
    fun menuToken(): Pair<Float, Float> = x(-0.047f) to y(0.07f)
    fun rulesToken(): Pair<Float, Float> = x(-0.047f) to y(0.19f)
    val serviceDiameter: Float = 0.05f * TableSpace.WIDTH

    /** Ряд жетонов-выбивок для выбора буквы: над рукой, перед ковриком. */
    fun choiceRow(count: Int): List<Pair<Float, Float>> {
        val step = CHOICE_D * TableSpace.WIDTH * 1.35f
        return List(count) { i -> (TableSpace.WIDTH / 2f + (i - (count - 1) / 2f) * step) to y(CHOICE_V) }
    }

    val choiceDiameter: Float = CHOICE_D * TableSpace.WIDTH

    /** Подпись выбора — бумажная бирка над жетонами. */
    fun choiceCaption(): Pair<Float, Float> = (TableSpace.WIDTH / 2f) to y(CHOICE_CAPTION_V)

    /** Где стоят фигурки (нарисованы на картине): отсюда бросают кубики. */
    fun figurine(side: Side): Pair<Float, Float> =
        if (side == Side.AI) x(-0.12f) to y(0.02f) else x(-0.16f) to y(0.62f)

    private fun card(u: Float, v: Float, scale: Float = 1f): Rectangle {
        val w = cardWidth * scale
        val h = cardHeight * scale
        return Rectangle(x(u) - w / 2f, y(v) - h / 2f, w, h)
    }

    private fun rowV(side: Side) = if (side == Side.AI) ROWS[0] else ROWS[1]

    enum class Socket { MARKER, FORBID, TRAP }

    data class HandSlot(val rect: Rectangle, val rotation: Float)

    companion object {
        fun x(u: Float) = u * TableSpace.WIDTH
        fun y(v: Float) = (1f - v) * TableSpace.HEIGHT

        const val CARD_W = 0.105f
        const val CARD_H = 0.355f
        private val COLS = floatArrayOf(0.22f, 0.36f, 0.50f, 0.64f, 0.78f)
        private val ROWS = floatArrayOf(0.275f, 0.725f)

        private const val DISCARD_U = 0.915f
        private const val DISCARD_SCALE = 0.92f

        private const val DECK_AI_U = 1.1124f
        private const val DECK_AI_V = 0.40f
        private const val DECK_YOU_U = 1.0692f
        private const val DECK_YOU_V = 0.8746f
        private const val DECK_SCALE = 0.95f

        private const val OPP_HAND_V = -0.16f

        private const val HAND_V = 1.25f
        private const val HAND_SCALE = 0.98f
        private const val HAND_SPAN = 700f
        private const val HAND_TILT = 2.6f
        private const val HAND_ARC = 2.2f

        /** Гнёзда: маркер хода у внешнего края, дальше запрет и ловушки. */
        private const val SOCKET_U = 0.075f
        private val SOCKETS_AI = floatArrayOf(0.10f, 0.245f, 0.39f)
        private val SOCKETS_YOU = floatArrayOf(0.90f, 0.755f, 0.61f)
        private const val SOCKET_D = 0.062f
        private const val TOKEN_D = 0.056f

        private const val CHOICE_V = 1.13f
        private const val CHOICE_D = 0.075f
        private const val CHOICE_CAPTION_V = 1.0f
    }
}
