package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Живой стол: пыль от приземлений, бумажное конфетти, тряска и фоновая жизнь сцены.
 *
 * Правило лаборатории — реакция на событие показывается физикой стола (E3 р.1:
 * «реакция = тряска стола»), а не свечением. Фоновая жизнь (E7 р.3, E8 р.2):
 * лампы чуть дышат, в их свете висит пыль, над кружкой идёт пар. Всё рисуется в
 * координатах мира, поверх стола: частицам перспектива не нужна.
 */
class TableFx(private val art: TableArt, private val spaceProvider: () -> TableSpace?) : Actor() {

    private class Particle(
        var x: Float, var y: Float, var vx: Float, var vy: Float,
        var life: Float, var age: Float, var size: Float,
        val kind: Kind, val color: Color, var spin: Float, var angle: Float,
    )

    private enum class Kind { DUST, PAPER, MOTE, STEAM, SMOKE, SPARK }

    private val particles = ArrayList<Particle>()
    private val tint = Color()
    private var clock = 0f
    private var moteTimer = 0f
    private var steamTimer = 0f

    /** Текущая амплитуда тряски в единицах мира; экран сдвигает камеру на неё. */
    var jolt: Float = 0f
        private set

    /** Смещение камеры в этот кадр — случайное в пределах амплитуды. */
    val shakeX: Float get() = if (jolt > 0f) MathUtils.random(-jolt, jolt) else 0f
    val shakeY: Float get() = if (jolt > 0f) MathUtils.random(-jolt, jolt) else 0f

    /** Удар по столу: пыль из-под предмета и короткая тряска. */
    fun land(worldX: Float, worldY: Float, strength: Float = 1f) {
        jolt = maxOf(jolt, 3.2f * strength)
        repeat((10 * strength).toInt().coerceAtLeast(3)) {
            val a = MathUtils.random(MathUtils.PI2)
            val speed = MathUtils.random(30f, 95f) * strength
            particles += Particle(
                worldX + MathUtils.random(-12f, 12f), worldY, MathUtils.cos(a) * speed * 0.7f,
                kotlin.math.abs(MathUtils.sin(a)) * speed * 0.35f + 10f,
                MathUtils.random(0.45f, 0.8f), 0f, MathUtils.random(2.5f, 5f), Kind.DUST, DUST, 0f, 0f,
            )
        }
    }

    /** Дымок из ноздрей дракончика: несколько серых клубков вверх и в сторону. */
    fun puff(worldX: Float, worldY: Float) {
        repeat(9) {
            particles += Particle(
                worldX + MathUtils.random(-3f, 3f), worldY + MathUtils.random(-2f, 2f),
                MathUtils.random(-38f, -12f), MathUtils.random(10f, 26f),
                MathUtils.random(0.9f, 1.5f), 0f, MathUtils.random(3f, 5f), Kind.SMOKE, SMOKE, MathUtils.random(6f), 0f,
            )
        }
    }

    /** Искры магии фигурок: одиночные — парят вверх, всплеск — разлетается. */
    fun sparks(worldX: Float, worldY: Float, count: Int, burst: Boolean, color: Color) {
        repeat(count) {
            val a = MathUtils.random(MathUtils.PI2)
            val speed = if (burst) MathUtils.random(40f, 110f) else MathUtils.random(4f, 12f)
            particles += Particle(
                worldX + MathUtils.random(-4f, 4f), worldY + MathUtils.random(-4f, 4f),
                MathUtils.cos(a) * speed, MathUtils.sin(a) * speed * 0.6f + (if (burst) 30f else 14f),
                MathUtils.random(0.5f, if (burst) 1.1f else 1.4f), 0f, MathUtils.random(1.4f, 2.6f),
                Kind.SPARK, color, MathUtils.random(6f), 0f,
            )
        }
    }

    /** Бумажное конфетти победы. */
    fun confetti(worldX: Float, worldY: Float, count: Int) {
        repeat(count) { i ->
            val a = MathUtils.PI / 2f + MathUtils.random(-0.85f, 0.85f)
            val speed = MathUtils.random(260f, 520f)
            particles += Particle(
                worldX, worldY, MathUtils.cos(a) * speed, MathUtils.sin(a) * speed,
                MathUtils.random(1.6f, 2.6f), 0f, MathUtils.random(4f, 7f), Kind.PAPER,
                CONFETTI[i % CONFETTI.size], MathUtils.random(-9f, 9f), MathUtils.random(360f),
            )
        }
        jolt = maxOf(jolt, 5f)
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        jolt = if (jolt > 0.2f) jolt * kotlin.math.exp(-delta * 9f) else 0f
        spawnAmbient(delta)
        val it = particles.iterator()
        while (it.hasNext()) {
            val p = it.next()
            p.age += delta
            if (p.age >= p.life) {
                it.remove()
                continue
            }
            p.x += p.vx * delta
            p.y += p.vy * delta
            when (p.kind) {
                Kind.DUST -> { p.vy -= 60f * delta; p.vx *= 0.97f }
                Kind.PAPER -> { p.vy -= 420f * delta; p.vx *= 0.985f; p.angle += p.spin * 57f * delta }
                Kind.MOTE -> { p.vx += MathUtils.sin(clock * 0.7f + p.spin) * 2f * delta; p.vy += MathUtils.cos(clock * 0.5f + p.spin) * 1.5f * delta }
                Kind.STEAM -> { p.vx += MathUtils.sin(clock * 1.7f + p.spin) * 9f * delta; p.size += 7f * delta }
                Kind.SMOKE -> { p.vx *= 0.97f; p.size += 9f * delta }
                Kind.SPARK -> { p.vx *= 0.94f; p.vy *= 0.97f }
            }
        }
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        drawLamps(batch, space, parentAlpha)
        for (p in particles) {
            val t = p.age / p.life
            val fade = when (p.kind) {
                Kind.DUST -> (1f - t) * 0.45f
                Kind.PAPER -> (1f - t).coerceAtMost(0.35f) / 0.35f
                Kind.MOTE -> MathUtils.sin(t * MathUtils.PI) * 0.55f
                Kind.STEAM -> MathUtils.sin(t * MathUtils.PI) * 0.16f
                Kind.SMOKE -> MathUtils.sin(t * MathUtils.PI) * 0.5f
                Kind.SPARK -> (1f - t) * 0.95f
            }
            tint.set(p.color.r, p.color.g, p.color.b, p.color.a * fade * parentAlpha)
            batch.color = tint
            if (p.kind == Kind.PAPER) {
                // Кусочек бумаги кувыркается: ширина «дышит» как при повороте в воздухе.
                val flip = kotlin.math.abs(MathUtils.cosDeg(p.angle * 1.7f)).coerceAtLeast(0.15f)
                batch.draw(art.dot, p.x - p.size, p.y - p.size * 0.6f, p.size, p.size * 0.6f, p.size * 2f, p.size * 1.2f * flip, 1f, 1f, p.angle)
            } else {
                val s = p.size * if (p.kind == Kind.DUST) 2f - t else 1f
                batch.draw(art.dot, p.x - s, p.y - s, s * 2f, s * 2f)
            }
        }
        batch.color = Color.WHITE
    }

    /**
     * Дыхание подвесных ламп: тёплое пятно света на столе чуть меняет яркость.
     * Сумма двух синусов с несоизмеримыми частотами — ритма глаз не находит.
     */
    private fun drawLamps(batch: Batch, space: TableSpace, parentAlpha: Float) {
        val flicker = 0.5f + 0.3f * MathUtils.sin(clock * 1.9f) + 0.2f * MathUtils.sin(clock * 5.3f + 1f)
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
        for ((px, py) in LAMP_POOLS) {
            val c = space.plateToWorld(px, py)
            val r = 330f * space.plateUnit
            tint.set(1f, 0.78f, 0.45f, (0.035f + 0.03f * flicker) * parentAlpha)
            batch.color = tint
            batch.draw(art.dot, c.x - r, c.y - r * 0.55f, r * 2f, r * 1.1f)
        }
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
        batch.color = Color.WHITE
    }

    private fun spawnAmbient(delta: Float) {
        val space = spaceProvider() ?: return
        moteTimer -= delta
        if (moteTimer <= 0f) {
            moteTimer = MathUtils.random(0.15f, 0.35f)
            // Пыль в конусах света от ламп — над столом между лампами и ковриком.
            val (lx, ly) = LAMPS[MathUtils.random(LAMPS.size - 1)]
            val c = space.plateToWorld(lx + MathUtils.random(-120f, 120f), ly + MathUtils.random(40f, 330f))
            particles += Particle(
                c.x, c.y, MathUtils.random(-4f, 4f), MathUtils.random(-5f, 2f),
                MathUtils.random(3f, 6f), 0f, MathUtils.random(1.2f, 2.4f), Kind.MOTE, MOTE, MathUtils.random(6f), 0f,
            )
        }
        steamTimer -= delta
        if (steamTimer <= 0f) {
            steamTimer = MathUtils.random(0.18f, 0.3f)
            val c = space.plateToWorld(MUG.first + MathUtils.random(-18f, 18f), MUG.second)
            particles += Particle(
                c.x, c.y, MathUtils.random(-3f, 3f), MathUtils.random(16f, 26f),
                MathUtils.random(2.2f, 3.2f), 0f, MathUtils.random(6f, 9f), Kind.STEAM, STEAM, MathUtils.random(6f), 0f,
            )
        }
    }

    private companion object {
        val DUST = Color(0.86f, 0.79f, 0.66f, 1f)
        val MOTE = Color(1f, 0.93f, 0.78f, 1f)
        val STEAM = Color(1f, 1f, 1f, 1f)
        val SMOKE = Color(0.62f, 0.6f, 0.58f, 1f)
        val CONFETTI = listOf(
            Color(0.88f, 0.29f, 0.23f, 1f), Color(0.25f, 0.6f, 0.37f, 1f), Color(0.89f, 0.6f, 0.16f, 1f),
            Color(0.5f, 0.7f, 0.9f, 1f), Color(0.54f, 0.37f, 0.79f, 1f), Color(0.95f, 0.87f, 0.65f, 1f),
        )

        /** Подвесные лампы и пятна их света на картине M13 (пиксели плиты). */
        val LAMPS = listOf(875f to 20f, 1140f to 20f)
        val LAMP_POOLS = listOf(760f to 380f, 1040f to 360f)

        /** Кружка с кофе справа внизу картины. */
        val MUG = 1237f to 700f
    }
}
