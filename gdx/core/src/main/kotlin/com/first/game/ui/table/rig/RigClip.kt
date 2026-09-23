package com.first.game.ui.table.rig

/**
 * Каналы позы скелета. Углы — градусы против часовой, добавляются к позе покоя
 * (как нарисованы части); сдвиги — в пикселях листа частей, ось Y вверх.
 */
enum class Ch {
    PELVIS_X, PELVIS_Y, TORSO, HEAD,
    UPPER_L, FORE_L, UPPER_R, FORE_R,
    FOOT_LX, FOOT_LY, FOOT_RX, FOOT_RY,
    /** Предмет в правой руке мага (посох) или хвост волос девушки. */
    PROP_ROT, PROP_Y,
    /** Магия в левой ладони: подъём над ладонью и рост. */
    MAGIC_Y, MAGIC_SCALE,
}

enum class Face { NEUTRAL, HAPPY, ANGRY, CLOSED }

/**
 * Клип — ключевые позы во времени. Между ключами каждый канал идёт по плавной
 * кривой (smootherstep), поэтому движение без рывков; каналы, которых в клипе
 * нет, остаются за фоновой дорожкой.
 */
class RigClip(
    val name: String,
    val duration: Float,
    val loop: Boolean,
    private val keys: Map<Ch, List<Pair<Float, Float>>>,
    private val faces: List<Pair<Float, Face>>,
    val events: List<Pair<Float, String>>,
    /** Сколько секунд клип вплывает поверх фона и уплывает обратно. */
    val mixIn: Float,
    val mixOut: Float,
) {
    val channels: Set<Ch> = keys.keys

    fun sample(ch: Ch, time: Float): Float {
        val list = keys[ch] ?: return 0f
        val t = if (loop) time % duration else time.coerceIn(0f, duration)
        if (t <= list.first().first) return list.first().second
        if (t >= list.last().first) return list.last().second
        for (i in 1 until list.size) {
            val (t1, v1) = list[i]
            if (t <= t1) {
                val (t0, v0) = list[i - 1]
                val k = ((t - t0) / (t1 - t0)).coerceIn(0f, 1f)
                return v0 + (v1 - v0) * smoother(k)
            }
        }
        return list.last().second
    }

    fun face(time: Float): Face? {
        if (faces.isEmpty()) return null
        val t = if (loop) time % duration else time
        var current: Face? = null
        for ((at, f) in faces) if (t >= at) current = f
        return current
    }

    private fun smoother(k: Float) = k * k * k * (k * (k * 6f - 15f) + 10f)

    class Builder(private val name: String, private val duration: Float, private val loop: Boolean) {
        private val keys = mutableMapOf<Ch, MutableList<Pair<Float, Float>>>()
        private val faces = mutableListOf<Pair<Float, Face>>()
        private val events = mutableListOf<Pair<Float, String>>()
        var mixIn = 0.45f
        var mixOut = 0.6f

        /** Ключевая поза в момент [t]: пары «канал — значение». */
        fun key(t: Float, vararg values: Pair<Ch, Float>) {
            for ((ch, v) in values) keys.getOrPut(ch) { mutableListOf() } += t to v
        }

        fun face(t: Float, face: Face) {
            faces += t to face
        }

        fun event(t: Float, name: String) {
            events += t to name
        }

        fun build() = RigClip(
            name, duration, loop,
            keys.mapValues { (_, v) -> v.sortedBy { it.first } }, faces.sortedBy { it.first }, events, mixIn, mixOut,
        )
    }
}

fun clip(name: String, duration: Float, loop: Boolean = false, body: RigClip.Builder.() -> Unit): RigClip =
    RigClip.Builder(name, duration, loop).apply(body).build()
