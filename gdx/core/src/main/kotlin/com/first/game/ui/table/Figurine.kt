package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Фигурка игрока на подставке (E9 р.3): маг — соперник, девушка в наушниках — вы.
 *
 * Как и дракончик, это один нарисованный спрайт, оживлённый деформацией сетки.
 * Подставка и ноги неподвижны: вес деформации нулевой ниже бёдер и плавно растёт
 * к поясу, поэтому движется только сама фигурка. Лицо меняется заплатками того
 * же рисунка — спокойное, радость, злость, закрытые глаза.
 *
 * У каждого свой характер движения:
 * * маг — неторопливый: дышит, кивает, огонёк в ладони парит и искрит;
 * * девушка — в ритме музыки из наушников: качает головой, пружинит, хвост волос
 *   запаздывает за головой, зелёная магия пульсирует в ладони.
 *
 * Реакции: [Mood.JOY] — на собственный эффект, [Mood.ANGER] — на пакость соперника
 * (запрет, ловушка, кража), [Mood.WIN] и [Mood.LOSE] — в конце партии.
 */
class Figurine(
    private val character: Character,
    art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    /** Искры магии: мир x, y, сколько, всплеск ли. */
    private val sparks: (Float, Float, Int, Boolean, Color) -> Unit,
) : Actor() {

    enum class Character { WIZARD, GIRL }

    enum class Mood { JOY, ANGER, WIN, LOSE }

    private val name = if (character == Character.WIZARD) "wizard" else "girl"
    private val body: TextureRegion? = art.region(name)
    private val faceHappy = art.region("${name}_happy")
    private val faceAngry = art.region("${name}_angry")
    private val faceBlink = art.region("${name}_blink")
    private val shadow = art.roundShadow

    private val spec = if (character == Character.WIZARD) WIZARD else GIRL
    private val mesh = SpriteMesh(spec.plateX, spec.plateY, spec.plateH, spec.aspect)
    private val deformer: (Float, Float, Vector2) -> Unit = ::deform
    private val tint = Color()

    private var clock = MathUtils.random(10f)
    private var mood: Mood? = null
    private var moodTime = 0f
    private var nextBlink = MathUtils.random(1f, 3f)
    private var blink = 0f
    private var sparkTimer = 0f
    private var burstDone = false

    // Сглаженные параметры позы.
    private var head = 0f
    private var lean = 0f
    private var stretch = 0f
    private var armL = 0f
    private var armR = 0f
    private var tremble = 0f

    // Прозрачность заплаток лица: плавная смена выражения.
    private var happy = 0f
    private var angry = 0f
    private var closed = 0f

    fun react(kind: Mood) {
        // Злость важнее радости: пакость соперника не перебивается собственной картой.
        if (mood == Mood.ANGER && kind == Mood.JOY && moodTime < MOOD_TIME[Mood.ANGER.ordinal] * 0.7f) return
        mood = kind
        moodTime = 0f
        burstDone = false
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        moodTime += delta
        val m = mood
        if (m != null && moodTime > MOOD_TIME[m.ordinal]) mood = null

        nextBlink -= delta
        if (nextBlink <= 0f) {
            blink = 0.13f
            nextBlink = if (MathUtils.randomBoolean(0.15f)) 0.3f else MathUtils.random(2.2f, 5.5f)
        }
        blink = (blink - delta).coerceAtLeast(0f)

        val t = moodTime
        val k = when (mood) {
            null -> 0f
            Mood.WIN, Mood.LOSE -> bump(t, MOOD_TIME[mood!!.ordinal], hold = true)
            else -> bump(t, MOOD_TIME[mood!!.ordinal])
        }
        val targets = if (character == Character.WIZARD) wizardPose(t, k) else girlPose(t, k)
        val ease = 1f - kotlin.math.exp(-delta * 12f)
        head += (targets[0] - head) * ease
        lean += (targets[1] - lean) * ease
        stretch += (targets[2] - stretch) * ease
        armL += (targets[3] - armL) * ease
        armR += (targets[4] - armR) * ease
        tremble = if (mood == Mood.ANGER) k else 0f

        val faceEase = 1f - kotlin.math.exp(-delta * 18f)
        happy += ((if (mood == Mood.JOY || mood == Mood.WIN) 1f else 0f) - happy) * faceEase
        angry += ((if (mood == Mood.ANGER) 1f else 0f) - angry) * faceEase
        closed += ((if (mood == Mood.LOSE || (blink > 0f && mood == null)) 1f else 0f) - closed) *
            (1f - kotlin.math.exp(-delta * 40f))

        emitSparks(delta, t)
    }

    /**
     * Поза мага: [голова, наклон вперёд, растяжение, левая рука (с огнём), правая].
     * Спокойный маг еле кивает и поднимает огонёк; радуясь — откидывает голову и
     * вскидывает огонь; злясь — подаётся к столу, трясётся и бьёт посохом.
     */
    private fun wizardPose(t: Float, k: Float): FloatArray {
        val idleHead = 0.035f * MathUtils.sin(clock * 0.7f)
        val idleArm = 0.05f * MathUtils.sin(clock * 1.1f + 0.6f)
        return when (mood) {
            Mood.JOY, Mood.WIN -> floatArrayOf(
                idleHead + 0.12f * k, -0.02f * k, 0.05f * k * (0.6f + 0.4f * MathUtils.sin(t * 12f)),
                idleArm - 0.4f * k, 0f,
            )
            Mood.ANGER -> floatArrayOf(
                idleHead - 0.1f * k + 0.05f * k * MathUtils.sin(t * 30f), 0.07f * k, -0.03f * k,
                idleArm - 0.2f * k, 0.05f * k * MathUtils.sin(t * 22f),
            )
            Mood.LOSE -> floatArrayOf(idleHead - 0.18f * k, 0.02f * k, -0.05f * k, idleArm + 0.15f * k, 0f)
            null -> floatArrayOf(idleHead, 0f, 0f, idleArm, 0f)
        }
    }

    /**
     * Поза девушки: качает головой в такт (ровный бит ~2 Гц), пружинит на ногах.
     * Радуясь — вскидывает обе руки и подпрыгивает корпусом; злясь — наклоняется
     * к столу, руки вперёд рывками, голова трясётся.
     */
    private fun girlPose(t: Float, k: Float): FloatArray {
        val beat = MathUtils.sin(clock * MathUtils.PI2 * BEAT_HZ)
        val idleHead = 0.07f * beat
        val bounce = 0.012f * kotlin.math.abs(beat)
        val idleArm = 0.06f * MathUtils.sin(clock * MathUtils.PI2 * BEAT_HZ * 0.5f)
        return when (mood) {
            Mood.JOY, Mood.WIN -> floatArrayOf(
                idleHead * 0.5f + 0.08f * k * MathUtils.sin(t * 14f), 0f,
                bounce + 0.06f * k * kotlin.math.abs(MathUtils.sin(t * 9f)),
                idleArm - 0.55f * k, 0.55f * k,
            )
            Mood.ANGER -> floatArrayOf(
                0.05f * k * MathUtils.sin(t * 34f) - 0.06f * k, 0.09f * k, -0.02f * k,
                idleArm + 0.25f * k + 0.08f * k * MathUtils.sin(t * 26f), -0.2f * k,
            )
            Mood.LOSE -> floatArrayOf(-0.16f * k, 0.03f * k, -0.05f * k, idleArm + 0.2f * k, -0.2f * k)
            null -> floatArrayOf(idleHead, 0f, bounce, idleArm, -idleArm * 0.6f)
        }
    }

    /** Огонёк мага и магия девушки искрят; на всплесках эмоций — выброс искр. */
    private fun emitSparks(delta: Float, t: Float) {
        val space = spaceProvider() ?: return
        val palm = Vector2()
        deform(spec.palmU, spec.palmV, palm)
        mesh.toWorld(space, palm.x, palm.y, palm)
        sparkTimer -= delta
        if (sparkTimer <= 0f) {
            sparkTimer = MathUtils.random(0.12f, 0.3f)
            sparks(palm.x, palm.y, 1, false, spec.magic)
        }
        if (!burstDone && (mood == Mood.JOY || mood == Mood.ANGER || mood == Mood.WIN) && t > 0.15f) {
            burstDone = true
            sparks(palm.x, palm.y, if (mood == Mood.ANGER) 22 else 16, true, spec.magic)
        }
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val region = body ?: return
        val alpha = color.a * parentAlpha

        // Тень подставки на столе — её рисует движок: на картине фигурок нет.
        val c = space.plateToWorld(spec.plateX + mesh.plateW * 0.5f, spec.plateY - spec.plateH * 0.09f)
        val sw = mesh.plateW * 1.02f * space.plateUnit
        tint.set(0f, 0f, 0f, 0.4f * alpha)
        batch.color = tint
        batch.draw(shadow, c.x - sw / 2f + 5f, c.y - sw * 0.2f - 4f, sw, sw * 0.4f)

        tint.set(1f, 1f, 1f, alpha)
        mesh.draw(batch, space, region, tint.toFloatBits(), 0f, 0f, 1f, 1f, 0f, deformer)
        face(batch, space, faceHappy, happy, alpha)
        face(batch, space, faceAngry, angry, alpha)
        face(batch, space, faceBlink, closed, alpha)
        batch.color = Color.WHITE
    }

    private fun face(batch: Batch, space: TableSpace, region: TextureRegion?, weight: Float, alpha: Float) {
        if (region == null || weight < 0.02f) return
        tint.set(1f, 1f, 1f, alpha * weight)
        mesh.draw(batch, space, region, tint.toFloatBits(), spec.faceU, spec.faceV, spec.faceW, spec.faceH, 0f, deformer)
    }

    /** Деформация: ниже бёдер — ноль (подставка и ноги стоят), выше — поза. */
    private fun deform(u: Float, v: Float, out: Vector2) {
        val w = SpriteMesh.smooth(spec.fixedV, spec.bodyV, v)
        if (w <= 0f) {
            out.set(u, v)
            return
        }
        var x = u
        var y = v
        // Дыхание / пружина: корпус вытягивается вверх от бёдер.
        val breath = 0.012f * MathUtils.sin(clock * spec.breathRate)
        y = spec.fixedV + (y - spec.fixedV) * (1f + (breath + stretch) * w)
        // Наклон к столу: чем выше точка, тем сильнее (стол справа от фигурок).
        x += lean * (y - spec.fixedV) * w * 1.6f
        // Дрожь злости.
        if (tremble > 0f) x += 0.006f * tremble * MathUtils.sin(clock * 55f) * w

        // Руки поворачиваются вокруг плеч.
        // Сверху зона руки ограничена: иначе вместе с ней поворачивались бы поля колпака и волосы.
        val armBand = { av: Float -> SpriteMesh.smooth(av - 0.2f, av - 0.08f, v) * (1f - SpriteMesh.smooth(av + 0.06f, av + 0.14f, v)) }
        val wl = SpriteMesh.smooth(spec.armLU + 0.08f, spec.armLU - 0.04f, u) * armBand(spec.armLV) * w
        if (wl > 0f) mesh.rotate(x, y, spec.armLU, spec.armLV, armL * wl, out).also { x = out.x; y = out.y }
        val wr = SpriteMesh.smooth(spec.armRU - 0.08f, spec.armRU + 0.04f, u) * armBand(spec.armRV) * w * spec.rightArm
        if (wr > 0f) mesh.rotate(x, y, spec.armRU, spec.armRV, armR * wr, out).also { x = out.x; y = out.y }

        // Голова вокруг шеи; у девушки хвост волос догоняет голову с опозданием.
        val wh = SpriteMesh.smooth(spec.neckV - 0.04f, spec.neckV + 0.06f, v) * w
        if (wh > 0f) mesh.rotate(x, y, spec.neckU, spec.neckV, head * wh, out).also { x = out.x; y = out.y }
        if (character == Character.GIRL) {
            val wt = SpriteMesh.smooth(0.72f, 0.86f, v) * (1f - SpriteMesh.smooth(0.34f, 0.5f, u))
            x += 0.02f * MathUtils.sin(clock * MathUtils.PI2 * BEAT_HZ - 0.9f) * wt
        } else {
            // Кончик колпака мага покачивается сам по себе.
            val wt = SpriteMesh.smooth(0.8f, 0.9f, v) * (1f - SpriteMesh.smooth(0.2f, 0.35f, u))
            y += 0.008f * MathUtils.sin(clock * 1.9f) * wt
        }
        out.set(x, y)
    }

    /** Горб 0→1→0 за [length]; с [hold] держится до конца (итог партии). */
    private fun bump(t: Float, length: Float, hold: Boolean = false): Float {
        val k = (t / length).coerceIn(0f, 1f)
        if (hold) return Interpolation.sine.apply((k / 0.15f).coerceAtMost(1f))
        return Interpolation.sine.apply(if (k < 0.2f) k / 0.2f else 1f - ((k - 0.2f) / 0.8f).let { it * it })
    }

    /** Где фигурка на картине и где у неё суставы — в долях спрайта (v вверх от низа). */
    private class Spec(
        val plateX: Float, val plateY: Float, val plateH: Float, val aspect: Float,
        val fixedV: Float, val bodyV: Float,
        val neckU: Float, val neckV: Float,
        val armLU: Float, val armLV: Float, val armRU: Float, val armRV: Float, val rightArm: Float,
        val palmU: Float, val palmV: Float,
        val faceU: Float, val faceV: Float, val faceW: Float, val faceH: Float,
        val breathRate: Float, val magic: Color,
    )

    private companion object {
        const val BEAT_HZ = 1.9f

        /** Сколько длится реакция, по порядку Mood. Итог партии держится долго. */
        val MOOD_TIME = floatArrayOf(1.6f, 1.9f, 60f, 60f)

        // Маг: спрайт 377×576, стоит на M15 в (114, 116), высота 246. Лицо — заплатка
        // 128×124 от (128, 88). Посох опирается на подставку, поэтому правая рука
        // почти не двигается: иначе посох гнётся.
        val WIZARD = Spec(
            plateX = 114f, plateY = 362f, plateH = 246f, aspect = 377f / 576f,
            fixedV = 0.40f, bodyV = 0.52f,
            neckU = 0.5f, neckV = 0.61f,
            armLU = 0.3f, armLV = 0.58f, armRU = 0.72f, armRV = 0.58f, rightArm = 0.25f,
            palmU = 0.08f, palmV = 0.5f,
            faceU = 128f / 377f, faceV = 1f - (88f + 124f) / 576f, faceW = 128f / 377f, faceH = 124f / 576f,
            breathRate = 1.4f, magic = Color(0.45f, 0.72f, 1f, 1f),
        )

        // Девушка: спрайт 392×575, на M15 в (44, 330), высота 270. Лицо 104×104 от (174, 86).
        val GIRL = Spec(
            plateX = 44f, plateY = 600f, plateH = 270f, aspect = 392f / 575f,
            fixedV = 0.44f, bodyV = 0.56f,
            neckU = 0.56f, neckV = 0.65f,
            armLU = 0.33f, armLV = 0.64f, armRU = 0.72f, armRV = 0.62f, rightArm = 1f,
            palmU = 0.07f, palmV = 0.64f,
            faceU = 174f / 392f, faceV = 1f - (86f + 104f) / 575f, faceW = 104f / 392f, faceH = 104f / 575f,
            breathRate = 2.2f, magic = Color(0.55f, 0.95f, 0.45f, 1f),
        )
    }
}
