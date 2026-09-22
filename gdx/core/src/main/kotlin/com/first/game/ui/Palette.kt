package com.first.game.ui

import com.badlogic.gdx.graphics.Color
import com.first.game.domain.Letter

/**
 * Палитра из style bible (docs/gdx/03-art-style-bible.md §3).
 * Цвета школ сохранены из HTML-версии — это узнаваемость игры.
 */
object Palette {

    val SHADOW: Color = Color.valueOf("0C1014")
    val WOOD_DARK: Color = Color.valueOf("2A1C12")
    val WOOD: Color = Color.valueOf("4A3220")
    val WOOD_LIGHT: Color = Color.valueOf("7A5636")
    val BRONZE: Color = Color.valueOf("6B5433")
    val GOLD: Color = Color.valueOf("C9A24A")
    val GOLD_LIGHT: Color = Color.valueOf("F2DFA6")
    val PARCHMENT: Color = Color.valueOf("E8DCC0")
    val STONE: Color = Color.valueOf("3D4450")
    val STONE_DARK: Color = Color.valueOf("232935")

    val TEXT: Color = Color.valueOf("F2EEE4")
    val TEXT_MUTED: Color = Color.valueOf("B9AE96")

    private val SCHOOL = mapOf(
        Letter.F to Color.valueOf("9CC8FF"),
        Letter.I to Color.valueOf("A9FFCF"),
        Letter.R to Color.valueOf("FFD195"),
        Letter.S to Color.valueOf("FF9AA4"),
        Letter.T to Color.valueOf("C6B3FF"),
    )

    /**
     * Чернила на бумаге (E9): записи в блокноте, подписи, текст правил. Светлая
     * палитра выше рассчитана на тёмные панели и на кремовой бумаге не читается.
     */
    val INK: Color = Color.valueOf("2B3354")
    val INK_SOFT: Color = Color.valueOf("4D5063")
    val INK_ACCENT: Color = Color.valueOf("8A3B22")

    /** Насыщенные цвета школ — как буквы, нарисованные на картах. Для бумаги и выбивок. */
    private val SCHOOL_INK = mapOf(
        Letter.F to Color.valueOf("2F6EA8"),
        Letter.I to Color.valueOf("3F7A3A"),
        Letter.R to Color.valueOf("C07A1E"),
        Letter.S to Color.valueOf("A8322C"),
        Letter.T to Color.valueOf("5A3F9E"),
    )

    fun schoolInk(letter: Letter): Color = SCHOOL_INK.getValue(letter)

    fun school(letter: Letter): Color = SCHOOL.getValue(letter)

    /** Затемнённый вариант цвета школы — для теней и подложек. */
    fun schoolDark(letter: Letter): Color = Color(school(letter)).mul(0.45f, 0.45f, 0.45f, 1f)

    fun rgba(color: Color, alpha: Float): Color = Color(color.r, color.g, color.b, alpha)
}
