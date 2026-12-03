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

    /**
     * Портретная картина (круг 1 судьи): коврик тот же, но колоды, фигурки и
     * гнёзда стоят по-другому, а под ковриком много дерева — рука там крупнее.
     */
    var portrait: Boolean = false

    private val p: Params get() = if (portrait) PORTRAIT else LANDSCAPE

    val cardWidth: Float = CARD_W * TableSpace.WIDTH
    val cardHeight: Float = CARD_H * TableSpace.HEIGHT

    /** Слот буквы в SPACE стороны: у каждой буквы своё постоянное место. */
    fun spaceSlot(side: Side, letter: Letter): Rectangle =
        card(COLS[Letter.ALL.indexOf(letter)], rowV(side))

    fun spaceSlots(side: Side): List<Rectangle> = Letter.ALL.map { spaceSlot(side, it) }

    /**
     * Сброс стороны — стопка лицом вверх вне сетки SPACE (судья R0-01: стопка в
     * конце ряда читалась шестой картой ряда). Обе стопки лежат на дне деревянного
     * лотка: в альбоме лоток нарисован на картине справа вверху, в портрете это
     * отдельный предмет мира под ковриком ([trayFloor], Rail 03.12, R0-12).
     *
     * Rail 03.12: карты лежали наискось поверх борта. Дно лотка — 220 × 79 единиц
     * доски (обратная гомография по внутреннему краю стенок), а карта стоит
     * продольно глубже дна. Поэтому в лотке карта лежит поперёк (поворот ~90°,
     * вдоль длинной стороны лотка) и мельче: 0.55 слота — 91 × 58 единиц, две
     * стопки рядом с полями 12 единиц от стенок и 14 между собой.
     */
    fun discard(side: Side): Rectangle {
        val (u, v) = if (side == Side.AI) p.discardAi else p.discardYou
        return card(u, v, DISCARD_SCALE)
    }

    /** Поворот стопки сброса: поперёк лотка, каждая сторона чуть по-своему (±4°). */
    fun discardTilt(side: Side): Float = if (side == Side.AI) 92.5f else 88f

    /**
     * Жетон у сброса (перо R, пепел сгоревшей карты): на дне лотка места нет, поэтому
     * он лежит на столе рядом с лотком (в альбоме — перед передней стенкой под своей
     * стопкой, в портрете — справа от лотка) и карту не перекрывает.
     */
    fun discardToken(side: Side): Pair<Float, Float> {
        val (u, v) = if (side == Side.AI) p.discardTokenAi else p.discardTokenYou
        return x(u) to y(v)
    }

    /** Центр дна лотка в портрете (точка доски) или null, если лоток нарисован на картине. */
    fun trayFloor(): Pair<Float, Float>? = p.trayFloor?.let { (u, v) -> x(u) to y(v) }

    /** Колода стороны: нарисована на картине, карты вылетают прямо из неё. */
    fun deck(side: Side): Rectangle =
        if (side == Side.AI) card(p.deckAiU, p.deckAiV, DECK_SCALE) else card(p.deckYouU, p.deckYouV, DECK_SCALE)

    /**
     * Рука противника: за дальним краем коврика. Карт его руки не видно, поэтому
     * взятая им карта уходит туда и там же растворяется.
     */
    fun opponentHand(): Rectangle = card(0.5f, p.oppHandV, 0.9f)

    /** Карты руки игрока, до семи, веером у нижнего края экрана (фронтально). */
    fun handSlots(count: Int): List<HandSlot> {
        if (count <= 0) return emptyList()
        val w = cardWidth * p.handScale
        val h = cardHeight * p.handScale
        val step = minOf(w * 1.1f, p.handSpan / maxOf(1, count - 1))
        val cy = y(p.handV)
        return List(count) { i ->
            val k = i - (count - 1) / 2f
            val cx = TableSpace.WIDTH / 2f + k * step
            // Лёгкий веер: крайние карты чуть ниже и повёрнуты наружу.
            val drop = k * k * HAND_ARC
            HandSlot(Rectangle(cx - w / 2f, cy - h / 2f - drop, w, h), -k * HAND_TILT)
        }
    }

    /**
     * Слот показа (T-03, E-R): добранная или возвращённая карта на 1.2 с встаёт
     * сюда крупно, лицом к зрителю, — на край стола, где нет целей. Потом в руку.
     */
    fun showcase(): Rectangle = card(p.show.first, p.show.second, p.showScale)

    /** Гнездо жетона стороны у левого края коврика. */
    fun socket(side: Side, kind: Socket): Pair<Float, Float> {
        val v = if (side == Side.AI) p.socketsAi[kind.ordinal] else p.socketsYou[kind.ordinal]
        return x(p.socketU) to y(v)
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
    fun menuToken(): Pair<Float, Float> = x(p.menu.first) to y(p.menu.second)
    fun rulesToken(): Pair<Float, Float> = x(p.rules.first) to y(p.rules.second)
    val serviceDiameter: Float get() = p.serviceD * TableSpace.WIDTH

    /** Ряд жетонов-выбивок для выбора буквы: над рукой, перед ковриком. */
    fun choiceRow(count: Int): List<Pair<Float, Float>> {
        val step = p.choiceD * TableSpace.WIDTH * 1.35f
        return List(count) { i -> (TableSpace.WIDTH / 2f + (i - (count - 1) / 2f) * step) to y(p.choiceV) }
    }

    val choiceDiameter: Float get() = p.choiceD * TableSpace.WIDTH

    /** Подпись выбора — бумажная бирка над жетонами. */
    fun choiceCaption(): Pair<Float, Float> = (TableSpace.WIDTH / 2f) to y(p.choiceCaptionV)

    /** Где стоят фигурки (нарисованы на картине): отсюда бросают кубики. */
    fun figurine(side: Side): Pair<Float, Float> =
        if (side == Side.AI) x(p.figAi.first) to y(p.figAi.second) else x(p.figYou.first) to y(p.figYou.second)

    private fun card(u: Float, v: Float, scale: Float = 1f): Rectangle {
        val w = cardWidth * scale
        val h = cardHeight * scale
        return Rectangle(x(u) - w / 2f, y(v) - h / 2f, w, h)
    }

    private fun rowV(side: Side) = if (side == Side.AI) ROWS[0] else ROWS[1]

    enum class Socket { MARKER, FORBID, TRAP }

    data class HandSlot(val rect: Rectangle, val rotation: Float)

    /** Всё, чем раскладка альбома отличается от портретной; доли коврика (u вправо, v вниз). */
    private class Params(
        val deckAiU: Float, val deckAiV: Float, val deckYouU: Float, val deckYouV: Float,
        val oppHandV: Float,
        val handV: Float, val handScale: Float, val handSpan: Float,
        val socketU: Float, val socketsAi: FloatArray, val socketsYou: FloatArray,
        val choiceV: Float, val choiceD: Float, val choiceCaptionV: Float,
        val menu: Pair<Float, Float>, val rules: Pair<Float, Float>, val serviceD: Float,
        val figAi: Pair<Float, Float>, val figYou: Pair<Float, Float>,
        val discardAi: Pair<Float, Float>, val discardYou: Pair<Float, Float>, val discardTokenAi: Pair<Float, Float>, val discardTokenYou: Pair<Float, Float>,
        val trayFloor: Pair<Float, Float>?,
        val show: Pair<Float, Float>, val showScale: Float,
    )

    companion object {
        fun x(u: Float) = u * TableSpace.WIDTH
        fun y(v: Float) = (1f - v) * TableSpace.HEIGHT

        const val CARD_W = 0.105f
        const val CARD_H = 0.355f
        private val COLS = floatArrayOf(0.22f, 0.36f, 0.50f, 0.64f, 0.78f)
        private val ROWS = floatArrayOf(0.275f, 0.725f)


        private const val DECK_SCALE = 0.95f

        /** Карта в лотке сброса — доля слота: поперёк дна 220 × 79 единиц (см. [discard]). */
        private const val DISCARD_SCALE = 0.55f

        /** Дно лотка в единицах доски: по нему портретный лоток масштабируется. */
        const val TRAY_FLOOR_W = 220f
        const val TRAY_FLOOR_H = 79f
        private const val HAND_TILT = 2.6f
        private const val HAND_ARC = 2.2f
        private const val SOCKET_D = 0.062f
        private const val TOKEN_D = 0.056f

        /** Альбом: числа E8–E9, колоды справа от коврика, рука по низу картины. */
        private val LANDSCAPE = Params(
            deckAiU = 1.1124f, deckAiV = 0.40f, deckYouU = 1.0692f, deckYouV = 0.8746f,
            oppHandV = -0.16f,
            handV = 1.25f, handScale = 0.98f, handSpan = 700f,
            socketU = 0.075f,
            socketsAi = floatArrayOf(0.10f, 0.245f, 0.39f),
            socketsYou = floatArrayOf(0.90f, 0.755f, 0.61f),
            choiceV = 1.13f, choiceD = 0.075f, choiceCaptionV = 1.0f,
            menu = -0.047f to 0.07f, rules = -0.047f to 0.19f, serviceD = 0.05f,
            figAi = -0.12f to 0.02f, figYou = -0.16f to 0.62f,
            // Лоток на картине: дно u 1.169…1.382, v −0.04…0.13 (обратная гомография по
            // внутреннему краю стенок, картина 1536×864: 1310,205 / 1485,199 / 1507,261 / 1317,258).
            discardAi = 1.2175f to 0.045f, discardYou = 1.3225f to 0.045f, discardTokenAi = 1.2175f to 0.33f, discardTokenYou = 1.3225f to 0.33f,
            trayFloor = null,
            show = 0.92f to 0.5f, showScale = 1.7f,
        )

        /**
         * Портрет: точки измерены на картине P1 обратной гомографией. Колоды — над
         * и под правым краем коврика, рука крупнее и ниже, на свободном дереве.
         * Гнёзда игрока подняты: у левого нижнего угла коврика стоит фигурка.
         */
        private val PORTRAIT = Params(
            deckAiU = 0.972f, deckAiV = -0.273f, deckYouU = 0.910f, deckYouV = 1.184f,
            oppHandV = -0.30f,
            // Судья R0-12 (A13): рука поднята с нарисованных предметов на свободное
            // дерево в середине кадра и стала крупнее — середина экрана больше не пуста,
            // а рука не лежит поверх коробки, блокнота и миски (R0-11).
            // R0-02 (A13): ширина видимой доски на уровне руки ≈ 997 единиц. Семь карт
            // с поворотом крайних занимают 6·шаг + 180, поэтому размах 720 оставляет
            // поля ~48 единиц с каждой стороны: крайние карты целиком в кадре.
            handV = 1.70f, handScale = 1.42f, handSpan = 720f,
            socketU = 0.075f,
            socketsAi = floatArrayOf(0.08f, 0.20f, 0.32f),
            socketsYou = floatArrayOf(0.70f, 0.58f, 0.46f),
            choiceV = 1.70f, choiceD = 0.11f, choiceCaptionV = 1.40f,
            menu = 0.27f to -0.34f, rules = 0.365f to -0.34f, serviceD = 0.07f,
            figAi = 0.06f to -0.156f, figYou = 0.144f to 1.25f,
            // Лоток — предмет мира на свободном дереве между ковриком и рукой, между
            // девочкой и колодой. Стопки разложены по его дну так же, как в альбоме.
            discardAi = 0.4975f to 1.18f, discardYou = 0.6025f to 1.18f, discardTokenAi = 0.75f to 1.12f, discardTokenYou = 0.75f to 1.25f,
            trayFloor = 0.55f to 1.18f,
            show = 0.36f to 1.3f, showScale = 1.5f,
        )
    }
}
