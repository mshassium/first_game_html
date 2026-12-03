package com.first.game.ui.table

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.Texture
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.scenes.scene2d.utils.ScissorStack
import com.badlogic.gdx.utils.Disposable
import com.first.game.domain.Side

/**
 * Живые предметы стола (pipeline-rules §7, решение Rail 03.12.2026).
 *
 * Фигурки, кубики, миска с крендельками, кружка и блокнот вырезаны из картины
 * клуба в отдельные спрайты (`gdx/tools/props/cut.py`: маска — разница с чистой
 * подложкой, дыры в картине закрыты той же подложкой). Каждый предмет —
 * жёсткая картинка: он подпрыгивает, скользит и поворачивается целиком, тело не
 * гнётся. Тень рисует движок: она лежит на столе и отходит, светлеет и
 * расплывается, когда предмет поднимается.
 *
 * Физика простая и общая для всех: подъём с тяжестью и затухающим отскоком,
 * скольжение с трением, поворот с пружиной. Кубики после толчка остаются там,
 * где докатились (в пределах лотка); остальное пружиной возвращается домой.
 *
 * Координаты — пиксели картины ([ClubPlate], v вниз), в мир их переводит [TableSpace].
 */
class TableProps(
    private val art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    private val fx: TableFx,
) : Actor(), Disposable {

    enum class Kind { FIGURE, DIE, BOWL, CUP, PAD }

    /** Один предмет. [x0],[y0] — левый верхний угол спрайта на картине. */
    class Prop(val name: String, val kind: Kind, val region: TextureRegion, val x0: Float, val y0: Float) {
        val w = region.regionWidth.toFloat()
        val h = region.regionHeight.toFloat()

        /** Точка опоры — середина низа: вокруг неё предмет поворачивается и падает. */
        val baseX = x0 + w / 2f
        val baseY = y0 + h - h * (if (kind == Kind.FIGURE) 0.07f else 0.05f)

        var ox = 0f
        var oy = 0f
        var lift = 0f
        var rot = 0f
        var vx = 0f
        var vy = 0f
        var vl = 0f
        var vr = 0f

        /** Куда пружина тянет поворот (у фигурок всегда 0: на бок они не падают, §7). */
        var rotHome = 0f

        /** Поражение: секунды с начала (−1 — нет). Фигурка качается на краю подставки и оседает. */
        var defeat = -1f

        /** Вертикальное сжатие от низа подставки: «заваливается назад», не меньше 0.85. */
        var squash = 1f

        /** Кубик остаётся там, где докатился, — дом переезжает вместе с ним. */
        var homeX = 0f
        var homeY = 0f
    }

    /** Набор предметов одной картины. Грузится, когда картина впервые нужна. */
    private class PlateSet(val props: List<Prop>, val textures: List<Texture>, val tray: FloatArray)

    private val sets = mutableMapOf<String, PlateSet>()
    private val tint = Color()
    private val p = Vector2()
    private val q = Vector2()
    private val clip = com.badlogic.gdx.math.Rectangle()
    private val scissor = com.badlogic.gdx.math.Rectangle()

    /** Кофе рисуется сразу после кружки и едет вместе с ней. */
    var coffee: Coffee? = null

    /** Насколько сторона «думает» (0..1) — фигурка покачивается, пока противник выбирает. */
    var thinking: (Side) -> Float = { 0f }

    private var clock = MathUtils.random(10f)

    private fun current(): PlateSet? {
        val space = spaceProvider() ?: return null
        val plate = space.plate
        return sets.getOrPut(plate.texture) { load(plate) }
    }

    fun prop(name: String): Prop? = current()?.props?.firstOrNull { it.name == name }

    fun figure(side: Side): Prop? = prop(if (side == Side.AI) "fig_ai" else "fig_you")

    private fun load(plate: ClubPlate): PlateSet {
        val folder = if (plate.portrait) "portrait" else "landscape"
        val layout = if (plate.portrait) SPOTS_PORTRAIT else SPOTS_LANDSCAPE
        val textures = mutableListOf<Texture>()
        val props = layout.mapNotNull { (name, corner) ->
            val handle = Gdx.files.internal("props/$folder/$name.png")
            if (!handle.exists()) return@mapNotNull null
            val texture = Texture(handle).apply { setFilter(Texture.TextureFilter.Linear, Texture.TextureFilter.Linear) }
            textures += texture
            val kind = when {
                name.startsWith("fig") -> Kind.FIGURE
                name.startsWith("die") -> Kind.DIE
                name == "bowl" -> Kind.BOWL
                name == "cup" -> Kind.CUP
                else -> Kind.PAD
            }
            Prop(name, kind, TextureRegion(texture), corner.first, corner.second)
        }
        // Дальние раньше: девочка заслоняет подставку волшебника, а не наоборот.
        return PlateSet(props.sortedBy { it.baseY }, textures, if (plate.portrait) TRAY_PORTRAIT else TRAY_LANDSCAPE)
    }

    // ------------------------------------------------------------ реакции

    /**
     * Волна удара по столу дошла до предметов (сила 0..2): кубики подпрыгивают и
     * раскатываются, крендельки подскакивают и сыплют крошку, кружка вздрагивает,
     * фигурки подскакивают на подставках. Сила по месту не меняется — стол один.
     */
    fun jolt(strength: Float) {
        val set = current() ?: return
        if (strength < 0.3f) return
        val s = strength.coerceAtMost(2f)
        for (prop in set.props) {
            when (prop.kind) {
                // Скорости подобраны так, чтобы подскок был виден на раскадровке 15 к/с:
                // 2–5 тайлов в воздухе и сдвиг в несколько пикселей тайла (круг 2, A4/A10).
                Kind.DIE -> {
                    prop.vl += MathUtils.random(130f, 230f) * s
                    val a = MathUtils.random(MathUtils.PI2)
                    val speed = MathUtils.random(15f, 40f) * s
                    prop.vx += MathUtils.cos(a) * speed
                    prop.vy += MathUtils.sin(a) * speed * 0.7f
                    prop.vr += MathUtils.random(-260f, 260f) * s
                }
                Kind.BOWL -> {
                    prop.vl += 150f * s
                    prop.vr += MathUtils.random(-14f, 14f) * s
                    if (s >= 0.8f) crumbs(prop, (s * 8f).toInt())
                }
                Kind.CUP -> {
                    prop.vl += 120f * s
                    prop.vr += MathUtils.random(-8f, 8f) * s
                    coffee?.shake(s)
                }
                Kind.PAD -> {
                    prop.vx += MathUtils.random(-14f, 14f) * s
                    prop.vr += MathUtils.random(-6f, 6f) * s
                }
                Kind.FIGURE -> {
                    if (prop.defeat >= 0f) continue
                    prop.vl += 95f * s
                    prop.vr += (if (MathUtils.randomBoolean()) 1f else -1f) * MathUtils.random(18f, 30f) * s
                }
            }
        }
    }

    /**
     * По стороне ударили: фигурка вздрагивает — отскок вверх (~18 px картины,
     * 0.4 с в воздухе), крен от удара ~7° и отъезд назад, потом качается на
     * подставке ещё ~1 с. На раскадровке это 5–6 тайлов подряд (круг 2, A8).
     */
    fun flinch(side: Side) {
        val f = figure(side) ?: return
        if (f.defeat >= 0f) return
        f.vl = maxOf(f.vl, 0f) + 190f
        // Удар приходит с коврика (справа от обеих фигурок): верх отклоняется прочь, влево.
        f.vr += 62f
        f.vx += -60f
    }

    /** Сторона разыграла карту: подскок на подставке (~25 px, 0.45 с) с лёгким креном. */
    fun hop(side: Side, power: Float = 1f) {
        val f = figure(side) ?: return
        if (f.defeat >= 0f) return
        f.vl = maxOf(f.vl, 0f) + 225f * power
        f.vr += (if (MathUtils.randomBoolean()) 1f else -1f) * 24f * power
    }

    /** Ход перешёл к стороне: фигурка встаёт «смирно» — подскок с поворотом к столу. */
    fun attention(side: Side) {
        val f = figure(side) ?: return
        if (f.defeat >= 0f) return
        f.vl = maxOf(f.vl, 0f) + 160f
        f.vr += if (side == Side.AI) -30f else 30f
    }

    /** Сторона думает: фигурка переминается — маленький подскок с покачиванием. */
    fun shuffle(side: Side) {
        val f = figure(side) ?: return
        if (f.defeat >= 0f || f.lift > 0f) return
        f.vl += 120f
        f.vr += MathUtils.random(-22f, 22f)
    }

    /**
     * Финал: победитель подпрыгивает. Проигравшая фигурка на бок не падает (Rail
     * 03.12, §7): она качается на краю подставки, оседает с наклоном до 5° и чуть
     * заваливается назад — вертикальное сжатие до 13 % от низа подставки. Пыль у
     * подставки, свет над ней гаснет ([Figurines]). Так и стоит до выхода — след финала.
     */
    fun finale(winner: Side?) {
        if (winner == null) return
        val loser = if (winner == Side.AI) Side.YOU else Side.AI
        figure(winner)?.let { it.vl += 240f; it.vr += 30f }
        figure(loser)?.let {
            it.defeat = 0f
            it.vx = 0f; it.vy = 0f; it.vr = 0f
            fallThud(it)
        }
    }

    /** Новая партия: всё стоит на местах. */
    fun reset() {
        for (set in sets.values) for (prop in set.props) {
            prop.ox = 0f; prop.oy = 0f; prop.lift = 0f; prop.rot = 0f
            prop.vx = 0f; prop.vy = 0f; prop.vl = 0f; prop.vr = 0f
            prop.rotHome = 0f; prop.homeX = 0f; prop.homeY = 0f
            prop.defeat = -1f; prop.squash = 1f
        }
    }

    /** Мелочь покоя: один кубик сам перекатывается на полграни. */
    fun idleDie() {
        val dice = current()?.props?.filter { it.kind == Kind.DIE }.orEmpty()
        if (dice.isEmpty()) return
        val d = dice[MathUtils.random(dice.size - 1)]
        d.vl += 45f
        d.vx += MathUtils.random(-30f, 30f)
        d.vy += MathUtils.random(-20f, 20f)
        d.vr += MathUtils.random(-120f, 120f)
    }

    /** Мелочь покоя: из миски падает кренделёк-крошка, миска чуть качнулась. */
    fun idleBowl() {
        val bowl = prop("bowl") ?: return
        bowl.vr += MathUtils.random(-6f, 6f)
        crumbs(bowl, 2)
    }

    /** Акцент покоя: фигурка переминается — маленький подскок и покачивание. */
    fun idleFigure(side: Side) {
        val f = figure(side) ?: return
        if (f.defeat >= 0f) return
        f.vl += 90f
        f.vr += MathUtils.random(-26f, 26f)
    }

    private fun crumbs(prop: Prop, count: Int) {
        val space = spaceProvider() ?: return
        space.plateToWorld(prop.baseX + prop.ox, prop.y0 + prop.h * 0.3f + prop.oy, p)
        fx.debris(p.x, p.y, TableFx.Debris.CRUMBS, count, 0f, 1f, 1.4f)
    }

    // ------------------------------------------------------------ физика

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        coffee?.act(delta)
        val set = current() ?: return
        val dt = delta.coerceAtMost(1f / 30f)
        for (prop in set.props) step(prop, dt, set.tray)
        // Несколько проходов: кубики расталкиваются, но стенки ящика главнее.
        repeat(3) {
            separateDice(set.props)
            for (prop in set.props) if (prop.kind == Kind.DIE) keepInTray(prop, set.tray)
        }
    }

    /** Кубики не проходят друг сквозь друга: столкнулись — расталкиваются и отскакивают. */
    private fun separateDice(props: List<Prop>) {
        val dice = props.filter { it.kind == Kind.DIE }
        for (i in dice.indices) for (j in i + 1 until dice.size) {
            val a = dice[i]
            val b = dice[j]
            val dx = (b.baseX + b.ox) - (a.baseX + a.ox)
            val dy = ((b.baseY + b.oy) - (a.baseY + a.oy)) * 1.25f
            val min = (a.w + b.w) * 0.47f
            val d2 = dx * dx + dy * dy
            if (d2 >= min * min || d2 < 1e-4f) continue
            val d = kotlin.math.sqrt(d2)
            val push = (min - d) / 2f
            val nx = dx / d
            val ny = dy / d / 1.25f
            a.ox -= nx * push; a.oy -= ny * push
            b.ox += nx * push; b.oy += ny * push
            val rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
            if (rel < 0f) {
                a.vx += nx * rel * 0.8f; a.vy += ny * rel * 0.8f
                b.vx -= nx * rel * 0.8f; b.vy -= ny * rel * 0.8f
            }
        }
    }

    private fun step(prop: Prop, dt: Float, tray: FloatArray) {
        // Подъём: тяжесть и отскок, который быстро гаснет.
        // Миниатюра чуть «легче» кубика: подскок держится в воздухе дольше и читается.
        prop.vl -= (if (prop.kind == Kind.FIGURE) FIG_GRAVITY else GRAVITY) * dt
        prop.lift += prop.vl * dt
        if (prop.lift <= 0f) {
            prop.lift = 0f
            prop.vl = if (prop.vl < -60f) -prop.vl * BOUNCE[prop.kind.ordinal] else 0f
            // На столе трение гасит скольжение.
            val friction = kotlin.math.exp(-dt * (if (prop.kind == Kind.DIE) 4.5f else 9f))
            prop.vx *= friction
            prop.vy *= friction
        }
        prop.ox += prop.vx * dt
        prop.oy += prop.vy * dt
        if (prop.kind == Kind.DIE) {
            keepInTray(prop, tray)
            // Катится — значит вертится; остановился — грань легла, поворот замер.
            prop.vr *= kotlin.math.exp(-dt * (if (prop.lift > 0f) 0.8f else 3.5f))
            prop.rot += prop.vr * dt
            // Медленно разъезжаться с соседями было бы шумом: только мягкая тяга к дому, если ушёл далеко.
            val dx = prop.ox - prop.homeX
            val dy = prop.oy - prop.homeY
            // Ушёл далеко от своего места — на столе неспешно докатывается обратно,
            // чтобы удары подряд не сбивали все кубики к одной стенке.
            if (prop.lift <= 0f && dx * dx + dy * dy > 22f * 22f) {
                prop.vx += (-dx * 1.4f - prop.vx) * (dt * 4f).coerceAtMost(1f)
                prop.vy += (-dy * 1.4f - prop.vy) * (dt * 4f).coerceAtMost(1f)
            }
            return
        }
        if (prop.defeat >= 0f) {
            defeatPose(prop, dt)
            return
        }
        // Остальное пружиной возвращается домой.
        val k = SPRING[prop.kind.ordinal]
        val damp = 2f * kotlin.math.sqrt(k) * 0.55f
        prop.vx += (-k * prop.ox - damp * prop.vx) * dt
        prop.vy += (-k * prop.oy - damp * prop.vy) * dt
        var rk = k * 1.4f
        // Фигурка на подставке качается дольше: мягкая пружина и слабое затухание
        // (период ~0.8 с, за секунду амплитуда падает в 4 раза) — качание видно на 5 к/с.
        var rdamp = damp * 0.9f
        if (prop.kind == Kind.FIGURE) { rk = FIG_ROCK_K; rdamp = FIG_ROCK_DAMP }
        val target = prop.rotHome + if (prop.kind == Kind.FIGURE && prop.rotHome == 0f) rock(prop) else 0f
        if (prop.rotHome != 0f) rk = 30f
        prop.vr += (-rk * (prop.rot - target) - rdamp * prop.vr) * dt
        prop.rot += prop.vr * dt
    }

    /**
     * Кубик остаётся на бархате ящика (замечание Rail): круг вокруг середины кубика
     * держится внутри многоугольника дна — внутреннего контура стенок в перспективе
     * картины. Наехал на стенку — выталкивается обратно, скорость отражается от неё
     * с потерей половины, тень (она у основания) тоже не уходит за стенку.
     */
    private fun keepInTray(prop: Prop, tray: FloatArray) {
        val n = tray.size / 2
        var cxSum = 0f
        var cySum = 0f
        for (i in 0 until n) { cxSum += tray[i * 2]; cySum += tray[i * 2 + 1] }
        val mx = cxSum / n
        val my = cySum / n
        val r = prop.w * 0.4f
        repeat(2) {
            for (i in 0 until n) {
                val ax = tray[i * 2]
                val ay = tray[i * 2 + 1]
                val bx = tray[((i + 1) % n) * 2]
                val by = tray[((i + 1) % n) * 2 + 1]
                var nx = -(by - ay)
                var ny = bx - ax
                val len = kotlin.math.sqrt(nx * nx + ny * ny)
                if (len < 1e-3f) continue
                nx /= len; ny /= len
                // Нормаль — внутрь ящика, к середине дна.
                if ((mx - ax) * nx + (my - ay) * ny < 0f) { nx = -nx; ny = -ny }
                // Две проверки: круг вокруг середины кубика (дальние стенки — он не
                // залезает на борт) и точка опоры с запасом (ближние стенки — низ
                // кубика и его тень не ложатся на борт).
                val cx = prop.baseX + prop.ox
                val cy = prop.baseY + prop.oy - prop.h * 0.4f
                val d1 = (cx - ax) * nx + (cy - ay) * ny - r
                val d2 = (prop.baseX + prop.ox - ax) * nx + (prop.baseY + prop.oy + prop.h * 0.05f - ay) * ny - prop.w * 0.3f
                val d = minOf(d1, d2)
                if (d < 0f) {
                    prop.ox -= nx * d
                    prop.oy -= ny * d
                    val vn = prop.vx * nx + prop.vy * ny
                    if (vn < 0f) {
                        prop.vx -= 1.5f * vn * nx
                        prop.vy -= 1.5f * vn * ny
                        prop.vr = -prop.vr * 0.6f
                    }
                }
            }
        }
    }

    /** Покачивание фигурки, пока её сторона думает: с ноги на ногу. */
    private fun rock(prop: Prop): Float {
        val side = if (prop.name == "fig_ai") Side.AI else Side.YOU
        val t = thinking(side)
        return if (t <= 0f) 0f else t * 5f * MathUtils.sin(clock * 3.6f)
    }

    /** Пыль у подставки: фигурка оседает. */
    private fun fallThud(prop: Prop) {
        val space = spaceProvider() ?: return
        space.plateToWorld(prop.baseX + prop.ox, prop.baseY + prop.oy, p)
        fx.dustCloud(p.x, p.y, prop.w * 0.9f * space.plateUnit)
    }

    /**
     * Поза поражения (§7): удар финала толкает фигурку — 0–1.6 с она качается на
     * краю подставки (±6°, период ~0.7 с, медленное затухание: на раскадровке 5 к/с
     * это 6–8 разных наклонов), с 1.2 с оседает за 0.7 с к наклону 4° и сжатию 0.86
     * от низа подставки (≤10° и ≤15 %), второй клуб пыли при оседании.
     * Подъёма нет, фигурка не сдвигается; рисуется она в рамке исходного контура
     * ([draw]), поэтому никогда не выходит за него и не наезжает на соседей.
     */
    private fun defeatPose(prop: Prop, dt: Float) {
        val before = prop.defeat
        prop.defeat += dt
        val t = prop.defeat
        prop.lift = 0f; prop.vl = 0f
        prop.ox *= kotlin.math.exp(-dt * 8f)
        prop.oy *= kotlin.math.exp(-dt * 8f)
        // Клонится к коврику (вправо): там у обеих фигурок больше места в своём контуре.
        val lean = -1f
        val settle = Interpolation.smooth.apply(((t - 1.2f) / 0.7f).coerceIn(0f, 1f))
        val rock = DEFEAT_ROCK * kotlin.math.exp(-t * 0.9f) * MathUtils.sin(t * 9f) * (1f - settle)
        prop.rot = lean * (rock + DEFEAT_TILT * settle)
        prop.squash = 1f - DEFEAT_SQUASH * settle
        if (before < 1.6f && t >= 1.6f) fallThud(prop)
    }

    // ------------------------------------------------------------ рисование

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val set = current() ?: return
        val unit = space.plateUnit
        // Сначала все тени: они лежат на столе под любым предметом.
        for (prop in set.props) drawShadow(batch, space, prop, unit, parentAlpha)
        for (prop in set.props) {
            space.plateToWorld(prop.baseX + prop.ox, prop.baseY + prop.oy, p)
            val w = prop.w * unit
            val h = prop.h * unit
            val pivotY = (prop.y0 + prop.h - prop.baseY) * unit
            val x = p.x - w / 2f
            val y = p.y - pivotY + prop.lift * unit
            // Проигравшая фигурка темнеет до ×0.7 (07 W-04) — только она сама, без дымки вокруг.
            val dim = if (prop.defeat >= 0f) 1f - 0.35f * (prop.defeat / 1.8f).coerceAtMost(1f) else 1f
            tint.set(dim, dim * 0.97f, dim * 0.94f, parentAlpha)
            batch.color = tint
            // Поворот и сжатие — вокруг точки опоры у низа подставки.
            if (prop.defeat >= 0f && stage != null) {
                // Поражение: фигурка в рамке своего исходного места на картине (§7).
                space.plateToWorld(prop.x0, prop.y0 + prop.h, q)
                // Рамка — контур на картине плюс 4 % ширины с боков: при качании ±6°
                // посох и ладони не обрезаются, а к соседям фигурка не наезжает.
                clip.set(q.x - w * 0.04f, q.y, w * 1.08f, h)
                batch.flush()
                ScissorStack.calculateScissors(stage.camera, batch.transformMatrix, clip, scissor)
                if (ScissorStack.pushScissors(scissor)) {
                    batch.draw(prop.region, x, y, w / 2f, pivotY, w, h, 1f, prop.squash, prop.rot)
                    batch.flush()
                    ScissorStack.popScissors()
                }
            } else {
                batch.draw(prop.region, x, y, w / 2f, pivotY, w, h, 1f, prop.squash, prop.rot)
            }
            if (prop.kind == Kind.CUP) coffee?.drawOn(batch, parentAlpha, prop)
        }
        batch.color = Color.WHITE
    }

    private fun drawShadow(batch: Batch, space: TableSpace, prop: Prop, unit: Float, parentAlpha: Float) {
        val up = prop.lift
        // Свет картины — сверху справа: тень лежит чуть левее и ниже основания.
        val sw = prop.w * SHADOW_W[prop.kind.ordinal] * (1f + up * 0.004f)
        val sh = sw * SHADOW_H[prop.kind.ordinal]
        val sx = prop.baseX + prop.ox - prop.w * 0.06f - up * 0.25f
        val sy = prop.baseY + prop.oy - sh * 0.18f + up * 0.12f
        space.plateToWorld(sx, sy, p)
        val a = SHADOW_A * (1f / (1f + up * 0.02f)) * parentAlpha
        tint.set(0.16f, 0.08f, 0.03f, a)
        batch.color = tint
        batch.draw(art.roundShadow, p.x - sw * unit / 2f, p.y - sh * unit / 2f, sw * unit, sh * unit)
    }

    override fun dispose() {
        for (set in sets.values) set.textures.forEach { it.dispose() }
        sets.clear()
    }

    private companion object {
        const val GRAVITY = 1400f
        const val FIG_GRAVITY = 1050f
        const val FIG_ROCK_K = 60f
        const val FIG_ROCK_DAMP = 2.6f
        const val DEFEAT_TILT = 4f
        const val DEFEAT_ROCK = 6f
        const val DEFEAT_SQUASH = 0.14f
        const val SHADOW_A = 0.5f

        /** Отскок, пружина возврата, размеры тени — по [Kind]: FIGURE, DIE, BOWL, CUP, PAD. */
        val BOUNCE = floatArrayOf(0.22f, 0.38f, 0.2f, 0.15f, 0f)
        val SPRING = floatArrayOf(60f, 0f, 70f, 90f, 40f)
        val SHADOW_W = floatArrayOf(0.92f, 0.95f, 0.98f, 0.9f, 1.0f)
        val SHADOW_H = floatArrayOf(0.36f, 0.42f, 0.32f, 0.34f, 0.22f)

        /**
         * Дно ящика с кубиками — выпуклый многоугольник по фиолетовому бархату
         * (внутренний контур стенок), пиксели картины x, y по очереди. Измерен по
         * цвету бархата на залатанной картине; левый край картины — граница кадра.
         */
        val TRAY_LANDSCAPE = floatArrayOf(60f, 623f, 240f, 701f, 128f, 832f, 34f, 780f, 34f, 670f)
        // В портрете низ ящика уходит за край кадра: нижние вершины подняты, чтобы
        // кубик не прятался под нижней кромкой экрана.
        val TRAY_PORTRAIT = floatArrayOf(86f, 2322f, 427f, 2472f, 236f, 2690f, 30f, 2606f, 30f, 2395f)

        /** Где каждый спрайт лежал на картине: левый верхний угол (конфиги в `gdx/tools/props`). */
        val SPOTS_LANDSCAPE: List<Pair<String, Pair<Float, Float>>> = listOf(
            "fig_ai" to (103f to 115f), "fig_you" to (41f to 347f),
            "cup" to (1167f to 655f), "bowl" to (1316f to 623f), "notepad" to (840f to 667f),
            "die_blue" to (39f to 622f), "die_green" to (115f to 648f), "die_purple" to (15f to 688f),
            "die_red" to (84f to 701f), "die_yellow" to (157f to 692f), "die_green2" to (97f to 756f),
        )
        val SPOTS_PORTRAIT: List<Pair<String, Pair<Float, Float>>> = listOf(
            "fig_ai" to (47f to 530f), "fig_you" to (45f to 1469f),
            "cup" to (1272f to 1893f), "bowl" to (1180f to 2347f), "notepad" to (641f to 2521f),
            "die_blue" to (56f to 2327f), "die_green" to (190f to 2375f), "die_purple" to (13f to 2447f),
            "die_red" to (133f to 2472f), "die_yellow" to (266f to 2456f), "die_green2" to (166f to 2575f),
        )
    }
}
