package com.first.game.ui

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.NinePatch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.scenes.scene2d.ui.Label
import com.badlogic.gdx.scenes.scene2d.ui.TextButton
import com.badlogic.gdx.scenes.scene2d.ui.TextField
import com.badlogic.gdx.scenes.scene2d.utils.Drawable
import com.badlogic.gdx.scenes.scene2d.utils.NinePatchDrawable
import com.badlogic.gdx.scenes.scene2d.utils.TextureRegionDrawable
import com.first.game.assets.Assets

/**
 * Стили Scene2D, собранные в коде. Отдельный Skin с JSON не заводим: стилей мало,
 * а лишний формат — лишний источник рассинхрона с ассетами.
 */
class Theme(val assets: Assets) {

    val white: Drawable = TextureRegionDrawable(assets.white)

    // Резные углы и рамки нельзя растягивать целиком — они превращаются в кашу.
    // Растягивается только середина, поля задаются долей от размера спрайта.
    // Панели из COMPACT приходят из упаковщика уже обрезанными до канта с углами:
    // у них кант занимает ровно 45% стороны, и линия разреза должна совпадать,
    // иначе в растяжку попадёт угловая накладка.
    // Панель руки — единственная с заметной текстурой, поэтому она не сжимается,
    // а растягивается мягко: нерастяжимыми остаются только кант с углами, а середина
    // занимает большую часть спрайта и тянется примерно в полтора раза.
    val panel: Drawable = stretchable("panel_wood", 0.06f, 0.17f, assets.panel)
    val panelStone: Drawable = stretchable("panel_stone", COMPACT_SPLIT, COMPACT_SPLIT, assets.panelStone)
    val panelParchment: Drawable = stretchable("panel_parchment", 0.22f, 0.30f, assets.panelStone)
    /**
     * Рамка окна — лист из блокнота на столе (E9): окна правил, настроек, форм
     * лежат бумагой на том же столе, а не висят резной панелью поверх него.
     */
    val modalFrame: Drawable = paper("paper_sheet", 0.12f, 0.16f) ?: stretchable("modal_frame", COMPACT_SPLIT, COMPACT_SPLIT, assets.panel)
    val slot: Drawable = stretchable("slot_card", 0.30f, 0.30f, assets.slot)

    // Заголовки пишутся от руки, текст — тёмными чернилами: всё читается на бумаге.
    val titleLarge = Label.LabelStyle(assets.handLargeFont, Palette.INK)
    val title = Label.LabelStyle(assets.handFont, Palette.INK)
    val body = Label.LabelStyle(assets.bodyInkFont, Color.WHITE)
    val bodyMuted = Label.LabelStyle(assets.bodyInkFont, Palette.INK_SOFT)
    val bodyBold = Label.LabelStyle(assets.handFont, Palette.INK_ACCENT)

    /**
     * Поле ввода: ник, название комнаты, пароль.
     *
     * Своего спрайта у поля нет — берём выпадающий список из атласа, он ровно
     * та же «утопленная» плашка. Курсор и выделение рисуются белым пикселем,
     * подкрашенным палитрой.
     */
    val textField = TextField.TextFieldStyle(
        assets.bodyInkFont,
        Color.WHITE,
        TextureRegionDrawable(assets.white).tint(Palette.INK),
        TextureRegionDrawable(assets.white).tint(Palette.rgba(Palette.INK, 0.25f)),
        paperField(0.5f),
    ).apply {
        focusedBackground = paperField(0.95f)
        messageFontColor = Palette.INK_SOFT
        messageFont = assets.bodyInkFont
    }

    /**
     * Поле ввода на бумаге: светлая плашка с линией-подчёркиванием, как строка
     * в бланке. [line] — насколько заметна линия (в фокусе — ярче).
     */
    private fun paperField(line: Float): Drawable = object : com.badlogic.gdx.scenes.scene2d.utils.BaseDrawable() {
        init {
            leftWidth = FIELD_PAD_X
            rightWidth = FIELD_PAD_X
            topHeight = FIELD_PAD_Y
            bottomHeight = FIELD_PAD_Y
        }

        override fun draw(batch: com.badlogic.gdx.graphics.g2d.Batch, x: Float, y: Float, width: Float, height: Float) {
            val old = Color(batch.color)
            batch.setColor(1f, 0.98f, 0.93f, 0.85f * old.a)
            batch.draw(assets.white, x, y, width, height)
            batch.setColor(Palette.INK.r, Palette.INK.g, Palette.INK.b, line * old.a)
            batch.draw(assets.white, x + 6f, y + 4f, width - 12f, 2f)
            batch.color = old
        }
    }

    /**
     * Плашка поля ввода с внутренними полями.
     *
     * Отступы задаются явно: у резной рамки они берутся из девятипатча и равны
     * толщине канта, а этого мало — текст ложится прямо на завиток угла и
     * читается как съехавший. Заодно выравнивается высота: без равных верхнего
     * и нижнего полей строка проседает вниз.
     */
    private fun fieldBackground(name: String): Drawable =
        stretchable(name, COMPACT_SPLIT, COMPACT_SPLIT, assets.panelStone).apply {
            leftWidth = FIELD_PAD_X
            rightWidth = FIELD_PAD_X
            topHeight = FIELD_PAD_Y
            bottomHeight = FIELD_PAD_Y
        }

    /**
     * Кнопка — бумажная бирка со шнурком (E9), подпись от руки. Нажатая темнеет,
     * как бумага под пальцем. Без атласа стола — прежняя латунная кнопка.
     */
    val button = paperButton() ?: TextButton.TextButtonStyle(
        stretchable("btn_primary_up", 0.12f, 0.32f, assets.buttonUp),
        stretchable("btn_primary_down", 0.12f, 0.32f, assets.buttonDown),
        null,
        assets.titleFont,
    ).apply {
        disabled = stretchable("btn_primary_disabled", 0.12f, 0.32f, assets.buttonUp)
        fontColor = Color.WHITE
        downFontColor = Palette.GOLD_LIGHT
        disabledFontColor = Palette.TEXT_MUTED
    }

    /** Кнопка для узких мест: та же бирка. */
    val buttonCompact = paperButton() ?: TextButton.TextButtonStyle(
        stretchable("btn_primary_up", 0.12f, 0.32f, assets.buttonUp, COMPACT_BUTTON_SCALE),
        stretchable("btn_primary_down", 0.12f, 0.32f, assets.buttonDown, COMPACT_BUTTON_SCALE),
        null,
        assets.titleFont,
    ).apply {
        fontColor = Color.WHITE
        downFontColor = Palette.GOLD_LIGHT
    }

    /**
     * Кнопка на бумаге — строка почерком, подчёркнутая карандашом. Бирка со
     * шнурком при растяжке наезжала шнурком на подпись и читалась как ценник.
     */
    private fun paperButton(): TextButton.TextButtonStyle? {
        if (!assets.table.available) return null
        val up = pencilLine(0.35f, Palette.INK)
        val down = pencilLine(0.8f, Palette.INK_ACCENT)
        return TextButton.TextButtonStyle(up, down, null, assets.handFont).apply {
            over = pencilLine(0.7f, Palette.INK_ACCENT)
            disabled = pencilLine(0.15f, Palette.INK_SOFT)
            fontColor = Palette.INK
            overFontColor = Palette.INK_ACCENT
            downFontColor = Palette.INK_ACCENT
            disabledFontColor = Palette.INK_SOFT
        }
    }

    /** Карандашная черта под подписью, слегка неровная — от руки. */
    private fun pencilLine(alpha: Float, ink: Color): Drawable = object : com.badlogic.gdx.scenes.scene2d.utils.BaseDrawable() {
        override fun draw(batch: com.badlogic.gdx.graphics.g2d.Batch, x: Float, y: Float, width: Float, height: Float) {
            val old = Color(batch.color)
            batch.setColor(ink.r, ink.g, ink.b, alpha * old.a)
            val inset = width * 0.12f
            batch.draw(assets.white, x + inset, y + height * 0.14f, width - inset * 2f, 2.2f)
            batch.draw(assets.white, x + inset * 1.4f, y + height * 0.14f - 2f, width * 0.35f, 1.4f)
            batch.color = old
        }
    }

    /**
     * Бумага из атласа стола девятипатчем: края (рваный верх листа, шнурок бирки)
     * не растягиваются, середина тянется. Null — атласа стола нет.
     */
    private fun paper(name: String, horizontal: Float, vertical: Float, tint: Color = Color.WHITE): Drawable? {
        val region = assets.table.region(name) ?: return null
        val left = (region.regionWidth * horizontal).toInt().coerceAtLeast(1)
        val right = (region.regionWidth * 0.08f).toInt().coerceAtLeast(1)
        val top = (region.regionHeight * vertical).toInt().coerceAtLeast(1)
        val patch = NinePatch(region, left, right, top, top)
        patch.setPadding(0f, 0f, 0f, 0f)
        return NinePatchDrawable(patch).tint(tint)
    }

    /**
     * 9-patch из атласа, если спрайт нарисован; иначе — обычная растяжка заглушки.
     * [horizontal] и [vertical] — доли ширины и высоты, которые остаются нерастяжимыми,
     * [scale] ужимает неподвижные углы для кнопок, которые ниже спрайта.
     */
    private fun stretchable(
        name: String,
        horizontal: Float,
        vertical: Float,
        fallback: TextureRegion,
        scale: Float = 1f,
    ): Drawable {
        val region: TextureRegion = assets.uiRegion(name) ?: return TextureRegionDrawable(fallback)
        val left = (region.regionWidth * horizontal).toInt().coerceAtLeast(1)
        val top = (region.regionHeight * vertical).toInt().coerceAtLeast(1)
        val patch = NinePatch(region, left, left, top, top)
        // Неподвижные углы рисуются в пикселях спрайта. У кнопки это 86 единиц по
        // высоте, и в кнопку ниже они попросту не влезают: верх и низ наезжают друг
        // на друга, и нижний кант уходит за границу. Масштаб ужимает сами углы.
        if (scale != 1f) patch.scale(scale, scale)
        // Обнуляем отступы: по умолчанию 9-patch отдаёт их равными нерастяжимым краям,
        // а те заданы в пикселях спрайта — на кнопке высотой 70 единиц мира это
        // 33 единицы сверху, и подпись выдавливает к нижнему ободу.
        patch.setPadding(0f, 0f, 0f, 0f)
        return NinePatchDrawable(patch)
    }

    /**
     * Насколько Label опускает прописные буквы ниже центра своего бокса.
     *
     * Вертикальную центровку Label делает по высоте разметки текста, а она не
     * совпадает с прописными: у шрифта заголовков capHeight 39 при боксе 71.
     * Величина измерена по экрану настроек и задана в долях capHeight, чтобы
     * не зависеть от размера кнопки — от него смещение не меняется.
     * Отступ ячейки сдвигает виджет на половину своей величины, поэтому
     * вызывающий удваивает результат.
     */
    fun capSink(label: Label): Float = label.style.font.capHeight * CAP_SINK

    fun dim(alpha: Float): Drawable = TextureRegionDrawable(assets.white).tint(Palette.rgba(Palette.SHADOW, alpha))

    fun tinted(color: Color): Drawable = TextureRegionDrawable(assets.white).tint(color)

    private companion object {
        /**
         * Линия разреза для панелей, которые упаковщик сжимает до канта с углами
         * (список COMPACT в AtlasPacker). Число задано там же при сборке спрайта.
         */
        const val COMPACT_SPLIT = 0.45f

        /**
         * Во сколько раз ужимаются углы кнопки в узких местах. При 86 неподвижных
         * единицах спрайта и кнопке высотой около 52 углы должны занимать не больше
         * двух третей высоты, иначе на растяжку ничего не остаётся.
         */
        const val COMPACT_BUTTON_SCALE = 0.42f

        /** Доля capHeight, на которую Label опускает прописные ниже центра бокса. */
        const val CAP_SINK = 0.29f

        /** Внутренние поля поля ввода: текст не должен наезжать на кант рамки. */
        const val FIELD_PAD_X = 22f
        const val FIELD_PAD_Y = 10f
    }
}
