package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.first.game.domain.Side
import com.first.game.ui.IdleClock

/**
 * Реакции фигурок игроков. Фигурки — жёсткие миниатюры на подставках, вырезанные
 * из картины в [TableProps] (pipeline-rules §7): они подпрыгивают, качаются,
 * вздрагивают от удара и падают на бок при поражении — целиком, без деформации.
 * Здесь — свет вокруг них, он едет вместе с фигуркой:
 *
 * - покой — тёплый свет над фигуркой дышит, у каждой свой период (3.4 и 4.3 с),
 *   кристалл посоха и магия в ладони мерцают своей петлёй;
 * - ход стороны — мягкий засвет над её фигуркой (T-01/T-02);
 * - «думает» — пока противник выбирает ход, кристалл разгорается толчками,
 *   из него поднимаются искры, свет над фигуркой нарастает (pipeline §1, §5);
 * - розыгрыш — круг-печать у подставки (источник действия);
 * - удар по стороне — фигурка вздрагивает (отскок и крен), пыль у подставки;
 * - волна удара по столу — подставки «стукают»: пыль у основания;
 * - финал — засвет победителя; над проигравшим свет гаснет и ложится тень.
 */
class Figurines(
    private val art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    private val fx: TableFx,
    private val props: TableProps,
) : Actor() {

    init {
        props.thinking = { side -> of(side).think }
    }

    private class State(val side: Side, val period: Float, val phase: Float) {
        var turn = 0f
        var turnTarget = 0f
        var think = 0f
        var thinkHold = 0f
        var flash = 0f
        var sparkle = 0f
        var ponder = 0f
        var cast = 0f
        var win = 0f
        var lose = 0f
        var emberTimer = 0f
        var shuffleTimer = 0.5f
    }

    private val ai = State(Side.AI, 3.4f, 0.7f)
    private val you = State(Side.YOU, 4.3f, 2.3f)
    private val tint = Color()
    private val p = Vector2()
    private val q = Vector2()

    private fun of(side: Side) = if (side == Side.AI) ai else you

    private fun spot(space: TableSpace, side: Side): ClubPlate.FigureSpot =
        if (side == Side.AI) space.plate.figureAi else space.plate.figureYou

    /** Чей ход: над этой фигуркой держится мягкий засвет. */
    fun turn(side: Side) {
        of(side).turnTarget = 1f
        of(side.opponent()).turnTarget = 0f
        // Засвет приходит толчком, а потом оседает до ровного света хода.
        of(side).turn = maxOf(of(side).turn, 0.2f)
        of(side).flash = maxOf(of(side).flash, 0.35f)
        props.attention(side)
    }

    /** Сторона обдумывает ход: зовётся каждый кадр, пока идёт раздумье. */
    fun think(side: Side) {
        of(side).thinkHold = 0.15f
    }

    /** Сторона разыграла карту: круг-печать у подставки, засвет фокуса. */
    fun cast(side: Side) {
        val s = of(side)
        s.cast = 1f
        s.think = 0f
        s.thinkHold = 0f
        props.hop(side)
        val space = spaceProvider() ?: return
        val f = spot(space, side)
        space.plateToWorld(f.baseX, f.baseY - f.baseW * 0.12f, p)
        fx.ring(p.x, p.y, f.baseW * 1.5f * space.plateUnit, CAST, 0.55f)
    }

    /**
     * По стороне ударили (кража, капкан, запрет) — зовётся в кадр контакта, а не в
     * начале события: фигурка вздрагивает вместе с ударом, пыль у подставки.
     */
    fun hit(side: Side) {
        of(side).flash = 1f
        props.flinch(side)
        dust(side, 14)
    }

    /** Волна удара по столу дошла до фигурок: подставки стукают о стол. */
    fun jolt(strength: Float) {
        props.jolt(strength)
        if (strength < 0.8f) return
        val n = (strength * 4f).toInt()
        dust(Side.AI, n)
        dust(Side.YOU, n)
        ai.flash = maxOf(ai.flash, 0.25f * strength.coerceAtMost(1.5f))
        you.flash = maxOf(you.flash, 0.25f * strength.coerceAtMost(1.5f))
    }

    /** Мелочь покоя: искра в ладони или на кристалле. */
    fun sparkle(side: Side) {
        of(side).sparkle = 1f
        val space = spaceProvider() ?: return
        val f = spot(space, side)
        space.plateToWorld(f.focusX, f.focusY, p)
        fx.sparks(p.x, p.y, 3, false, EMBER)
    }

    /** Акцент покоя: фигурка «задумалась» — фокус разгорается и медленно гаснет. */
    fun ponder(side: Side) {
        of(side).ponder = 1f
    }

    /** Финал: победителю засвет и пыль, над проигравшим тень. */
    fun finale(winner: Side?) {
        props.finale(winner)
        for (s in listOf(ai, you)) {
            s.turnTarget = 0f
            if (winner == null) continue
            if (s.side == winner) {
                s.win = 1f
                s.flash = 1f
                dust(s.side, 16)
            } else {
                s.lose = 1f
            }
        }
    }

    private fun dust(side: Side, count: Int) {
        val space = spaceProvider() ?: return
        val f = spot(space, side)
        space.plateToWorld(f.baseX, f.baseY, p)
        fx.dustRing(p.x, p.y, f.baseW * 0.9f * space.plateUnit, count)
    }

    override fun act(delta: Float) {
        super.act(delta)
        for (s in listOf(ai, you)) {
            s.turn += (s.turnTarget - s.turn) * (delta * 2.5f).coerceAtMost(1f)
            s.thinkHold -= delta
            val thinkTarget = if (s.thinkHold > 0f) 1f else 0f
            // Напряжение нарастает за ~0.4 с и спадает быстрее: действие прерывает раздумье.
            s.think += (thinkTarget - s.think) * (delta * if (thinkTarget > s.think) 2.6f else 6f).coerceAtMost(1f)
            s.flash = (s.flash - delta / FLASH_TIME * 0.5f).coerceAtLeast(0f).let { if (it < 0.02f) 0f else it }
            s.sparkle = (s.sparkle - delta * 1.6f).coerceAtLeast(0f)
            s.ponder = (s.ponder - delta / PONDER_TIME).coerceAtLeast(0f)
            s.cast = (s.cast - delta / CAST_TIME).coerceAtLeast(0f)
            // Думающая фигурка переминается: подскок раз в 0.7–1.0 с поверх качания
            // (§5 «противник думает»): пауза выбора ИИ не стоит мёртвой (R0-13).
            if (s.think > 0.5f) {
                s.shuffleTimer -= delta
                if (s.shuffleTimer <= 0f) {
                    s.shuffleTimer = MathUtils.random(0.7f, 1.0f)
                    props.shuffle(s.side)
                }
            } else {
                s.shuffleTimer = 0.35f
            }
            if (s.think > 0.3f) {
                s.emberTimer -= delta
                if (s.emberTimer <= 0f) {
                    s.emberTimer = MathUtils.random(0.1f, 0.22f)
                    val space = spaceProvider() ?: continue
                    val f = spot(space, s.side)
                    space.plateToWorld(f.focusX + MathUtils.random(-10f, 10f), f.focusY, p)
                    fx.sparks(p.x, p.y, 1, false, EMBER)
                }
            }
        }
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
        for (s in listOf(ai, you)) drawLight(batch, space, s, parentAlpha)
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
        // Проигравшего не накрываем тёмным пятном (оно наезжало на соседние предметы):
        // свет гаснет здесь, а саму миниатюру приглушает TableProps.
        batch.color = Color.WHITE
    }

    private fun drawLight(batch: Batch, space: TableSpace, s: State, parentAlpha: Float) {
        val f = spot(space, s.side)
        val fig = props.figure(s.side)
        // Свет едет за фигуркой: сдвиг и подъём миниатюры, у упавшей — гаснет.
        val shiftX = (fig?.ox ?: 0f) * space.plateUnit
        val shiftY = -(fig?.oy ?: 0f) * space.plateUnit + (fig?.lift ?: 0f) * space.plateUnit
        // Проигравшая фигурка: свет над ней гаснет (§7).
        val upright = 1f - 0.85f * s.lose
        val unit = space.plateUnit
        val h = (f.baseY - f.topY) * unit
        val t = IdleClock.time
        val breath = 0.5f + 0.5f * MathUtils.sin(t * MathUtils.PI2 / s.period + s.phase)
        // Толчки раздумья: свет кристалла бьётся неровно, как мысль, а не как метроном.
        val beat = 0.5f + 0.35f * MathUtils.sin(t * 9.5f) + 0.15f * MathUtils.sin(t * 23f + 1f)

        // Свет над фигуркой: дыхание покоя + засвет хода + раздумье + вспышка.
        // Вспышка удара — тёплый засвет, а не белый кадр: фигурку продаёт движение (§7).
        val aura = 0.035f + 0.035f * breath + 0.11f * s.turn + 0.12f * s.think + 0.06f * s.ponder +
            0.14f * s.flash + 0.18f * s.win + 0.1f * s.cast
        space.plateToWorld(f.baseX, f.baseY - (f.baseY - f.topY) * 0.55f, p)
        p.add(shiftX, shiftY)
        tint.set(1f, 0.86f, 0.62f, aura.coerceAtMost(0.75f) * upright * parentAlpha)
        batch.color = tint
        batch.draw(art.dot, p.x - h * 0.62f, p.y - h * 0.72f, h * 1.24f, h * 1.44f)

        // Фокус — кристалл или магия в ладони: своя петля мерцания и раздумье.
        val focus = 0.12f + 0.07f * (0.5f + 0.5f * MathUtils.sin(t * MathUtils.PI2 / (s.period * 0.61f) + 1.1f)) +
            s.think * (0.25f + 0.3f * beat) + 0.35f * s.sparkle + 0.3f * s.ponder * MathUtils.sin(s.ponder * MathUtils.PI) +
            0.25f * s.cast
        space.plateToWorld(f.focusX, f.focusY, q)
        q.add(shiftX, shiftY)
        val r = h * (0.16f + 0.1f * s.think + 0.06f * s.sparkle)
        tint.set(1f, 0.95f, 0.85f, focus.coerceAtMost(0.85f) * upright * parentAlpha)
        batch.color = tint
        batch.draw(art.dot, q.x - r, q.y - r, r * 2f, r * 2f)
    }

    private fun Side.opponent() = if (this == Side.AI) Side.YOU else Side.AI

    private companion object {
        val CAST = Color(1f, 0.9f, 0.7f, 0.9f)
        val EMBER = Color(1f, 0.93f, 0.75f, 1f)
        const val FLASH_TIME = 0.25f
        const val PONDER_TIME = 1.4f
        const val CAST_TIME = 0.6f
    }
}
