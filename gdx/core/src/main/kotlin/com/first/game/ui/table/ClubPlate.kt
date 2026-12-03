package com.first.game.ui.table

/**
 * Картина стола клуба и всё, что на ней измерено руками: углы коврика, кружка,
 * лампы, место дракончика. Числа — в пикселях самой картины (v вниз).
 *
 * Картин две: альбомная M13 (E8–E9) и портретная (круг 1 судьи), где тот же
 * клуб переложен вертикально — коврик во всю ширину, фигурки над и под ним,
 * колоды справа, внизу свободное дерево под руку. Всё, что лежит на столе,
 * считается от коврика, поэтому раскладка карт одна на обе картины.
 */
class ClubPlate(
    /** Имя фона в [com.first.game.assets.Assets.background]. */
    val texture: String,
    val width: Float,
    val height: Float,
    /** Углы коврика: левый верхний, правый верхний, правый нижний, левый нижний. */
    val matQuad: FloatArray,
    /** Эллипс жидкости в кружке: центр и полуоси. */
    val cupX: Float,
    val cupY: Float,
    val cupRX: Float,
    val cupRY: Float,
    /** Откуда идёт пар — верхний край кружки. */
    val steam: Pair<Float, Float>,
    /** Подвесные лампы (откуда сыплется пыль в свете) и пятна их света на столе. */
    val lamps: List<Pair<Float, Float>>,
    val lampPools: List<Pair<Float, Float>>,
    /** Радиус светового пятна лампы. */
    val poolRadius: Float,
    /** Дракончик: левый край и низ основания, высота спрайта. */
    val dragonX: Float,
    val dragonY: Float,
    val dragonH: Float,
    /** Фигурки сторон, нарисованные на картине: противник и игрок. */
    val figureAi: FigureSpot,
    val figureYou: FigureSpot,
    val portrait: Boolean,
) {
    /**
     * Где на картине стоит фигурка: центр низа подставки, её ширина, верх фигурки
     * и «фокус» — светящийся предмет в руке (кристалл посоха, магия в ладони).
     * Пиксели картины в её полном размере, v вниз.
     */
    class FigureSpot(
        val baseX: Float, val baseY: Float, val baseW: Float, val topY: Float,
        val focusX: Float, val focusY: Float,
    )

    companion object {
        val LANDSCAPE = ClubPlate(
            texture = "bg_table_landscape",
            width = 1536f,
            height = 864f,
            matQuad = floatArrayOf(348f, 233f, 1179f, 219f, 1303f, 599f, 297f, 630f),
            cupX = 1237f, cupY = 718f, cupRX = 52f, cupRY = 34f,
            steam = 1237f to 700f,
            lamps = listOf(875f to 20f, 1140f to 20f),
            lampPools = listOf(760f to 380f, 1040f to 360f),
            poolRadius = 330f,
            dragonX = 1398f, dragonY = 608f, dragonH = 222f,
            // Измерено по картине 1440×810 и пересчитано в 1536×864.
            figureAi = FigureSpot(197f, 309f, 160f, 112f, 253f, 144f),
            figureYou = FigureSpot(149f, 539f, 163f, 336f, 37f, 421f),
            portrait = false,
        )

        /** Портретный клуб 1536×2752 (judge/prompts P1). Углы коврика измерены по тёмной ткани. */
        val PORTRAIT = ClubPlate(
            texture = "bg_club_portrait",
            width = 1536f,
            height = 2752f,
            matQuad = floatArrayOf(116f, 953f, 1432f, 953f, 1523f, 1595f, 18f, 1595f),
            cupX = 1390f, cupY = 1998f, cupRX = 86f, cupRY = 51f,
            steam = 1390f to 1965f,
            lamps = listOf(936f to 200f, 1355f to 200f),
            // Свет ламп ложится на коврик: центр стола — самое светлое место кадра.
            lampPools = listOf(620f to 1230f, 1000f to 1210f),
            poolRadius = 520f,
            dragonX = 1010f, dragonY = 925f, dragonH = 222f,
            // Измерено по картине 1152×2064 и пересчитано в 1536×2752.
            figureAi = FigureSpot(200f, 853f, 273f, 533f, 287f, 580f),
            figureYou = FigureSpot(213f, 1787f, 273f, 1467f, 22f, 1647f),
            portrait = true,
        )
    }
}
