package com.first.game.ui.table.rig

import com.first.game.ui.table.rig.Ch.FOOT_LX
import com.first.game.ui.table.rig.Ch.FOOT_LY
import com.first.game.ui.table.rig.Ch.FOOT_RX
import com.first.game.ui.table.rig.Ch.FOOT_RY
import com.first.game.ui.table.rig.Ch.FORE_L
import com.first.game.ui.table.rig.Ch.FORE_R
import com.first.game.ui.table.rig.Ch.HEAD
import com.first.game.ui.table.rig.Ch.MAGIC_SCALE
import com.first.game.ui.table.rig.Ch.MAGIC_Y
import com.first.game.ui.table.rig.Ch.PELVIS_X
import com.first.game.ui.table.rig.Ch.PELVIS_Y
import com.first.game.ui.table.rig.Ch.PROP_ROT
import com.first.game.ui.table.rig.Ch.PROP_Y
import com.first.game.ui.table.rig.Ch.TORSO
import com.first.game.ui.table.rig.Ch.UPPER_L
import com.first.game.ui.table.rig.Ch.UPPER_R

/**
 * Репертуар фигурок: покой, «свои дела», радость, злость, грусть.
 *
 * Знаки: угол положительный — против часовой. Левая рука (слева на экране) поднимается
 * отрицательным углом, правая — положительным; наклон к столу (он справа) — отрицательный.
 * Сдвиги — пиксели листа частей (рост фигурки ~900), то есть 10 единиц — это ~2.5 px экрана.
 */
class Performances(
    val idle: RigClip,
    val sad: RigClip,
    val fidgets: List<RigClip>,
    val joy: List<RigClip>,
    val anger: List<RigClip>,
    val lose: RigClip,
) {
    companion object {
        /**
         * Маг — неторопливый и театральный. Дышит глубоко, огонёк в ладони
         * покачивается; иногда рассматривает огонь или постукивает посохом.
         */
        val WIZARD = Performances(
            idle = clip("idle", 5.2f, loop = true) {
                key(0f, PELVIS_Y to 0f, TORSO to 0f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, UPPER_R to 0f, MAGIC_Y to 0f, PROP_ROT to 0f)
                key(2.6f, PELVIS_Y to -5f, TORSO to 1.2f, HEAD to -2.5f, UPPER_L to -2f, FORE_L to 3f, UPPER_R to 1f, MAGIC_Y to 14f, PROP_ROT to 1f)
                key(5.2f, PELVIS_Y to 0f, TORSO to 0f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, UPPER_R to 0f, MAGIC_Y to 0f, PROP_ROT to 0f)
            },
            sad = clip("sad", 6f, loop = true) {
                key(0f, PELVIS_Y to -14f, TORSO to 5f, HEAD to 16f, UPPER_L to 18f, FORE_L to 20f, UPPER_R to -6f, MAGIC_Y to -20f, MAGIC_SCALE to -0.4f)
                key(3f, PELVIS_Y to -18f, TORSO to 6f, HEAD to 18f, UPPER_L to 20f, FORE_L to 22f, UPPER_R to -7f, MAGIC_Y to -22f, MAGIC_SCALE to -0.45f)
                key(6f, PELVIS_Y to -14f, TORSO to 5f, HEAD to 16f, UPPER_L to 18f, FORE_L to 20f, UPPER_R to -6f, MAGIC_Y to -20f, MAGIC_SCALE to -0.4f)
                face(0f, Face.CLOSED)
            },
            fidgets = listOf(
                // Рассматривает огонёк: подносит ладонь, наклоняет голову.
                clip("gaze", 5f) {
                    mixIn = 0.8f; mixOut = 0.9f
                    key(0f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, MAGIC_Y to 0f, TORSO to 0f)
                    key(1.4f, HEAD to 9f, UPPER_L to -14f, FORE_L to -12f, MAGIC_Y to 22f, TORSO to 2f)
                    key(3.4f, HEAD to 11f, UPPER_L to -16f, FORE_L to -10f, MAGIC_Y to 30f, TORSO to 2.5f)
                    key(5f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, MAGIC_Y to 0f, TORSO to 0f)
                },
                // Постукивает посохом о подставку.
                clip("tap", 4f) {
                    mixIn = 0.6f; mixOut = 0.8f
                    key(0f, PROP_Y to 0f, UPPER_R to 0f, HEAD to 0f)
                    key(0.8f, PROP_Y to 26f, UPPER_R to 5f, HEAD to -4f)
                    key(1.1f, PROP_Y to 0f, UPPER_R to 0f)
                    key(1.9f, PROP_Y to 26f, UPPER_R to 5f)
                    key(2.2f, PROP_Y to 0f, UPPER_R to 0f, HEAD to -4f)
                    key(4f, HEAD to 0f)
                    event(1.1f, "thud")
                },
            ),
            joy = listOf(
                // Вскидывает посох над головой, огонёк разгорается.
                clip("raise", 4.2f) {
                    key(0f, PELVIS_Y to 0f, UPPER_R to 0f, FORE_R to 0f, PROP_ROT to 0f, HEAD to 0f, MAGIC_SCALE to 0f, TORSO to 0f)
                    key(0.7f, PELVIS_Y to -18f, UPPER_R to -8f, HEAD to 4f, TORSO to -2f)
                    key(1.5f, PELVIS_Y to 6f, UPPER_R to 115f, FORE_R to -30f, PROP_ROT to 18f, HEAD to -10f, MAGIC_SCALE to 0.35f, TORSO to 3f)
                    key(2.9f, PELVIS_Y to 4f, UPPER_R to 110f, FORE_R to -26f, PROP_ROT to 14f, HEAD to -8f, MAGIC_SCALE to 0.3f, TORSO to 2f)
                    key(4.2f, PELVIS_Y to 0f, UPPER_R to 0f, FORE_R to 0f, PROP_ROT to 0f, HEAD to 0f, MAGIC_SCALE to 0f, TORSO to 0f)
                    face(0.5f, Face.HAPPY)
                    event(1.5f, "burst")
                },
                // Подбрасывает огонёк и ловит.
                clip("toss", 4.4f) {
                    key(0f, MAGIC_Y to 0f, UPPER_L to 0f, FORE_L to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(0.8f, MAGIC_Y to -8f, UPPER_L to 8f, FORE_L to 10f, PELVIS_Y to -10f, HEAD to 3f)
                    key(1.2f, MAGIC_Y to 60f, UPPER_L to -24f, FORE_L to -20f, PELVIS_Y to 2f, HEAD to -14f)
                    key(2.0f, MAGIC_Y to 230f, HEAD to -20f)
                    key(2.8f, MAGIC_Y to 40f, UPPER_L to -10f, FORE_L to -6f, HEAD to -8f)
                    key(3.1f, MAGIC_Y to -6f, UPPER_L to 6f, FORE_L to 6f, PELVIS_Y to -6f)
                    key(4.4f, MAGIC_Y to 0f, UPPER_L to 0f, FORE_L to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.4f, Face.HAPPY)
                    event(1.2f, "burst")
                },
                // Приседает и подпрыгивает, разводя руки.
                clip("hop", 3.8f) {
                    key(0f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, UPPER_L to 0f, UPPER_R to 0f, FORE_L to 0f, HEAD to 0f)
                    key(0.8f, PELVIS_Y to -26f, UPPER_L to 10f, UPPER_R to -10f, HEAD to 4f)
                    key(1.3f, PELVIS_Y to 60f, FOOT_LY to 64f, FOOT_RY to 64f, UPPER_L to -40f, UPPER_R to 60f, FORE_L to -10f, HEAD to -8f)
                    key(1.75f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f)
                    key(2.05f, PELVIS_Y to -20f, UPPER_L to -24f, UPPER_R to 40f)
                    key(3.8f, PELVIS_Y to 0f, UPPER_L to 0f, UPPER_R to 0f, FORE_L to 0f, HEAD to 0f)
                    face(0.6f, Face.HAPPY)
                    event(1.75f, "thud")
                    event(1.3f, "burst")
                },
            ),
            anger = listOf(
                // Замахивается посохом и бьёт им о подставку.
                clip("slam", 4.2f) {
                    key(0f, UPPER_R to 0f, FORE_R to 0f, PROP_Y to 0f, PROP_ROT to 0f, TORSO to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(1.0f, UPPER_R to 70f, FORE_R to -10f, PROP_Y to 30f, PROP_ROT to 12f, TORSO to 4f, HEAD to 6f, PELVIS_Y to 4f)
                    key(1.4f, UPPER_R to 0f, FORE_R to 0f, PROP_Y to -4f, PROP_ROT to -6f, TORSO to -7f, HEAD to -8f, PELVIS_Y to -16f)
                    key(2.8f, UPPER_R to 2f, PROP_Y to 0f, PROP_ROT to -3f, TORSO to -5f, HEAD to -6f, PELVIS_Y to -10f)
                    key(4.2f, UPPER_R to 0f, FORE_R to 0f, PROP_ROT to 0f, TORSO to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.4f, "thud")
                    event(1.4f, "burst")
                },
                // Огонь в ладони вспыхивает, маг подаётся к столу и грозит.
                clip("flare", 4.4f) {
                    key(0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, UPPER_L to 0f, FORE_L to 0f, TORSO to 0f, HEAD to 0f)
                    key(0.9f, MAGIC_SCALE to 0.6f, MAGIC_Y to 10f, UPPER_L to -30f, FORE_L to -16f, TORSO to -6f, HEAD to -6f)
                    key(1.3f, UPPER_L to -24f, HEAD to -3f)
                    key(1.7f, UPPER_L to -32f, HEAD to -7f)
                    key(2.1f, UPPER_L to -24f, HEAD to -3f)
                    key(2.5f, UPPER_L to -30f, HEAD to -6f, MAGIC_SCALE to 0.5f)
                    key(4.4f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, UPPER_L to 0f, FORE_L to 0f, TORSO to 0f, HEAD to 0f)
                    face(0.3f, Face.ANGRY)
                    event(0.9f, "burst")
                },
            ),
            lose = clip("lose", 2.5f) {
                mixOut = 0.01f
                key(0f, PELVIS_Y to 0f, TORSO to 0f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, UPPER_R to 0f)
                key(2.5f, PELVIS_Y to -14f, TORSO to 5f, HEAD to 16f, UPPER_L to 18f, FORE_L to 20f, UPPER_R to -6f)
                face(0.2f, Face.CLOSED)
            },
        )

        /**
         * Девушка — живёт в музыке из наушников: мягко качает головой и плечами,
         * хвост волос запаздывает; иногда закрывает глаза и пританцовывает.
         */
        val GIRL = Performances(
            idle = clip("idle", 3.6f, loop = true) {
                key(0f, HEAD to 3f, TORSO to 0.5f, PELVIS_Y to 0f, PROP_ROT to -3f, UPPER_L to 0f, UPPER_R to 0f, MAGIC_Y to 0f)
                key(0.9f, HEAD to -2f, PELVIS_Y to -4f, PROP_ROT to 2f, UPPER_L to -2f, UPPER_R to 2f, MAGIC_Y to 8f)
                key(1.8f, HEAD to 3f, TORSO to -0.5f, PELVIS_Y to 0f, PROP_ROT to -3f, UPPER_L to 0f, UPPER_R to 0f, MAGIC_Y to 14f)
                key(2.7f, HEAD to -2f, PELVIS_Y to -4f, PROP_ROT to 2f, UPPER_L to -2f, UPPER_R to 2f, MAGIC_Y to 8f)
                key(3.6f, HEAD to 3f, TORSO to 0.5f, PELVIS_Y to 0f, PROP_ROT to -3f, UPPER_L to 0f, UPPER_R to 0f, MAGIC_Y to 0f)
            },
            sad = clip("sad", 6f, loop = true) {
                key(0f, PELVIS_Y to -12f, TORSO to 4f, HEAD to 14f, UPPER_L to 30f, FORE_L to 30f, UPPER_R to -30f, FORE_R to -30f, MAGIC_SCALE to -0.5f, PROP_ROT to 6f)
                key(3f, PELVIS_Y to -15f, TORSO to 5f, HEAD to 16f, UPPER_L to 32f, FORE_L to 32f, UPPER_R to -32f, FORE_R to -32f, MAGIC_SCALE to -0.55f, PROP_ROT to 8f)
                key(6f, PELVIS_Y to -12f, TORSO to 4f, HEAD to 14f, UPPER_L to 30f, FORE_L to 30f, UPPER_R to -30f, FORE_R to -30f, MAGIC_SCALE to -0.5f, PROP_ROT to 6f)
                face(0f, Face.CLOSED)
            },
            fidgets = listOf(
                // Закрывает глаза и покачивается под музыку.
                clip("groove", 5.4f) {
                    mixIn = 0.9f; mixOut = 1f
                    key(0f, PELVIS_X to 0f, TORSO to 0f, HEAD to 0f, PROP_ROT to 0f)
                    key(0.9f, PELVIS_X to -10f, TORSO to 3f, HEAD to 7f, PROP_ROT to -8f)
                    key(1.8f, PELVIS_X to 10f, TORSO to -3f, HEAD to -6f, PROP_ROT to 8f)
                    key(2.7f, PELVIS_X to -10f, TORSO to 3f, HEAD to 7f, PROP_ROT to -8f)
                    key(3.6f, PELVIS_X to 10f, TORSO to -3f, HEAD to -6f, PROP_ROT to 8f)
                    key(5.4f, PELVIS_X to 0f, TORSO to 0f, HEAD to 0f, PROP_ROT to 0f)
                    face(0.5f, Face.CLOSED)
                    face(4.4f, Face.NEUTRAL)
                },
                // Разглядывает магию в ладони, подкручивает её.
                clip("wisp", 4.6f) {
                    mixIn = 0.8f; mixOut = 0.9f
                    key(0f, UPPER_L to 0f, FORE_L to 0f, HEAD to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f)
                    key(1.4f, UPPER_L to 18f, FORE_L to 24f, HEAD to 10f, MAGIC_Y to 16f, MAGIC_SCALE to 0.2f)
                    key(3.2f, UPPER_L to 16f, FORE_L to 20f, HEAD to 12f, MAGIC_Y to 24f, MAGIC_SCALE to 0.25f)
                    key(4.6f, UPPER_L to 0f, FORE_L to 0f, HEAD to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f)
                },
            ),
            joy = listOf(
                // Прыжок с руками вверх, хвост взлетает.
                clip("jump", 3.8f) {
                    key(0f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, UPPER_L to 0f, UPPER_R to 0f, FORE_L to 0f, FORE_R to 0f, PROP_ROT to 0f, HEAD to 0f)
                    key(0.8f, PELVIS_Y to -30f, UPPER_L to 14f, UPPER_R to -14f, PROP_ROT to 6f, HEAD to 5f)
                    key(1.3f, PELVIS_Y to 80f, FOOT_LY to 84f, FOOT_RY to 84f, UPPER_L to -95f, UPPER_R to 100f, FORE_L to -20f, FORE_R to 20f, PROP_ROT to -18f, HEAD to -6f)
                    key(1.8f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, PROP_ROT to 10f)
                    key(2.1f, PELVIS_Y to -22f, UPPER_L to -70f, UPPER_R to 75f)
                    key(3.8f, PELVIS_Y to 0f, UPPER_L to 0f, UPPER_R to 0f, FORE_L to 0f, FORE_R to 0f, PROP_ROT to 0f, HEAD to 0f)
                    face(0.6f, Face.HAPPY)
                    event(1.8f, "thud")
                    event(1.3f, "burst")
                },
                // Танцует: бёдра в стороны, руки по очереди вверх.
                clip("dance", 5f) {
                    key(0f, PELVIS_X to 0f, PELVIS_Y to 0f, UPPER_L to 0f, UPPER_R to 0f, TORSO to 0f, HEAD to 0f, PROP_ROT to 0f)
                    key(0.8f, PELVIS_X to -14f, PELVIS_Y to -10f, UPPER_L to -85f, UPPER_R to 5f, TORSO to 6f, HEAD to 8f, PROP_ROT to -10f)
                    key(1.6f, PELVIS_X to 14f, PELVIS_Y to -4f, UPPER_L to -5f, UPPER_R to 90f, TORSO to -6f, HEAD to -8f, PROP_ROT to 10f)
                    key(2.4f, PELVIS_X to -14f, PELVIS_Y to -10f, UPPER_L to -85f, UPPER_R to 5f, TORSO to 6f, HEAD to 8f, PROP_ROT to -10f)
                    key(3.2f, PELVIS_X to 14f, PELVIS_Y to -4f, UPPER_L to -5f, UPPER_R to 90f, TORSO to -6f, HEAD to -8f, PROP_ROT to 10f)
                    key(5f, PELVIS_X to 0f, PELVIS_Y to 0f, UPPER_L to 0f, UPPER_R to 0f, TORSO to 0f, HEAD to 0f, PROP_ROT to 0f)
                    face(0.4f, Face.HAPPY)
                },
                // Магия вспыхивает в ладони, девушка подкидывает её.
                clip("sparkle", 4f) {
                    key(0f, UPPER_L to 0f, FORE_L to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(0.9f, UPPER_L to 10f, FORE_L to 14f, MAGIC_Y to -4f, PELVIS_Y to -10f, HEAD to 6f)
                    key(1.4f, UPPER_L to -40f, FORE_L to -10f, MAGIC_Y to 120f, MAGIC_SCALE to 0.5f, PELVIS_Y to 4f, HEAD to -12f)
                    key(2.6f, MAGIC_Y to 30f, MAGIC_SCALE to 0.3f, UPPER_L to -20f, HEAD to -6f)
                    key(4f, UPPER_L to 0f, FORE_L to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.5f, Face.HAPPY)
                    event(1.4f, "burst")
                },
            ),
            anger = listOf(
                // Топает и кричит, кулаки вниз.
                clip("stomp", 4f) {
                    key(0f, FOOT_RY to 0f, FOOT_RX to 0f, PELVIS_Y to 0f, TORSO to 0f, UPPER_L to 0f, UPPER_R to 0f, HEAD to 0f)
                    key(0.8f, FOOT_RY to 46f, FOOT_RX to -6f, PELVIS_Y to 6f, TORSO to -4f, UPPER_L to 30f, UPPER_R to -30f, HEAD to -6f)
                    key(1.1f, FOOT_RY to 0f, FOOT_RX to 0f, PELVIS_Y to -16f, TORSO to -8f, HEAD to -10f)
                    key(2.6f, PELVIS_Y to -8f, TORSO to -6f, UPPER_L to 26f, UPPER_R to -26f, HEAD to -8f)
                    key(4f, PELVIS_Y to 0f, TORSO to 0f, UPPER_L to 0f, UPPER_R to 0f, HEAD to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.1f, "thud")
                },
                // Указывает на соперника, подавшись вперёд.
                clip("point", 4.4f) {
                    key(0f, UPPER_R to 0f, FORE_R to 0f, TORSO to 0f, HEAD to 0f, PELVIS_X to 0f)
                    key(1.0f, UPPER_R to 58f, FORE_R to 4f, TORSO to -7f, HEAD to -6f, PELVIS_X to 8f)
                    key(1.3f, UPPER_R to 62f, HEAD to -8f)
                    key(1.6f, UPPER_R to 56f, HEAD to -5f)
                    key(1.9f, UPPER_R to 62f, HEAD to -8f)
                    key(3.0f, UPPER_R to 58f, TORSO to -6f)
                    key(4.4f, UPPER_R to 0f, FORE_R to 0f, TORSO to 0f, HEAD to 0f, PELVIS_X to 0f)
                    face(0.3f, Face.ANGRY)
                },
                // Заряжает магию и выбрасывает её в сторону стола.
                clip("charge", 4.2f) {
                    key(0f, UPPER_L to 0f, FORE_L to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, TORSO to 0f, PELVIS_Y to 0f)
                    key(1.2f, UPPER_L to 20f, FORE_L to 20f, MAGIC_SCALE to 0.7f, MAGIC_Y to 6f, TORSO to 4f, PELVIS_Y to -14f)
                    key(1.6f, UPPER_L to -30f, FORE_L to -20f, MAGIC_SCALE to 0.9f, MAGIC_Y to 30f, TORSO to -6f, PELVIS_Y to 2f)
                    key(3f, UPPER_L to -20f, MAGIC_SCALE to 0.3f, TORSO to -4f)
                    key(4.2f, UPPER_L to 0f, FORE_L to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, TORSO to 0f, PELVIS_Y to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.6f, "burst")
                },
            ),
            lose = clip("lose", 2.5f) {
                mixOut = 0.01f
                key(0f, PELVIS_Y to 0f, TORSO to 0f, HEAD to 0f, UPPER_L to 0f, FORE_L to 0f, UPPER_R to 0f, FORE_R to 0f)
                key(2.5f, PELVIS_Y to -12f, TORSO to 4f, HEAD to 14f, UPPER_L to 30f, FORE_L to 30f, UPPER_R to -30f, FORE_R to -30f)
                face(0.2f, Face.CLOSED)
            },
        )
    }
}
