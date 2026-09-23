package com.first.game.ui.table.rig

import com.first.game.ui.table.rig.Ch.ARM_M
import com.first.game.ui.table.rig.Ch.ARM_O
import com.first.game.ui.table.rig.Ch.BREATH
import com.first.game.ui.table.rig.Ch.ELBOW_M
import com.first.game.ui.table.rig.Ch.ELBOW_O
import com.first.game.ui.table.rig.Ch.FOOT_LX
import com.first.game.ui.table.rig.Ch.FOOT_LY
import com.first.game.ui.table.rig.Ch.FOOT_RX
import com.first.game.ui.table.rig.Ch.FOOT_RY
import com.first.game.ui.table.rig.Ch.HEAD
import com.first.game.ui.table.rig.Ch.MAGIC_SCALE
import com.first.game.ui.table.rig.Ch.MAGIC_Y
import com.first.game.ui.table.rig.Ch.PELVIS_X
import com.first.game.ui.table.rig.Ch.PELVIS_Y
import com.first.game.ui.table.rig.Ch.PROP_ROT
import com.first.game.ui.table.rig.Ch.PROP_Y
import com.first.game.ui.table.rig.Ch.SPINE

/**
 * Репертуар фигурок: покой, «свои дела», радость, злость, поражение.
 *
 * Поза покоя — как нарисована: руки опущены вдоль тела, магия над ладонью.
 * Знаки каналов — в [Ch]. Движения медленные (клипы 4–6 с), с подготовкой
 * (присед перед прыжком, замах перед ударом) и доводкой после — чтобы переход
 * из покоя в действие и обратно не читался как щелчок.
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
        /** Маг — неторопливый и театральный: посох в одной руке, огонёк над другой. */
        val WIZARD = Performances(
            idle = clip("idle", 6f, loop = true) {
                key(0f, BREATH to 0f, HEAD to 0f, SPINE to 0f, MAGIC_Y to 0f, ARM_M to 0f, ELBOW_M to 0f, PELVIS_Y to 0f)
                key(3f, BREATH to 0.012f, HEAD to -1.5f, SPINE to 0.6f, MAGIC_Y to 14f, ARM_M to 2f, ELBOW_M to -3f, PELVIS_Y to -3f)
                key(6f, BREATH to 0f, HEAD to 0f, SPINE to 0f, MAGIC_Y to 0f, ARM_M to 0f, ELBOW_M to 0f, PELVIS_Y to 0f)
            },
            sad = clip("sad", 7f, loop = true) {
                key(0f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 7f, ARM_M to -6f, ELBOW_M to 10f, ARM_O to -4f, MAGIC_SCALE to -0.5f, MAGIC_Y to -20f, BREATH to 0f)
                key(3.5f, PELVIS_Y to -13f, SPINE to 3.5f, HEAD to 8f, ARM_M to -7f, ELBOW_M to 12f, ARM_O to -5f, MAGIC_SCALE to -0.55f, MAGIC_Y to -24f, BREATH to 0.01f)
                key(7f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 7f, ARM_M to -6f, ELBOW_M to 10f, ARM_O to -4f, MAGIC_SCALE to -0.5f, MAGIC_Y to -20f, BREATH to 0f)
                face(0f, Face.CLOSED)
            },
            fidgets = listOf(
                // Приподнимает огонёк и любуется им.
                clip("gaze", 6f) {
                    mixIn = 1f; mixOut = 1.1f
                    key(0f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, SPINE to 0f, MAGIC_Y to 0f)
                    key(1.6f, ELBOW_M to -38f, ARM_M to 33f, HEAD to -7f, SPINE to -1.5f, MAGIC_Y to 20f)
                    key(4.2f, ELBOW_M to -42f, ARM_M to 36f, HEAD to -9f, SPINE to -2f, MAGIC_Y to 30f)
                    key(6f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, SPINE to 0f, MAGIC_Y to 0f)
                },
                // Постукивает посохом о подставку.
                clip("tap", 4.4f) {
                    mixIn = 0.7f; mixOut = 0.9f
                    key(0f, PROP_Y to 0f, ARM_O to 0f, HEAD to 0f)
                    key(0.9f, PROP_Y to 22f, ARM_O to 4f, HEAD to 3f)
                    key(1.2f, PROP_Y to 0f, ARM_O to 0f)
                    key(2.1f, PROP_Y to 22f, ARM_O to 4f)
                    key(2.4f, PROP_Y to 0f, ARM_O to 0f, HEAD to 3f)
                    key(4.4f, HEAD to 0f)
                    event(1.2f, "thud")
                    event(2.4f, "thud")
                },
            ),
            joy = listOf(
                // Присед, потом посох высоко над головой, кристалл вспыхивает.
                clip("raise", 5f) {
                    key(0f, PELVIS_Y to 0f, ARM_O to 0f, ELBOW_O to 0f, PROP_ROT to 0f, HEAD to 0f, SPINE to 0f, MAGIC_SCALE to 0f, ARM_M to 0f)
                    key(0.9f, PELVIS_Y to -16f, ARM_O to -4f, HEAD to 3f, SPINE to 1f)
                    key(1.7f, PELVIS_Y to 4f, ARM_O to 150f, ELBOW_O to -15f, PROP_ROT to -8f, HEAD to -5f, SPINE to -2f, MAGIC_SCALE to 0.35f, ARM_M to 20f)
                    key(3.4f, PELVIS_Y to 2f, ARM_O to 145f, ELBOW_O to -12f, PROP_ROT to -5f, HEAD to -4f, SPINE to -1.5f, MAGIC_SCALE to 0.3f, ARM_M to 16f)
                    key(5f, PELVIS_Y to 0f, ARM_O to 0f, ELBOW_O to 0f, PROP_ROT to 0f, HEAD to 0f, SPINE to 0f, MAGIC_SCALE to 0f, ARM_M to 0f)
                    face(0.7f, Face.HAPPY)
                    event(1.7f, "burst")
                },
                // Подбрасывает огонёк и ловит.
                clip("toss", 5f) {
                    key(0f, MAGIC_Y to 0f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(1.0f, MAGIC_Y to -6f, ELBOW_M to 14f, ARM_M to -4f, PELVIS_Y to -10f, HEAD to 2f)
                    key(1.4f, MAGIC_Y to 70f, ELBOW_M to -40f, ARM_M to 25f, PELVIS_Y to 3f, HEAD to -4f)
                    key(2.3f, MAGIC_Y to 300f, HEAD to -6f)
                    key(3.2f, MAGIC_Y to 50f, ELBOW_M to -25f, ARM_M to 18f)
                    key(3.5f, MAGIC_Y to -6f, ELBOW_M to 6f, ARM_M to 0f, PELVIS_Y to -6f)
                    key(5f, MAGIC_Y to 0f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.5f, Face.HAPPY)
                    event(1.4f, "burst")
                },
                // Подпрыгивает, разведя руки.
                clip("hop", 4.4f) {
                    key(0f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, ARM_M to 0f, ARM_O to 0f, HEAD to 0f)
                    key(0.9f, PELVIS_Y to -26f, ARM_M to -4f, ARM_O to -4f, HEAD to 2f)
                    key(1.45f, PELVIS_Y to 60f, FOOT_LY to 62f, FOOT_RY to 62f, ARM_M to 70f, ARM_O to 55f, HEAD to -3f)
                    key(1.95f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, ARM_M to 40f, ARM_O to 30f)
                    key(2.25f, PELVIS_Y to -18f)
                    key(4.4f, PELVIS_Y to 0f, ARM_M to 0f, ARM_O to 0f, HEAD to 0f)
                    face(0.7f, Face.HAPPY)
                    event(1.95f, "thud")
                    event(1.45f, "burst")
                },
            ),
            anger = listOf(
                // Замах посохом и удар о подставку, наклон к столу.
                clip("slam", 4.8f) {
                    key(0f, ARM_O to 0f, PROP_Y to 0f, PROP_ROT to 0f, SPINE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(1.2f, ARM_O to 50f, PROP_Y to 40f, PROP_ROT to 10f, SPINE to 2.5f, HEAD to 2f, PELVIS_Y to 4f)
                    key(1.55f, ARM_O to 4f, PROP_Y to -2f, PROP_ROT to -4f, SPINE to -5f, HEAD to -5f, PELVIS_Y to -16f)
                    key(3.2f, ARM_O to 6f, PROP_Y to 0f, PROP_ROT to -3f, SPINE to -4f, HEAD to -4f, PELVIS_Y to -10f)
                    key(4.8f, ARM_O to 0f, PROP_ROT to 0f, SPINE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.4f, Face.ANGRY)
                    event(1.55f, "thud")
                    event(1.55f, "burst")
                },
                // Огонь вспыхивает над поднятой ладонью, маг грозит в сторону стола.
                clip("flare", 5f) {
                    key(0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, ARM_M to 0f, ELBOW_M to 0f, SPINE to 0f, HEAD to 0f)
                    key(1.1f, MAGIC_SCALE to 0.7f, MAGIC_Y to 16f, ARM_M to 55f, ELBOW_M to -20f, SPINE to -4f, HEAD to -4f)
                    key(1.5f, ARM_M to 48f, HEAD to -2f)
                    key(1.9f, ARM_M to 56f, HEAD to -5f)
                    key(2.3f, ARM_M to 48f, HEAD to -2f)
                    key(2.8f, ARM_M to 54f, HEAD to -4f, MAGIC_SCALE to 0.55f)
                    key(5f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, ARM_M to 0f, ELBOW_M to 0f, SPINE to 0f, HEAD to 0f)
                    face(0.4f, Face.ANGRY)
                    event(1.1f, "burst")
                },
                // Топает ногой.
                clip("stomp", 4.2f) {
                    key(0f, FOOT_RY to 0f, FOOT_RX to 0f, PELVIS_Y to 0f, SPINE to 0f, ARM_M to 0f, HEAD to 0f)
                    key(0.9f, FOOT_RY to 50f, FOOT_RX to 10f, PELVIS_Y to 6f, SPINE to 2f, ARM_M to 12f, HEAD to 2f)
                    key(1.2f, FOOT_RY to 0f, FOOT_RX to 0f, PELVIS_Y to -14f, SPINE to -4f, HEAD to -4f)
                    key(2.8f, PELVIS_Y to -8f, SPINE to -3f, ARM_M to 6f)
                    key(4.2f, PELVIS_Y to 0f, SPINE to 0f, ARM_M to 0f, HEAD to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.2f, "thud")
                },
            ),
            lose = clip("lose", 2.6f) {
                mixOut = 0.01f
                key(0f, PELVIS_Y to 0f, SPINE to 0f, HEAD to 0f, ARM_M to 0f, ELBOW_M to 0f, ARM_O to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f)
                key(2.6f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 7f, ARM_M to -6f, ELBOW_M to 10f, ARM_O to -4f, MAGIC_SCALE to -0.5f, MAGIC_Y to -20f)
                face(0.2f, Face.CLOSED)
            },
        )

        /** Девушка — живёт в музыке из наушников: мягкий ритм головы и бёдер. */
        val GIRL = Performances(
            idle = clip("idle", 4f, loop = true) {
                key(0f, HEAD to 2.5f, SPINE to 0.6f, PELVIS_X to -2f, PELVIS_Y to 0f, BREATH to 0f, MAGIC_Y to 0f)
                key(1f, HEAD to -1.5f, SPINE to 0f, PELVIS_X to 0f, PELVIS_Y to -3f, BREATH to 0.01f, MAGIC_Y to 8f)
                key(2f, HEAD to 2.5f, SPINE to -0.6f, PELVIS_X to 2f, PELVIS_Y to 0f, BREATH to 0f, MAGIC_Y to 14f)
                key(3f, HEAD to -1.5f, SPINE to 0f, PELVIS_X to 0f, PELVIS_Y to -3f, BREATH to 0.01f, MAGIC_Y to 8f)
                key(4f, HEAD to 2.5f, SPINE to 0.6f, PELVIS_X to -2f, PELVIS_Y to 0f, BREATH to 0f, MAGIC_Y to 0f)
            },
            sad = clip("sad", 7f, loop = true) {
                key(0f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 8f, ARM_M to -6f, ARM_O to -6f, ELBOW_M to 12f, MAGIC_SCALE to -0.6f, MAGIC_Y to -16f)
                key(3.5f, PELVIS_Y to -12f, SPINE to 3.5f, HEAD to 9f, ARM_M to -7f, ARM_O to -7f, ELBOW_M to 14f, MAGIC_SCALE to -0.65f, MAGIC_Y to -18f)
                key(7f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 8f, ARM_M to -6f, ARM_O to -6f, ELBOW_M to 12f, MAGIC_SCALE to -0.6f, MAGIC_Y to -16f)
                face(0f, Face.CLOSED)
            },
            fidgets = listOf(
                // Машет свободной рукой, пританцовывая.
                clip("wave", 5.4f) {
                    mixIn = 0.9f; mixOut = 1f
                    key(0f, ARM_O to 0f, ELBOW_O to 0f, HEAD to 0f, SPINE to 0f, PELVIS_X to 0f)
                    key(1.2f, ARM_O to 100f, ELBOW_O to 20f, HEAD to 5f, SPINE to 2f, PELVIS_X to -4f)
                    key(1.7f, ELBOW_O to -25f, HEAD to 3f)
                    key(2.2f, ELBOW_O to 22f, HEAD to 6f)
                    key(2.7f, ELBOW_O to -25f, HEAD to 3f)
                    key(3.2f, ELBOW_O to 22f, HEAD to 6f)
                    key(3.7f, ARM_O to 96f, ELBOW_O to 0f, PELVIS_X to 0f)
                    key(5.4f, ARM_O to 0f, ELBOW_O to 0f, HEAD to 0f, SPINE to 0f)
                    face(0.8f, Face.HAPPY)
                    face(3.9f, Face.NEUTRAL)
                },
                // Разглядывает магию, подняв ладонь.
                clip("wisp", 5.4f) {
                    mixIn = 0.9f; mixOut = 1f
                    key(0f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f)
                    key(1.5f, ELBOW_M to -35f, ARM_M to 30f, HEAD to -8f, MAGIC_Y to 16f, MAGIC_SCALE to 0.2f)
                    key(3.8f, ELBOW_M to -38f, ARM_M to 33f, HEAD to -9f, MAGIC_Y to 26f, MAGIC_SCALE to 0.25f)
                    key(5.4f, ELBOW_M to 0f, ARM_M to 0f, HEAD to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f)
                },
            ),
            joy = listOf(
                // Прыжок с руками вверх.
                clip("jump", 4.4f) {
                    key(0f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, ARM_M to 0f, ARM_O to 0f, ELBOW_M to 0f, ELBOW_O to 0f, HEAD to 0f)
                    key(0.9f, PELVIS_Y to -32f, ARM_M to -6f, ARM_O to -6f, HEAD to 3f)
                    key(1.45f, PELVIS_Y to 80f, FOOT_LY to 84f, FOOT_RY to 84f, ARM_M to 150f, ARM_O to 150f, ELBOW_M to -10f, ELBOW_O to -10f, HEAD to -3f)
                    key(2.0f, PELVIS_Y to 0f, FOOT_LY to 0f, FOOT_RY to 0f, ARM_M to 120f, ARM_O to 120f)
                    key(2.3f, PELVIS_Y to -22f)
                    key(4.4f, PELVIS_Y to 0f, ARM_M to 0f, ARM_O to 0f, ELBOW_M to 0f, ELBOW_O to 0f, HEAD to 0f)
                    face(0.7f, Face.HAPPY)
                    event(2.0f, "thud")
                    event(1.45f, "burst")
                },
                // Танец: бёдра в стороны, руки по очереди вверх.
                clip("dance", 5.6f) {
                    key(0f, PELVIS_X to 0f, PELVIS_Y to 0f, ARM_M to 0f, ARM_O to 0f, SPINE to 0f, HEAD to 0f)
                    key(0.9f, PELVIS_X to -14f, PELVIS_Y to -10f, ARM_O to 140f, ARM_M to 10f, SPINE to 5f, HEAD to 6f)
                    key(1.8f, PELVIS_X to 14f, PELVIS_Y to -4f, ARM_O to 12f, ARM_M to 140f, SPINE to -5f, HEAD to -6f)
                    key(2.7f, PELVIS_X to -14f, PELVIS_Y to -10f, ARM_O to 140f, ARM_M to 10f, SPINE to 5f, HEAD to 6f)
                    key(3.6f, PELVIS_X to 14f, PELVIS_Y to -4f, ARM_O to 12f, ARM_M to 140f, SPINE to -5f, HEAD to -6f)
                    key(5.6f, PELVIS_X to 0f, PELVIS_Y to 0f, ARM_M to 0f, ARM_O to 0f, SPINE to 0f, HEAD to 0f)
                    face(0.5f, Face.HAPPY)
                },
                // Подбрасывает магию.
                clip("sparkle", 4.6f) {
                    key(0f, ARM_M to 0f, ELBOW_M to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    key(1.0f, ARM_M to -4f, ELBOW_M to 12f, MAGIC_Y to -4f, PELVIS_Y to -10f, HEAD to 3f)
                    key(1.5f, ARM_M to 45f, ELBOW_M to -30f, MAGIC_Y to 180f, MAGIC_SCALE to 0.5f, PELVIS_Y to 4f, HEAD to -6f)
                    key(2.8f, MAGIC_Y to 40f, MAGIC_SCALE to 0.3f, ARM_M to 25f, HEAD to -3f)
                    key(4.6f, ARM_M to 0f, ELBOW_M to 0f, MAGIC_Y to 0f, MAGIC_SCALE to 0f, HEAD to 0f, PELVIS_Y to 0f)
                    face(0.6f, Face.HAPPY)
                    event(1.5f, "burst")
                },
            ),
            anger = listOf(
                // Топает, кулаки к бокам.
                clip("stomp", 4.4f) {
                    key(0f, FOOT_LY to 0f, FOOT_LX to 0f, PELVIS_Y to 0f, SPINE to 0f, ARM_M to 0f, ARM_O to 0f, HEAD to 0f)
                    key(0.9f, FOOT_LY to 48f, FOOT_LX to -8f, PELVIS_Y to 6f, SPINE to -2f, ARM_M to -8f, ARM_O to -8f, HEAD to -2f)
                    key(1.2f, FOOT_LY to 0f, FOOT_LX to 0f, PELVIS_Y to -16f, SPINE to -5f, HEAD to -5f)
                    key(2.9f, PELVIS_Y to -8f, SPINE to -4f, ARM_M to -6f, ARM_O to -6f, HEAD to -4f)
                    key(4.4f, PELVIS_Y to 0f, SPINE to 0f, ARM_M to 0f, ARM_O to 0f, HEAD to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.2f, "thud")
                },
                // Указывает рукой в сторону соперника.
                clip("point", 4.8f) {
                    key(0f, ARM_M to 0f, ELBOW_M to 0f, SPINE to 0f, HEAD to 0f, PELVIS_X to 0f, MAGIC_SCALE to 0f)
                    key(1.2f, ARM_M to 88f, ELBOW_M to 12f, SPINE to -5f, HEAD to -4f, PELVIS_X to 8f, MAGIC_SCALE to -0.6f)
                    key(1.5f, ARM_M to 94f, HEAD to -6f)
                    key(1.8f, ARM_M to 88f, HEAD to -3f)
                    key(2.1f, ARM_M to 94f, HEAD to -6f)
                    key(3.2f, ARM_M to 90f, SPINE to -4f)
                    key(4.8f, ARM_M to 0f, ELBOW_M to 0f, SPINE to 0f, HEAD to 0f, PELVIS_X to 0f, MAGIC_SCALE to 0f)
                    face(0.3f, Face.ANGRY)
                },
                // Заряжает магию и выбрасывает её к столу.
                clip("charge", 4.6f) {
                    key(0f, ARM_M to 0f, ELBOW_M to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, SPINE to 0f, PELVIS_Y to 0f)
                    key(1.3f, ARM_M to 22f, ELBOW_M to -30f, MAGIC_SCALE to 0.8f, MAGIC_Y to 10f, SPINE to 2f, PELVIS_Y to -14f)
                    key(1.7f, ARM_M to 75f, ELBOW_M to 10f, MAGIC_SCALE to 1f, MAGIC_Y to 30f, SPINE to -5f, PELVIS_Y to 2f)
                    key(3.2f, ARM_M to 55f, MAGIC_SCALE to 0.3f, SPINE to -3f)
                    key(4.6f, ARM_M to 0f, ELBOW_M to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f, SPINE to 0f, PELVIS_Y to 0f)
                    face(0.3f, Face.ANGRY)
                    event(1.7f, "burst")
                },
            ),
            lose = clip("lose", 2.6f) {
                mixOut = 0.01f
                key(0f, PELVIS_Y to 0f, SPINE to 0f, HEAD to 0f, ARM_M to 0f, ARM_O to 0f, ELBOW_M to 0f, MAGIC_SCALE to 0f, MAGIC_Y to 0f)
                key(2.6f, PELVIS_Y to -10f, SPINE to 3f, HEAD to 8f, ARM_M to -6f, ARM_O to -6f, ELBOW_M to 12f, MAGIC_SCALE to -0.6f, MAGIC_Y to -16f)
                face(0.2f, Face.CLOSED)
            },
        )
    }
}
