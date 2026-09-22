package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Фигурка игрока на подставке (E9 р.4): маг — соперник, девушка в наушниках — вы.
 *
 * Анимируется как настоящая миниатюра в покадровой съёмке: подставка лежит
 * отдельным неподвижным спрайтом, а фигурка меняет нарисованные позы (руки,
 * посох, огонёк, магия, прыжок) и при этом по-настоящему движется — подпрыгивает
 * над подставкой, приседает перед прыжком, пружинит при приземлении, качается
 * в танце, крутится. Поверх одной позы ничего не гнётся: деформация сетки
 * судьёй отвергнута (р.3 — «топорно», «бесконечно деформируется»).
 *
 * Каждая эмоция — несколько сценок ([Step]-последовательностей); сценка выбирается
 * случайно и не повторяется подряд. В покое фигурка стоит спокойно и изредка
 * делает что-то своё: маг смотрит в огонёк, девушка слушает музыку и пританцовывает.
 */
class Figurine(
    private val character: Character,
    art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    /** Искры магии: мир x, y, сколько, всплеск ли, цвет. */
    private val sparks: (Float, Float, Int, Boolean, Color) -> Unit,
    /** Фигурка топнула или приземлилась — стол чуть вздрагивает. */
    private val thud: (Float, Float, Float) -> Unit,
) : Actor() {

    enum class Character { WIZARD, GIRL }

    enum class Mood { JOY, ANGER, WIN, LOSE }

    /**
     * Шаг сценки: поза и что с ней происходит за [time] секунд.
     * [jump] — высота прыжка (дугой), [tilt] — наклон к концу шага, [dx] — сдвиг
     * в сторону стола, [shake] — дрожь, [spin] — число оборотов вокруг себя,
     * [land] — удар о подставку в конце, [burst] — всплеск искр в точке позы.
     */
    private class Step(
        val pose: String,
        val time: Float,
        val jump: Float = 0f,
        val tilt: Float = 0f,
        val dx: Float = 0f,
        val shake: Float = 0f,
        val spin: Float = 0f,
        val squash: Float = 0f,
        val land: Boolean = false,
        val burst: Int = 0,
        val burstAt: Pair<Float, Float> = 0.5f to 0.9f,
    )

    private val prefix = if (character == Character.WIZARD) "wizard" else "girl"
    private val base: TextureRegion? = art.figureRegion("${prefix}_base")
    private val poses = POSES.getValue(character).associateWith { art.figureRegion("${prefix}_$it") }
    private val idle: TextureRegion? = poses["idle"]
    private val shadow = art.roundShadow
    private val spec = if (character == Character.WIZARD) WIZARD else GIRL
    private val tint = Color()

    private var clock = MathUtils.random(10f)
    private var routine: List<Step> = emptyList()
    private var stepIndex = 0
    private var stepTime = 0f
    private var lastPick = -1
    private var mood: Mood? = null
    private var fidgetIn = MathUtils.random(3f, 6f)
    private var sparkTimer = 0f

    // Текущая поза; [swap] — сколько прошло с её смены (для «щелчка» кадра).
    private var pose = "idle"
    private var swap = 1f

    // Состояние от прошлого шага, от него интерполируется следующий.
    private var fromTilt = 0f
    private var fromDx = 0f
    private var landing = 0f

    fun react(kind: Mood) {
        // Злость важнее радости: пакость соперника не перебивается собственной картой.
        if (mood == Mood.ANGER && kind == Mood.JOY && routine.isNotEmpty()) return
        mood = kind
        start(pick(kind))
    }

    private fun pick(kind: Mood): List<Step> {
        val set = when (kind) {
            Mood.JOY, Mood.WIN -> spec.joy
            Mood.ANGER -> spec.anger
            Mood.LOSE -> listOf(spec.lose)
        }
        var i = MathUtils.random(set.size - 1)
        if (set.size > 1 && i == lastPick) i = (i + 1) % set.size
        lastPick = i
        return set[i]
    }

    private fun start(steps: List<Step>) {
        fromTilt = currentTilt()
        fromDx = currentDx()
        routine = steps
        stepIndex = 0
        stepTime = 0f
        setPose(steps.firstOrNull()?.pose ?: "idle")
    }

    private fun setPose(name: String) {
        if (name == pose) return
        pose = name
        swap = 0f
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        swap = (swap + delta / SWAP_TIME).coerceAtMost(1f)
        landing = (landing - delta / LAND_TIME).coerceAtLeast(0f)

        if (routine.isNotEmpty()) {
            stepTime += delta
            val step = routine[stepIndex]
            if (stepTime >= step.time) finishStep(step)
        } else {
            when (mood) {
                // Победитель радуется до конца, сценка за сценкой.
                Mood.WIN -> start(pick(Mood.WIN))
                Mood.LOSE -> Unit
                else -> {
                    mood = null
                    setPose("idle")
                    fidgetIn -= delta
                    if (fidgetIn <= 0f) {
                        fidgetIn = MathUtils.random(4f, 9f)
                        start(spec.fidgets[MathUtils.random(spec.fidgets.size - 1)])
                    }
                }
            }
        }
        ambientSparks(delta)
    }

    private fun finishStep(step: Step) {
        val space = spaceProvider()
        if (step.land && space != null) {
            landing = 1f
            val feet = feet(space)
            thud(feet.first, feet.second, 0.45f)
        }
        if (step.burst > 0 && space != null) {
            val (x, y) = pointOnPose(space, step.burstAt)
            sparks(x, y, step.burst, true, spec.magic)
        }
        fromTilt = step.tilt
        fromDx = step.dx
        stepIndex++
        stepTime = 0f
        if (stepIndex >= routine.size) {
            routine = emptyList()
            // Возврат в покой: наклон и сдвиг гаснут отдельным коротким шагом, а не щелчком.
            if (fromTilt != 0f || fromDx != 0f) {
                routine = listOf(Step(if (mood == Mood.WIN) pose else "idle", RETURN_TIME))
                stepIndex = 0
                setPose(routine[0].pose)
            } else if (mood != Mood.WIN) {
                setPose("idle")
            }
        } else {
            setPose(routine[stepIndex].pose)
        }
    }

    private fun currentStep(): Step? = routine.getOrNull(stepIndex)

    private fun progress(): Float {
        val s = currentStep() ?: return 1f
        return (stepTime / s.time).coerceIn(0f, 1f)
    }

    private fun currentTilt(): Float {
        val s = currentStep() ?: return fromTilt
        val base = fromTilt + (s.tilt - fromTilt) * Interpolation.sine.apply(progress())
        return base + s.shake * MathUtils.sin(stepTime * 42f)
    }

    private fun currentDx(): Float {
        val s = currentStep() ?: return fromDx
        return fromDx + (s.dx - fromDx) * Interpolation.swingOut.apply(progress())
    }

    private fun jumpHeight(): Float {
        val s = currentStep() ?: return 0f
        return MathUtils.sin(progress() * MathUtils.PI) * s.jump
    }

    /** Приседание: перед прыжком и при приземлении фигурка сжимается по высоте. */
    private fun squash(): Float {
        val s = currentStep()
        val own = if (s != null) s.squash * MathUtils.sin(progress() * MathUtils.PI) else 0f
        return own + 0.12f * MathUtils.sin(landing * MathUtils.PI)
    }

    private fun spinScale(): Float {
        val s = currentStep() ?: return 1f
        if (s.spin == 0f) return 1f
        // Поворот вокруг себя: ширина проходит через ноль, изображение отражается.
        return MathUtils.cos(Interpolation.sine.apply(progress()) * s.spin * MathUtils.PI2)
    }

    private fun feet(space: TableSpace): Pair<Float, Float> {
        val p = space.plateToWorld(spec.feetX, spec.feetY)
        return p.x to p.y
    }

    /** Точка позы (доли ширины и высоты от низа) в мире — для искр. */
    private fun pointOnPose(space: TableSpace, at: Pair<Float, Float>): Pair<Float, Float> {
        val region = poses[pose] ?: return feet(space)
        val (fx, fy) = feet(space)
        val k = unit(space)
        return (fx + currentDx() + (at.first - 0.5f) * region.regionWidth * k) to
            (fy + jumpHeight() + at.second * region.regionHeight * k)
    }

    /** Единиц мира на пиксель позы: рост позы покоя равен росту фигурки на картине. */
    private fun unit(space: TableSpace): Float = spec.height * space.plateUnit / (idle?.regionHeight ?: 420)

    private fun ambientSparks(delta: Float) {
        val space = spaceProvider() ?: return
        if (pose != "idle" && pose != spec.sparkPose) return
        sparkTimer -= delta
        if (sparkTimer > 0f) return
        sparkTimer = MathUtils.random(0.15f, 0.35f)
        val (x, y) = pointOnPose(space, spec.palm)
        sparks(x, y, 1, false, spec.magic)
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val alpha = color.a * parentAlpha

        // Подставка неподвижна: её тень и она сама.
        base?.let {
            val w = (spec.baseX1 - spec.baseX0) * space.plateUnit
            val h = w * it.regionHeight / it.regionWidth
            val p = space.plateToWorld(spec.baseX0, spec.baseBottom)
            tint.set(0f, 0f, 0f, 0.4f * alpha)
            batch.color = tint
            batch.draw(shadow, p.x - w * 0.02f + 5f, p.y - h * 0.12f - 4f, w * 1.04f, h * 0.55f)
            batch.setColor(1f, 1f, 1f, alpha)
            batch.draw(it, p.x, p.y, w, h)
        }

        val (fx, fy) = feet(space)
        val lift = jumpHeight()
        val k = unit(space)

        // Тень ног на подставке: в прыжке меньше и бледнее.
        val far = (lift / 60f).coerceIn(0f, 1f)
        val sw = spec.height * space.plateUnit * 0.42f * (1f - far * 0.4f)
        tint.set(0f, 0f, 0f, 0.38f * alpha * (1f - far * 0.6f))
        batch.color = tint
        batch.draw(shadow, fx + currentDx() * 0.5f - sw / 2f, fy - sw * 0.16f, sw, sw * 0.32f)

        val sq = squash()
        val sx = (1f + sq * 0.6f) * spinScale()
        val sy = 1f - sq
        val tilt = currentTilt()
        val x = fx + currentDx()
        val y = fy + lift
        // Смена кадра — чистый щелчок, как в покадровой съёмке: без полупрозрачного
        // двойника; короткий «пружинный» толчок по высоте прячет скачок силуэта.
        val pop = 1f + 0.05f * MathUtils.sin(swap * MathUtils.PI)
        poses[pose]?.let { drawPose(batch, it, x, y, k, sx / pop, sy * pop, tilt, alpha) }
        batch.color = Color.WHITE
    }

    private fun drawPose(batch: Batch, r: TextureRegion, x: Float, y: Float, k: Float, sx: Float, sy: Float, tilt: Float, a: Float) {
        val w = r.regionWidth * k
        val h = r.regionHeight * k
        batch.setColor(1f, 1f, 1f, a)
        // Опора — середина ступней: оттуда фигурка сжимается, качается и крутится.
        batch.draw(r, x - w / 2f, y, w / 2f, 0f, w, h, sx, sy, tilt)
    }

    /** Где фигурка на картине M15 (пиксели плиты) и её сценки. */
    private class Spec(
        val baseX0: Float, val baseX1: Float, val baseBottom: Float,
        val feetX: Float, val feetY: Float, val height: Float,
        val magic: Color,
        val palm: Pair<Float, Float>,
        val sparkPose: String,
        val fidgets: List<List<Step>>,
        val joy: List<List<Step>>,
        val anger: List<List<Step>>,
        val lose: List<Step>,
    )

    private companion object {
        const val SWAP_TIME = 0.12f
        const val LAND_TIME = 0.22f
        const val RETURN_TIME = 0.3f

        val POSES = mapOf(
            Character.WIZARD to listOf("idle", "gaze", "sad", "jig", "cheer", "toss", "jump", "spear", "fist", "stomp"),
            Character.GIRL to listOf("idle", "music", "sulk", "disco", "jump", "guitar", "spin", "shout", "point", "charge"),
        )

        val BLUE = Color(0.45f, 0.72f, 1f, 1f)
        val GREEN = Color(0.55f, 0.95f, 0.45f, 1f)

        /**
         * Маг — неторопливый и театральный: смотрит в огонёк, подбрасывает его,
         * вскидывает посох, отплясывает джигу; злясь — колет посохом в сторону стола,
         * трясёт горящим кулаком, топает.
         */
        val WIZARD = Spec(
            baseX0 = 119.6f, baseX1 = 274.6f, baseBottom = 362f,
            feetX = 197f, feetY = 312f, height = 208f,
            magic = BLUE, palm = 0.06f to 0.66f, sparkPose = "gaze",
            fidgets = listOf(
                listOf(Step("gaze", 2.2f, tilt = -2f)),
                listOf(Step("idle", 0.6f, tilt = 3f), Step("idle", 0.7f, tilt = -2f)),
                listOf(Step("gaze", 1.2f), Step("idle", 0.2f, squash = 0.05f), Step("idle", 0.3f, jump = 6f, land = true)),
            ),
            joy = listOf(
                listOf(Step("idle", 0.14f, squash = 0.1f), Step("cheer", 0.4f, jump = 18f, land = true, burst = 14, burstAt = 0.62f to 1f), Step("cheer", 0.6f, tilt = -4f)),
                listOf(Step("idle", 0.12f, squash = 0.06f), Step("toss", 0.9f, tilt = 3f, burst = 16, burstAt = 0.5f to 1f), Step("gaze", 0.4f)),
                listOf(Step("idle", 0.16f, squash = 0.14f), Step("jump", 0.5f, jump = 44f, land = true), Step("cheer", 0.5f, burst = 12, burstAt = 0.62f to 1f)),
                listOf(Step("jig", 0.3f, tilt = -7f, jump = 10f, land = true), Step("cheer", 0.3f, tilt = 5f, jump = 10f, land = true), Step("jig", 0.3f, tilt = -7f, jump = 10f, land = true), Step("idle", 0.2f)),
            ),
            anger = listOf(
                listOf(Step("idle", 0.14f, tilt = -5f), Step("spear", 0.8f, dx = 7f, tilt = 6f, shake = 1.2f, burst = 18, burstAt = 0.98f to 0.55f)),
                listOf(Step("fist", 1.0f, shake = 3f, tilt = 2f, burst = 22, burstAt = 0.2f to 0.8f)),
                listOf(Step("stomp", 0.25f, jump = 8f, land = true), Step("idle", 0.12f, squash = 0.1f), Step("stomp", 0.25f, jump = 8f, land = true), Step("fist", 0.5f, shake = 2f)),
            ),
            lose = listOf(Step("sad", 0.6f, tilt = -3f), Step("sad", 60f, tilt = -3f)),
        )

        /**
         * Девушка — живёт в ритме музыки: слушает, пританцовывает, диско; радуясь —
         * прыгает, играет на воздушной гитаре, кружится; злясь — топает и кричит,
         * тычет пальцем в соперника, заряжает шар зелёной магии.
         */
        val GIRL = Spec(
            baseX0 = 64.7f, baseX1 = 227.6f, baseBottom = 600f,
            feetX = 146f, feetY = 545f, height = 232f,
            magic = GREEN, palm = 0.05f to 0.62f, sparkPose = "music",
            fidgets = listOf(
                listOf(Step("music", 0.5f, tilt = 3f), Step("music", 0.5f, tilt = -3f), Step("music", 0.5f, tilt = 3f), Step("music", 0.5f, tilt = -2f)),
                listOf(Step("idle", 0.26f, jump = 6f, land = true), Step("idle", 0.26f, jump = 6f, land = true), Step("idle", 0.26f, jump = 6f, land = true)),
                listOf(Step("disco", 0.45f, tilt = 4f), Step("idle", 0.25f), Step("disco", 0.45f, tilt = 4f)),
            ),
            joy = listOf(
                listOf(Step("idle", 0.16f, squash = 0.16f), Step("jump", 0.55f, jump = 52f, land = true, burst = 14, burstAt = 0.5f to 1f), Step("disco", 0.5f, tilt = 4f)),
                listOf(Step("guitar", 0.35f, tilt = -5f), Step("guitar", 0.35f, tilt = 5f, jump = 8f, land = true), Step("guitar", 0.35f, tilt = -5f), Step("guitar", 0.3f, jump = 12f, land = true)),
                listOf(Step("idle", 0.12f, squash = 0.1f), Step("spin", 0.7f, jump = 24f, spin = 1f, land = true, burst = 12, burstAt = 0.2f to 0.6f), Step("disco", 0.45f, tilt = 4f)),
                listOf(Step("disco", 0.35f, tilt = 5f), Step("idle", 0.2f, jump = 8f, land = true), Step("disco", 0.35f, tilt = -3f), Step("jump", 0.45f, jump = 34f, land = true)),
            ),
            anger = listOf(
                listOf(Step("shout", 0.25f, jump = 8f, land = true, shake = 1.5f), Step("shout", 0.25f, jump = 8f, land = true, shake = 1.5f), Step("shout", 0.4f, shake = 2.5f)),
                listOf(Step("idle", 0.12f, tilt = -4f), Step("point", 0.9f, dx = 8f, tilt = 5f, shake = 1f)),
                listOf(Step("charge", 0.5f, shake = 1.5f), Step("charge", 0.45f, dx = 6f, tilt = 4f, burst = 26, burstAt = 0.62f to 0.4f)),
            ),
            lose = listOf(Step("sulk", 0.5f, tilt = -2f), Step("sulk", 60f, tilt = -2f)),
        )
    }
}
