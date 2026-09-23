package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.scenes.scene2d.Actor
import com.first.game.ui.table.rig.Ch
import com.first.game.ui.table.rig.Performances
import com.first.game.ui.table.rig.RigClip
import com.first.game.ui.table.rig.RigPlayer

/**
 * Фигурка игрока на подставке (E9 р.5): маг — соперник, девушка в наушниках — вы.
 *
 * Скелетная анимация: персонаж собран из нарисованных частей ([com.first.game.ui.table.rig.Rig]),
 * позы задаются ключевыми кадрами с плавными кривыми, фон (покой) и действие
 * смешиваются, поэтому переходы между состояниями не видны. Подставка — отдельный
 * неподвижный спрайт.
 *
 * Темп сознательно медленнее партии (судья, р.4): фигурка не отслеживает каждый ход.
 * Реагирует только на важное — на пакость против себя, на удачную пакость сопернику
 * и на конец партии, — и не чаще раза в [COOLDOWN] секунд; начатое действие не
 * перебивается. В покое изредка делает что-то своё.
 */
class Figurine(
    character: Character,
    art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    /** Искры магии: мир x, y, сколько, всплеск ли, цвет. */
    private val sparks: (Float, Float, Int, Boolean, Color) -> Unit,
    /** Фигурка топнула или приземлилась — стол чуть вздрагивает. */
    private val thud: (Float, Float, Float) -> Unit,
) : Actor() {

    enum class Character { WIZARD, GIRL }

    enum class Mood { JOY, ANGER, WIN, LOSE }

    private val key = if (character == Character.WIZARD) "wizard" else "girl"
    private val rig = art.rigs[key]
    private val book = if (character == Character.WIZARD) Performances.WIZARD else Performances.GIRL
    private val player = RigPlayer(book.idle)
    private val base: TextureRegion? = art.figureRegion("${key}_base")
    private val shadow = art.roundShadow
    private val spec = if (character == Character.WIZARD) WIZARD else GIRL
    private val tint = Color()

    private var mood: Mood? = null
    private var cooldown = 0f
    private var fidgetIn = MathUtils.random(8f, 14f)
    private var sparkTimer = 0f
    private val lastPicked = mutableMapOf<String, Int>()

    /** [force] — для отладочного показа: без паузы между реакциями. */
    fun react(kind: Mood, force: Boolean = false) {
        when (kind) {
            Mood.WIN, Mood.LOSE -> {
                // Конец партии важнее любой паузы: фигурка переходит в итог сразу.
                mood = kind
                player.play(if (kind == Mood.WIN) pick(book.joy, "end") else book.lose)
                if (kind == Mood.LOSE) player.setIdle(book.sad)
            }
            else -> {
                if (mood == Mood.WIN || mood == Mood.LOSE) return
                if (!force && (cooldown > 0f || player.busy)) return
                cooldown = COOLDOWN
                player.play(pick(if (kind == Mood.JOY) book.joy else book.anger, kind.name))
            }
        }
    }

    /** Случайный клип из набора, но не тот же, что в прошлый раз. */
    private fun pick(set: List<RigClip>, slot: String): RigClip {
        var i = MathUtils.random(set.size - 1)
        if (set.size > 1 && i == lastPicked[slot]) i = (i + 1) % set.size
        lastPicked[slot] = i
        return set[i]
    }

    override fun act(delta: Float) {
        super.act(delta)
        cooldown = (cooldown - delta).coerceAtLeast(0f)
        if (!player.busy) {
            when (mood) {
                // Победитель радуется до конца партии, с передышками.
                Mood.WIN -> {
                    fidgetIn -= delta
                    if (fidgetIn <= 0f) {
                        fidgetIn = MathUtils.random(1.5f, 3f)
                        player.play(pick(book.joy, "end"))
                    }
                }
                Mood.LOSE -> Unit
                else -> {
                    fidgetIn -= delta
                    if (fidgetIn <= 0f) {
                        fidgetIn = MathUtils.random(9f, 16f)
                        player.play(pick(book.fidgets, "fidget"))
                    }
                }
            }
        }
        player.update(delta, ::onEvent)
        rig?.solve(player.pose, delta)
        ambientSparks(delta)
    }

    private fun onEvent(name: String) {
        val space = spaceProvider() ?: return
        when (name) {
            "thud" -> worldFeet(space).let { thud(it.first, it.second, 0.5f) }
            "burst" -> magicPoint(space)?.let { sparks(it.first, it.second, 18, true, spec.magic) }
        }
    }

    private fun ambientSparks(delta: Float) {
        val space = spaceProvider() ?: return
        sparkTimer -= delta
        if (sparkTimer > 0f) return
        sparkTimer = MathUtils.random(0.25f, 0.5f)
        magicPoint(space)?.let { sparks(it.first, it.second, 1, false, spec.magic) }
    }

    private fun worldFeet(space: TableSpace): Pair<Float, Float> {
        val p = space.plateToWorld(spec.feetX, spec.feetY)
        return p.x to p.y
    }

    private fun scale(space: TableSpace): Float = spec.height * space.plateUnit / (rig?.restHeight ?: 1f)

    /** Где сейчас магия над ладонью — в мире. */
    private fun magicPoint(space: TableSpace): Pair<Float, Float>? {
        val r = rig ?: return null
        val (fx, fy) = worldFeet(space)
        val s = scale(space)
        val x = r.magicHand.x
        val y = r.magicHand.y - player.pose[Ch.MAGIC_Y.ordinal] - MAGIC_ABOVE
        return (fx + (x - r.footCenterX) * s) to (fy - (y - r.floorY) * s)
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val alpha = color.a * parentAlpha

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

        val r = rig ?: return
        val (fx, fy) = worldFeet(space)
        val s = scale(space)
        // Тень ступней на подставке: в прыжке меньше и бледнее.
        val lift = (minOf(player.pose[Ch.FOOT_LY.ordinal], player.pose[Ch.FOOT_RY.ordinal]) * s).coerceAtLeast(0f)
        val far = (lift / 50f).coerceIn(0f, 1f)
        val sw = spec.height * space.plateUnit * 0.5f * (1f - far * 0.35f)
        tint.set(0f, 0f, 0f, 0.36f * alpha * (1f - far * 0.6f))
        batch.color = tint
        batch.draw(shadow, fx - sw / 2f, fy - sw * 0.15f, sw, sw * 0.3f)

        r.draw(batch, fx, fy, s, alpha, player.face, player.faceWeight)
        batch.color = Color.WHITE
    }

    /** Где фигурка на картине M15 (пиксели плиты). */
    private class Spec(
        val baseX0: Float, val baseX1: Float, val baseBottom: Float,
        val feetX: Float, val feetY: Float, val height: Float, val magic: Color,
    )

    private companion object {
        /** Не чаще одной реакции за столько секунд — фигурка не дёргается на каждый ход. */
        const val COOLDOWN = 10f

        /** Насколько выше ладони центр огонька, px рисунка. */
        const val MAGIC_ABOVE = 110f

        val WIZARD = Spec(119.6f, 274.6f, 362f, 197f, 312f, 212f, Color(0.45f, 0.72f, 1f, 1f))
        val GIRL = Spec(64.7f, 227.6f, 600f, 146f, 545f, 228f, Color(0.55f, 0.95f, 0.45f, 1f))
    }
}
