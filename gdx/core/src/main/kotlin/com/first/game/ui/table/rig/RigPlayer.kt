package com.first.game.ui.table.rig

import com.badlogic.gdx.math.MathUtils

/**
 * Проигрыватель клипов с двумя дорожками, как в Spine: фоновая (покой, по кругу)
 * и действие поверх неё. Действие вплывает за [RigClip.mixIn] и уплывает за
 * [RigClip.mixOut] — поза в каждый момент плавно смешана, скачков между
 * состояниями нет. Лицо меняется наплывом того же рисунка.
 */
class RigPlayer(private var idle: RigClip) {

    val pose = FloatArray(Ch.entries.size)
    private var idleTime = MathUtils.random(10f)
    var action: RigClip? = null
        private set
    private var actionTime = 0f

    var face = Face.NEUTRAL
        private set
    var faceWeight = 0f
        private set
    private var blinkIn = MathUtils.random(2f, 5f)
    private var blink = 0f

    val busy: Boolean get() = action != null

    fun setIdle(clip: RigClip) {
        idle = clip
    }

    fun play(clip: RigClip) {
        action = clip
        actionTime = 0f
    }

    fun update(delta: Float, onEvent: (String) -> Unit) {
        idleTime += delta
        val act = action
        var w = 0f
        if (act != null) {
            val before = actionTime
            actionTime += delta
            for ((t, name) in act.events) if (t > before && t <= actionTime) onEvent(name)
            if (actionTime >= act.duration) {
                action = null
            } else {
                w = smooth((actionTime / act.mixIn).coerceAtMost(1f)) *
                    smooth(((act.duration - actionTime) / act.mixOut).coerceAtMost(1f))
            }
        }
        for (ch in Ch.entries) {
            val base = idle.sample(ch, idleTime)
            pose[ch.ordinal] = if (act != null && w > 0f && ch in act.channels) base + (act.sample(ch, actionTime) - base) * w else base
        }

        // Лицо: выражение действия, иначе редкое моргание.
        val wanted = action?.face(actionTime) ?: idle.face(idleTime) ?: Face.NEUTRAL
        blinkIn -= delta
        if (blinkIn <= 0f) {
            blink = 0.16f
            blinkIn = MathUtils.random(3f, 7f)
        }
        blink = (blink - delta).coerceAtLeast(0f)
        val target = if (wanted == Face.NEUTRAL && blink > 0f) Face.CLOSED else wanted
        if (target != face) {
            // Сначала гасим прежнее выражение, потом наплываем новым.
            faceWeight -= delta / FACE_OUT
            if (faceWeight <= 0f || face == Face.NEUTRAL) {
                faceWeight = 0f
                face = target
            }
        } else if (face != Face.NEUTRAL) {
            faceWeight = (faceWeight + delta / if (face == Face.CLOSED) BLINK_IN else FACE_IN).coerceAtMost(1f)
        }
    }

    private fun smooth(k: Float) = k * k * (3f - 2f * k)

    private companion object {
        const val FACE_IN = 0.35f
        const val FACE_OUT = 0.25f
        const val BLINK_IN = 0.06f
    }
}
