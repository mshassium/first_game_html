package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.math.Interpolation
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
class TableFx(
    private val art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    /** Спрайты эффектов из vfx.atlas (звезда, кольцо, мазок, трещина, дым): белое по чёрному. */
    private val vfx: (String) -> com.badlogic.gdx.graphics.g2d.TextureRegion? = { null },
) : Actor() {

    private class Particle(
        var x: Float, var y: Float, var vx: Float, var vy: Float,
        var life: Float, var age: Float, var size: Float,
        val kind: Kind, val color: Color, var spin: Float, var angle: Float,
        /** Конфетти-след: на этой высоте мира бумажка ложится на стол и остаётся (W-05). */
        val restY: Float = Float.NaN,
    )

    private enum class Kind { DUST, PAPER, MOTE, STEAM, SMOKE, SPARK, FLASH, STREAK, SHARD, FALL }

    /**
     * Спрайт удара из vfx.atlas в координатах мира: звезда-знак, кольцо, мазок
     * вдоль пути, трещина, дымок. Живёт по своей кривой ([Mode]) и гаснет сам.
     */
    private class Sprite(
        val region: com.badlogic.gdx.graphics.g2d.TextureRegion,
        val x: Float, val y: Float, val w: Float, val h: Float, val rotation: Float,
        val life: Float, val mode: Mode, val color: Color, val additive: Boolean,
        var age: Float = 0f,
    )

    /**
     * POP — поп с перелётом (0.4 → 1.3 → 1 за 0.18 с), держится, гаснет за 0.35 с;
     * RING — расходится от 0.3 до 1.6; SMEAR — мазок, тает сразу; PUFF — дымок
     * растёт и тает; HOLD — постоянный размер, гаснет в конце; AIM — прицельная
     * линия из звеньев, растёт от источника за 0.3 с.
     */
    private enum class Mode { POP, RING, SMEAR, PUFF, HOLD, AIM }

    private val sprites = ArrayList<Sprite>()

    private val particles = ArrayList<Particle>()
    private val tint = Color()
    private var clock = 0f
    private var moteTimer = 0f
    private var steamTimer = 0f

    /** Текущая амплитуда тряски в единицах мира; экран сдвигает камеру на неё. */
    var jolt: Float = 0f
        private set

    /**
     * Тряска — направленный толчок, а не шум (скилл, 04 §5): смещение идёт вдоль
     * направления удара и затухает колебанием `cos(2π·f·t)`. По умолчанию — вниз,
     * как от предмета, упавшего на стол.
     */
    private var shakeDirX = 0f
    private var shakeDirY = -1f
    private var shakeClock = 0f
    val shakeX: Float get() = if (jolt > 0f) shakeDirX * jolt * riseK() * MathUtils.cos(MathUtils.PI2 * shakeHz * shakeClock) else 0f
    val shakeY: Float get() = if (jolt > 0f) shakeDirY * jolt * riseK() * MathUtils.cos(MathUtils.PI2 * shakeHz * shakeClock) else 0f

    /**
     * Нарастание толчка: стол не телепортируется за кадр, а уезжает за [shakeRise]
     * секунд (3 кадра) — на раскадровке видно движение, а не скачок.
     */
    private var shakeRise = 0f
    private fun riseK(): Float = if (shakeRise <= 0f) 1f else Interpolation.pow2Out.apply((shakeClock / shakeRise).coerceAtMost(1f))

    /** Наклон стола при толчке L3–L4, градусы (04 §5): та же огибающая, что у сдвига. */
    private var tiltAmp = 0f
    val tilt: Float get() = if (jolt > 0f && jolt0 > 0f) tiltAmp * (jolt / jolt0) * MathUtils.sin(MathUtils.PI2 * shakeHz * shakeClock) else 0f
    private var jolt0 = 0f

    /** Частота и затухание текущего толчка: мелкий стук — частый, толчок удара — медленный. */
    private var shakeHz = SHAKE_HZ
    private var shakeDecay = 9f

    private fun kick(
        amplitude: Float, dirX: Float = 0f, dirY: Float = -1f, tiltDeg: Float = 0f,
        hz: Float = SHAKE_HZ, decay: Float = 9f, rise: Float = 0f,
    ) {
        if (amplitude < jolt) return
        shakeRise = rise
        shakeHz = hz
        shakeDecay = decay
        tiltAmp = tiltDeg
        jolt0 = amplitude
        val len = kotlin.math.sqrt(dirX * dirX + dirY * dirY).coerceAtLeast(1e-3f)
        shakeDirX = dirX / len
        shakeDirY = dirY / len
        shakeClock = 0f
        jolt = amplitude
    }

    /**
     * Направленный толчок стола (L2 и выше): кража, капкан, запрет. [dirX], [dirY] —
     * куда ударило (в мире); амплитуда в единицах мира.
     */
    fun shove(dirX: Float, dirY: Float, amplitude: Float = 6f, tiltDeg: Float = 0f) =
        // Толчок удара — стол уезжает вдоль удара за 50 мс, возвращается с перехлёстом
        // и затухает (≈1.9 Гц, τ≈0.28 с). Так толчок держится 0.4–0.5 с: на раскадровке
        // 15 к/с это 5–7 тайлов со сдвигом кадра, а не один кадр шума (круг 2, A4).
        kick(amplitude, dirX, dirY, tiltDeg, SHOVE_HZ, 3.6f, SHOVE_RISE)

    // ---------------------------------------------------------------- язык удара

    /** Вспышка лампы клуба после удара: 0..1, гаснет сама; пятно света качается. */
    private var lampFlare = 0f
    private var lampSway = 0f
    private var swayClock = 0f

    /** Лампы вспыхивают и качаются; после тяжёлого удара сверху сыплется пыль. */
    fun lampsJolt(strength: Float, dust: Int = 0) {
        lampFlare = maxOf(lampFlare, strength.coerceIn(0f, 1f))
        lampSway = maxOf(lampSway, 26f * strength)
        swayClock = 0f
        val space = spaceProvider() ?: return
        repeat(dust) {
            val (lx, ly) = space.plate.lamps[MathUtils.random(space.plate.lamps.size - 1)]
            val c = space.plateToWorld(lx + MathUtils.random(-160f, 160f), ly + MathUtils.random(60f, 200f))
            particles += Particle(
                c.x, c.y, MathUtils.random(-8f, 8f), MathUtils.random(-70f, -30f),
                MathUtils.random(1.4f, 2.2f), 0f, MathUtils.random(1.6f, 2.8f), Kind.FALL, MOTE, MathUtils.random(6f), 0f,
            )
        }
    }

    /** Акцент покоя: лампу тронул сквозняк — пятно света плавно качнулось, без вспышки. */
    fun lampSwing(amount: Float) {
        lampSway = maxOf(lampSway, amount)
        swayClock = 0f
    }

    /** Тёплый засвет ламп без качания и пыли: начало хода игрока. */
    fun lampsGlow(strength: Float) {
        lampFlare = maxOf(lampFlare, strength.coerceIn(0f, 1f))
    }

    /** Мелочь покоя: над кружкой поднялся клуб пара погуще. */
    fun steamPuff() {
        val space = spaceProvider() ?: return
        repeat(4) {
            val c = space.plateToWorld(space.plate.steam.first + MathUtils.random(-14f, 14f), space.plate.steam.second)
            particles += Particle(
                c.x, c.y, MathUtils.random(-4f, 4f), MathUtils.random(22f, 34f),
                MathUtils.random(2.4f, 3.4f), 0f, MathUtils.random(8f, 12f), Kind.STEAM, STEAM_THICK, MathUtils.random(6f), 0f,
            )
        }
    }

    /** Мелочь покоя: пылинка в луче лампы вспыхнула, поймав свет. */
    fun moteGlint() {
        val space = spaceProvider() ?: return
        val lamps = space.plate.lamps
        val (lx, ly) = lamps[MathUtils.random(lamps.size - 1)]
        val c = space.plateToWorld(lx + MathUtils.random(-110f, 110f), ly + MathUtils.random(80f, 300f))
        particles += Particle(
            c.x, c.y, MathUtils.random(-3f, 3f), MathUtils.random(-6f, -2f),
            1.1f, 0f, MathUtils.random(3f, 4.2f), Kind.MOTE, MOTE, MathUtils.random(6f), 0f,
        )
    }

    /** Знак-звезда в точке контакта: поп с перелётом, держится [hold] секунд. */
    fun star(x: Float, y: Float, size: Float, color: Color = STAR, hold: Float = 0.25f) =
        sprite("fx_burst_star", x, y, size, size, MathUtils.random(-12f, 12f), hold + 0.53f, Mode.POP, color, true)

    /**
     * Силуэт исхода в точке контакта (pipeline-rules §3): у каждого исхода свой —
     * когти у кражи, цепь у блока, трещина у пробитого блока. Поп с перелётом,
     * держится [hold] секунд; на раскадровке 15 к/с исходы отличаются формой.
     */
    fun signature(name: String, x: Float, y: Float, w: Float, h: Float, rotation: Float, hold: Float, color: Color = Color.WHITE) =
        sprite(name, x, y, w, h, rotation, hold + 0.53f, Mode.POP, color, true)

    /** Кольцо ударной волны, расходится от точки. */
    fun ring(x: Float, y: Float, size: Float, color: Color = Color.WHITE, life: Float = 0.4f) =
        sprite("fx_shockwave", x, y, size, size * 0.62f, 0f, life, Mode.RING, color, true)

    /** Мазок вдоль пути удара: светлая полоса от [x1],[y1] к [x2],[y2], тает за [life]. */
    fun smear(x1: Float, y1: Float, x2: Float, y2: Float, width: Float, color: Color = Color.WHITE, life: Float = 0.15f) {
        val dx = x2 - x1
        val dy = y2 - y1
        val len = kotlin.math.sqrt(dx * dx + dy * dy)
        if (len < 4f) return
        // Лучик в атласе вертикальный: поворачиваем так, чтобы он лёг вдоль пути.
        val angle = MathUtils.atan2(dy, dx) * MathUtils.radiansToDegrees - 90f
        sprite("fx_lightray", (x1 + x2) / 2f, (y1 + y2) / 2f, width, len * 1.1f, angle, life, Mode.SMEAR, color, true)
    }

    /** Прицельная линия намерения (04 §3): звенья от источника к цели, держится [life]. */
    fun aim(x1: Float, y1: Float, x2: Float, y2: Float, life: Float, color: Color = AIM_RED, ringSize: Float = 110f) {
        val dx = x2 - x1
        val dy = y2 - y1
        val len = kotlin.math.sqrt(dx * dx + dy * dy)
        val angle = MathUtils.atan2(dy, dx) * MathUtils.radiansToDegrees
        sprites += Sprite(art.dot, x1, y1, len, 9f, angle, life, Mode.AIM, Color(color), false)
        // Кольцо-прицел на цели: медленно вращается, пока линия держится.
        sprite("fx_ring_rune", x2, y2, ringSize, ringSize * 0.63f, 0f, life, Mode.HOLD, AIM_RING, true)
        sprite("fx_ring_rune", x2, y2, ringSize, ringSize * 0.63f, 0f, life, Mode.HOLD, AIM_RING, true)
    }

    /**
     * След поражения у подставки проигравшего (07 W-05): тёмная вмятина-пыль на столе
     * и трещина дерева; держится до выхода из партии.
     */
    fun baseCrack(x: Float, y: Float, size: Float) {
        sprites += Sprite(art.roundShadow, x, y, size * 1.45f, size * 0.5f, 0f, 1e6f, Mode.HOLD, Color(0.12f, 0.07f, 0.03f, 0.75f), false)
        sprites += Sprite(art.roundShadow, x - size * 0.2f, y - size * 0.05f, size * 0.7f, size * 0.26f, 8f, 1e6f, Mode.HOLD, Color(0.1f, 0.06f, 0.02f, 0.7f), false)
        sprite("fx_crack", x + size * 0.18f, y - size * 0.04f, size * 0.5f, size * 0.36f, -72f, 1e6f, Mode.HOLD, Color(0.13f, 0.08f, 0.04f, 0.85f), false)
        sprite("fx_crack", x - size * 0.22f, y - size * 0.02f, size * 0.38f, size * 0.3f, 64f, 1e6f, Mode.HOLD, Color(0.13f, 0.08f, 0.04f, 0.7f), false)
    }

    /** Трещина поверх предмета (замок): поп без перелёта, держится [life]. */
    fun crack(x: Float, y: Float, size: Float, life: Float) =
        sprite("fx_crack", x, y, size * 0.8f, size, MathUtils.random(-20f, 20f), life, Mode.HOLD, CRACK, true)

    /**
     * След на столе (pipeline §7): пятно, которое держится [life] и гаснет. Подпалина
     * с пеплом — там, где сгорела карта; иней — там, где карта упёрлась в замок.
     * Пятно лежит на столе (мягкий диск, сплюснутый перспективой), без надписей.
     */
    fun scorch(x: Float, y: Float, size: Float, life: Float, frost: Boolean = false) {
        val color = if (frost) FROST else SCORCH
        sprites += Sprite(art.roundShadow, x, y, size, size * 0.62f, MathUtils.random(-12f, 12f), life, Mode.HOLD, Color(color), false)
        // Второе пятно поменьше и плотнее, со сдвигом — край неровный, как у настоящей подпалины.
        sprites += Sprite(
            art.roundShadow, x + size * MathUtils.random(-0.12f, 0.12f), y + size * MathUtils.random(-0.06f, 0.06f),
            size * 0.6f, size * 0.36f, MathUtils.random(-30f, 30f), life, Mode.HOLD, Color(color).also { it.a *= 0.8f }, false,
        )
        if (!frost) {
            // Тлеющие угольки по краю пятна гаснут вместе с ним.
            repeat(5) {
                val a = MathUtils.random(MathUtils.PI2)
                val r = MathUtils.random(0.08f, 0.38f)
                sprite("fx_ember", x + MathUtils.cos(a) * size * r, y + MathUtils.sin(a) * size * r * 0.55f,
                    size * 0.16f, size * 0.16f, 0f, life * MathUtils.random(0.5f, 0.9f), Mode.HOLD, EMBER_GLOW, true)
            }
        }
    }

    /** Дымок «пшик»: промах, пустой сброс. */
    fun smokePuff(x: Float, y: Float, size: Float, color: Color = SMOKE_PUFF, life: Float = 1.1f) {
        sprite("fx_smoke_puff", x, y, size, size * 0.9f, MathUtils.random(360f), life, Mode.PUFF, color, false)
        puff(x, y)
    }

    /** Белая вспышка в точке контакта, ≤0.12 с (04 §2). */
    fun flash(x: Float, y: Float, size: Float, color: Color = FLASH) {
        particles += Particle(x, y, 0f, 0f, FLASH_LIFE, 0f, size, Kind.FLASH, color, 0f, 0f)
    }

    /**
     * Осколки по типу события (pipeline-rules §2): искры — вытянутые штрихи по
     * скорости, веером вдоль [dirX],[dirY] (каждый раз в чуть другую сторону);
     * обломки — щепки, лёд, крошка — кувыркаются и падают.
     */
    fun debris(x: Float, y: Float, kind: Debris, count: Int, dirX: Float = 0f, dirY: Float = 1f, spread: Float = 1.3f) {
        val base = MathUtils.atan2(dirY, dirX) + MathUtils.random(-0.25f, 0.25f)
        repeat(count) {
            val a = base + MathUtils.random(-spread, spread)
            when (kind) {
                Debris.SPARKS_WHITE, Debris.SPARKS_GOLD, Debris.SPARKS_RED, Debris.SPARKS_ICE -> {
                    val speed = MathUtils.random(220f, 460f)
                    particles += Particle(
                        x, y, MathUtils.cos(a) * speed, MathUtils.sin(a) * speed,
                        MathUtils.random(0.35f, 0.6f), 0f, MathUtils.random(2.6f, 4f), Kind.STREAK, kind.color, 0f, 0f,
                    )
                }
                else -> {
                    val speed = MathUtils.random(120f, 300f)
                    particles += Particle(
                        x + MathUtils.random(-6f, 6f), y + MathUtils.random(-6f, 6f),
                        MathUtils.cos(a) * speed, MathUtils.sin(a) * speed + 60f,
                        MathUtils.random(0.6f, 1.0f), 0f, MathUtils.random(3.5f, 6.5f) * kind.size, Kind.SHARD, kind.color,
                        MathUtils.random(-14f, 14f), MathUtils.random(360f),
                    )
                }
            }
        }
    }

    /** Пыль по контуру предмета, севшего на стол: крупные мягкие клубки, видны и на дереве. */
    /**
     * Клуб пыли у подставки (оседание фигурки, §7): три мягких облачка вдоль
     * основания и крупная пыль в стороны. Держится ~1 с — видно на 5 к/с.
     */
    /**
     * Столбик дыма «пшик» (пустой R, 07 E-R): светлые клубы поднимаются над точкой
     * около секунды, расширяясь. Частицы, а не один спрайт: на раскадровке дым виден
     * на нескольких тайлах подряд (судья R1-01).
     */
    fun smokeColumn(x: Float, y: Float, width: Float, color: Color) {
        repeat(16) { i ->
            particles += Particle(
                x + MathUtils.random(-0.25f, 0.25f) * width, y + MathUtils.random(-0.1f, 0.2f) * width,
                MathUtils.random(-12f, 12f), MathUtils.random(35f, 95f) * (0.6f + 0.4f * (i % 4) / 3f),
                MathUtils.random(0.9f, 1.4f), 0f, width * MathUtils.random(0.16f, 0.26f), Kind.SMOKE, color, MathUtils.random(6f), 0f,
            )
        }
    }

    fun dustCloud(x: Float, y: Float, width: Float) {
        for (k in -1..1) {
            sprite(
                "fx_smoke_puff", x + k * width * 0.32f, y + MathUtils.random(-2f, 6f), width * 0.55f, width * 0.4f,
                MathUtils.random(360f), 1.0f, Mode.PUFF, DUST_WARM, false,
            )
        }
        repeat(18) { i ->
            val side = if (i % 2 == 0) -1f else 1f
            particles += Particle(
                x + side * width * MathUtils.random(0.2f, 0.55f), y + MathUtils.random(-4f, 10f),
                side * MathUtils.random(40f, 110f), MathUtils.random(15f, 55f),
                MathUtils.random(0.7f, 1.1f), 0f, MathUtils.random(8f, 14f), Kind.DUST, DUST_WARM, 0f, 0f,
            )
        }
    }

    fun dustRing(x: Float, y: Float, width: Float, count: Int = 12) {
        repeat(count) { i ->
            val side = if (i % 2 == 0) -1f else 1f
            val speed = MathUtils.random(60f, 140f)
            particles += Particle(
                x + side * width * MathUtils.random(0.3f, 0.6f), y + MathUtils.random(-4f, 8f),
                side * speed, MathUtils.random(8f, 40f),
                MathUtils.random(0.45f, 0.7f), 0f, MathUtils.random(6f, 10f), Kind.DUST, DUST_PALE, 0f, 0f,
            )
        }
    }

    private fun sprite(
        name: String, x: Float, y: Float, w: Float, h: Float, rotation: Float,
        life: Float, mode: Mode, color: Color, additive: Boolean,
    ) {
        val region = vfx(name) ?: return
        sprites += Sprite(region, x, y, w, h, rotation, life, mode, Color(color), additive)
    }

    /** Типы осколков: цвет и размер. Цвета — из словаря 04 §1 (белый удар, золото, красный, холодный). */
    enum class Debris(val color: Color, val size: Float) {
        SPARKS_WHITE(Color(1f, 0.97f, 0.88f, 1f), 1f),
        SPARKS_GOLD(Color(1f, 0.78f, 0.3f, 1f), 1f),
        SPARKS_RED(Color(1f, 0.42f, 0.3f, 1f), 1f),
        SPARKS_ICE(Color(0.72f, 0.9f, 1f, 1f), 1f),
        ICE(Color(0.84f, 0.95f, 1f, 1f), 1.5f),
        SPLINTERS(Color(0.62f, 0.4f, 0.2f, 1f), 1.9f),
        CRUMBS(Color(0.9f, 0.84f, 0.7f, 1f), 0.8f),

        /** Пепел сгоревшей карты: серые хлопья. */
        ASH(Color(0.32f, 0.29f, 0.27f, 1f), 1.1f),
    }

    /**
     * Удар по столу по грамматике скилла (04 §2): короткая белая вспышка в точке
     * контакта, пыль по нижнему краю предмета и горсть искр. [width] — ширина
     * предмета в мире: от неё размер вспышки и разлёт пыли.
     */
    fun impact(
        worldX: Float, worldY: Float, width: Float, strength: Float = 1f, spark: Color = SPARK_WHITE,
        flashY: Float = worldY + width * 0.6f,
    ) {
        // Вспышка — по центру предмета, в полтора его размера (04 §2).
        particles += Particle(worldX, flashY, 0f, 0f, FLASH_LIFE, 0f, width * 1.1f * (0.85f + 0.15f * strength), Kind.FLASH, FLASH, 0f, 0f)
        land(worldX, worldY, strength, width)
        repeat((14 * strength).toInt().coerceIn(8, 20)) {
            val a = MathUtils.random(0.15f, MathUtils.PI - 0.15f)
            val speed = MathUtils.random(90f, 190f) * (0.7f + 0.3f * strength)
            particles += Particle(
                worldX + MathUtils.random(-width * 0.3f, width * 0.3f), worldY + MathUtils.random(0f, width * 0.2f),
                MathUtils.cos(a) * speed, MathUtils.sin(a) * speed * 0.8f,
                MathUtils.random(0.35f, 0.6f), 0f, MathUtils.random(3f, 4.6f), Kind.SPARK, spark, 0f, 0f,
            )
        }
    }

    /** Удар по столу: пыль из-под предмета и короткая тряска. */
    fun land(worldX: Float, worldY: Float, strength: Float = 1f, width: Float = 24f) {
        kick(3.2f * strength)
        // Пыль по нижнему краю предмета, а не из точки: читается как контакт всем краем.
        repeat((12 * strength).toInt().coerceAtLeast(4)) {
            val a = MathUtils.random(MathUtils.PI2)
            val speed = MathUtils.random(40f, 110f) * strength
            particles += Particle(
                worldX + MathUtils.random(-width * 0.55f, width * 0.55f), worldY, MathUtils.cos(a) * speed * 0.7f,
                kotlin.math.abs(MathUtils.sin(a)) * speed * 0.35f + 10f,
                MathUtils.random(0.45f, 0.75f), 0f, MathUtils.random(3.5f, 6.5f), Kind.DUST, DUST, 0f, 0f,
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
        kick(5f)
    }

    /**
     * Конфетти финала, часть которого остаётся лежать (07 W-01, W-05): [count] бумажек
     * взлетают из точки, а каждая [keepEvery]-я падает на стол в полосе высот
     * [restFrom]..[restTo] мира и лежит там до выхода из партии — след победы.
     */
    fun confettiTrace(worldX: Float, worldY: Float, count: Int, restFrom: Float, restTo: Float, keepEvery: Int = 3) {
        repeat(count) { i ->
            val a = MathUtils.PI / 2f + MathUtils.random(-1.1f, 1.1f)
            val speed = MathUtils.random(200f, 430f)
            val keep = i % keepEvery == 0
            particles += Particle(
                worldX, worldY, MathUtils.cos(a) * speed, MathUtils.sin(a) * speed,
                if (keep) 30f else MathUtils.random(1.6f, 2.6f), 0f, MathUtils.random(6.5f, 10f), Kind.PAPER,
                CONFETTI[i % CONFETTI.size], MathUtils.random(-9f, 9f), MathUtils.random(360f),
                restY = if (keep) MathUtils.random(restFrom, restTo) else Float.NaN,
            )
        }
        kick(5f)
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        jolt = if (jolt > 0.2f) jolt * kotlin.math.exp(-delta * shakeDecay) else 0f
        shakeClock += delta
        lampFlare = if (lampFlare > 0.01f) lampFlare * kotlin.math.exp(-delta * 3.2f) else 0f
        lampSway = if (lampSway > 0.3f) lampSway * kotlin.math.exp(-delta * 1.4f) else 0f
        swayClock += delta
        val si = sprites.iterator()
        while (si.hasNext()) {
            val sp = si.next()
            sp.age += delta
            if (sp.age >= sp.life) si.remove()
        }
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
                Kind.PAPER -> {
                    p.vy -= 420f * delta; p.vx *= 0.985f; p.angle += p.spin * 57f * delta
                    if (!p.restY.isNaN() && p.vy < 0f && p.y <= p.restY) {
                        // Легла на стол: замирает плашмя и лежит до выхода из партии.
                        p.y = p.restY; p.vx = 0f; p.vy = 0f; p.spin = 0f
                        p.life = p.age + 1e6f
                    }
                }
                Kind.MOTE -> { p.vx += MathUtils.sin(clock * 0.7f + p.spin) * 2f * delta; p.vy += MathUtils.cos(clock * 0.5f + p.spin) * 1.5f * delta }
                Kind.STEAM -> { p.vx += MathUtils.sin(clock * 1.7f + p.spin) * 9f * delta; p.size += 7f * delta }
                Kind.SMOKE -> { p.vx *= 0.97f; p.size += 9f * delta }
                Kind.SPARK -> { p.vx *= 0.94f; p.vy = p.vy * 0.97f - 140f * delta }
                Kind.FLASH -> {}
                Kind.STREAK -> { p.vx *= 0.9f; p.vy = p.vy * 0.9f - 260f * delta }
                Kind.SHARD -> { p.vx *= 0.96f; p.vy -= 520f * delta; p.angle += p.spin * 57f * delta }
                Kind.FALL -> { p.vx += MathUtils.sin(clock * 2f + p.spin) * 6f * delta }
            }
        }
    }

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        drawLamps(batch, space, parentAlpha)
        drawSprites(batch, parentAlpha)
        for (p in particles) {
            val t = p.age / p.life
            val fade = when (p.kind) {
                Kind.DUST -> (1f - t) * 0.6f
                Kind.PAPER -> (1f - t).coerceAtMost(0.35f) / 0.35f
                Kind.MOTE -> MathUtils.sin(t * MathUtils.PI) * 0.55f
                Kind.STEAM -> MathUtils.sin(t * MathUtils.PI) * 0.16f
                Kind.SMOKE -> MathUtils.sin(t * MathUtils.PI) * 0.5f
                Kind.SPARK -> (1f - t) * 0.95f
                Kind.FLASH -> (1f - t) * 0.85f
                Kind.STREAK -> (1f - t * t)
                Kind.SHARD -> (1f - t).coerceAtMost(0.3f) / 0.3f
                Kind.FALL -> MathUtils.sin(t * MathUtils.PI) * 0.8f
            }
            tint.set(p.color.r, p.color.g, p.color.b, p.color.a * fade * parentAlpha)
            batch.color = tint
            if (p.kind == Kind.FLASH) {
                // Вспышка — аддитивная: белое пятно светлеет, а не закрашивает карту.
                val s = p.size * (0.7f + 0.6f * t)
                batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
                batch.draw(art.dot, p.x - s, p.y - s * 0.75f, s * 2f, s * 1.5f)
                batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
            } else if (p.kind == Kind.STREAK) {
                // Искра — штрих вдоль скорости: длина растёт со скоростью, читается и на стоп-кадре.
                val speed = kotlin.math.sqrt(p.vx * p.vx + p.vy * p.vy)
                val len = p.size * 2f + speed * 0.07f
                val ang = MathUtils.atan2(p.vy, p.vx) * MathUtils.radiansToDegrees
                batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
                batch.draw(art.dot, p.x - len, p.y - p.size, len, p.size, len * 2f, p.size * 2f, 1f, 1f, ang)
                // Сердцевина белая: штрих светится, а не просто окрашен.
                tint.set(1f, 1f, 1f, tint.a * 0.8f)
                batch.color = tint
                batch.draw(art.dot, p.x - len * 0.6f, p.y - p.size * 0.45f, len * 0.6f, p.size * 0.45f, len * 1.2f, p.size * 0.9f, 1f, 1f, ang)
                batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
            } else if (p.kind == Kind.SHARD) {
                // Осколок: вытянутый, кувыркается; тёмная подложка даёт ему край на светлом фоне.
                tint.set(0.15f, 0.1f, 0.06f, tint.a * 0.45f)
                batch.color = tint
                batch.draw(art.dot, p.x - p.size * 1.3f, p.y - p.size * 0.5f, p.size * 1.3f, p.size * 0.5f, p.size * 2.6f, p.size, 1f, 1f, p.angle)
                tint.set(p.color.r, p.color.g, p.color.b, p.color.a * fade * parentAlpha)
                batch.color = tint
                batch.draw(art.dot, p.x - p.size, p.y - p.size * 0.35f, p.size, p.size * 0.35f, p.size * 2f, p.size * 0.7f, 1f, 1f, p.angle)
            } else if (p.kind == Kind.PAPER) {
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

    private fun drawSprites(batch: Batch, parentAlpha: Float) {
        for (sp in sprites) {
            val t = sp.age / sp.life
            var scale = 1f
            var alpha = 1f
            when (sp.mode) {
                Mode.POP -> {
                    scale = when {
                        sp.age < 0.1f -> 0.4f + 0.9f * (sp.age / 0.1f)
                        sp.age < 0.18f -> 1.3f - 0.3f * ((sp.age - 0.1f) / 0.08f)
                        else -> 1f
                    }
                    val left = sp.life - sp.age
                    alpha = if (left < 0.35f) left / 0.35f else 1f
                    scale *= if (left < 0.35f) 0.85f + 0.15f * left / 0.35f else 1f
                }
                Mode.RING -> {
                    scale = 0.3f + 1.3f * Interpolation.pow2Out.apply(t)
                    alpha = 1f - Interpolation.pow2In.apply(t)
                }
                Mode.SMEAR -> alpha = 1f - t
                Mode.PUFF -> {
                    scale = 0.6f + 0.8f * Interpolation.pow2Out.apply(t)
                    alpha = MathUtils.sin(t * MathUtils.PI).coerceAtMost(0.8f)
                }
                Mode.HOLD -> alpha = if (t > 0.75f) (1f - t) / 0.25f else (sp.age / 0.06f).coerceAtMost(1f)
                Mode.AIM -> {
                    drawAim(batch, sp, parentAlpha)
                    continue
                }
            }
            tint.set(sp.color.r, sp.color.g, sp.color.b, sp.color.a * alpha * parentAlpha)
            batch.color = tint
            if (sp.additive) batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
            val w = sp.w * scale
            val h = sp.h * scale
            val rot = sp.rotation + if ((sp.region as? com.badlogic.gdx.graphics.g2d.TextureAtlas.AtlasRegion)?.name == "fx_ring_rune") sp.age * 60f else 0f
            batch.draw(sp.region, sp.x - w / 2f, sp.y - h / 2f, w / 2f, h / 2f, w, h, 1f, 1f, rot)
            if (sp.additive) batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE_MINUS_SRC_ALPHA)
        }
        batch.color = Color.WHITE
    }

    /** Прицельная линия: звенья-прямоугольники бегут от источника, линия растёт за 0.3 с. */
    private fun drawAim(batch: Batch, sp: Sprite, parentAlpha: Float) {
        val grow = (sp.age / 0.3f).coerceAtMost(1f)
        val fadeOut = if (sp.life - sp.age < 0.2f) (sp.life - sp.age) / 0.2f else 1f
        val cos = MathUtils.cosDeg(sp.rotation)
        val sin = MathUtils.sinDeg(sp.rotation)
        val step = 30f
        val n = (sp.w * grow / step).toInt()
        val run = (sp.age * 60f) % step
        for (i in 0..n) {
            val d = i * step + run
            if (d > sp.w * grow) break
            val px = sp.x + cos * d
            val py = sp.y + sin * d
            // Тёмная подложка — линия видна и на светлой карте, и на тёмном коврике.
            tint.set(0.1f, 0.02f, 0.02f, 0.6f * fadeOut * parentAlpha)
            batch.color = tint
            batch.draw(art.dot, px - 17f, py - 11f, 17f, 11f, 34f, 22f, 1f, 1f, sp.rotation)
            tint.set(sp.color.r, sp.color.g, sp.color.b, fadeOut * parentAlpha)
            batch.color = tint
            batch.draw(art.dot, px - 14f, py - 8f, 14f, 8f, 28f, 16f, 1f, 1f, sp.rotation)
            batch.draw(art.dot, px - 14f, py - 8f, 14f, 8f, 28f, 16f, 1f, 1f, sp.rotation)
        }
        batch.color = Color.WHITE
    }

    /**
     * Дыхание подвесных ламп: тёплое пятно света на столе чуть меняет яркость.
     * Сумма двух синусов с несоизмеримыми частотами — ритма глаз не находит.
     */
    private fun drawLamps(batch: Batch, space: TableSpace, parentAlpha: Float) {
        val flicker = 0.5f + 0.3f * MathUtils.sin(clock * 1.9f) + 0.2f * MathUtils.sin(clock * 5.3f + 1f)
        // Лампа после удара качается: пятно света на столе ходит маятником и гаснет.
        // Петля покоя (pipeline §5): лампа медленно ходит маятником, период 5.6 с;
        // поверх — качание от удара или сквозняка, которое затухает.
        val idle = LAMP_IDLE_SWAY * space.plateUnit * MathUtils.sin(clock * MathUtils.PI2 / LAMP_PERIOD)
        val sway = lampSway * MathUtils.sin(swayClock * 7.5f) + idle
        batch.setBlendFunction(GL20.GL_SRC_ALPHA, GL20.GL_ONE)
        for ((px, py) in space.plate.lampPools) {
            val c = space.plateToWorld(px, py)
            val r = space.plate.poolRadius * space.plateUnit
            tint.set(1f, 0.78f, 0.45f, (0.035f + 0.03f * flicker + 0.16f * lampFlare) * parentAlpha)
            batch.color = tint
            batch.draw(art.dot, c.x - r + sway, c.y - r * 0.55f, r * 2f, r * 1.1f)
        }
        if (lampFlare > 0.02f) {
            // Сами лампы вспыхивают: тёплый ореол у плафона.
            for ((lx, ly) in space.plate.lamps) {
                val c = space.plateToWorld(lx, ly + 30f)
                val r = 70f * space.plateUnit * (1f + lampFlare)
                tint.set(1f, 0.85f, 0.55f, 0.75f * lampFlare * parentAlpha)
                batch.color = tint
                batch.draw(art.dot, c.x - r + sway * 0.4f, c.y - r, r * 2f, r * 2f)
            }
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
            val lamps = space.plate.lamps
            val (lx, ly) = lamps[MathUtils.random(lamps.size - 1)]
            val c = space.plateToWorld(lx + MathUtils.random(-120f, 120f), ly + MathUtils.random(40f, 330f))
            particles += Particle(
                c.x, c.y, MathUtils.random(-4f, 4f), MathUtils.random(-5f, 2f),
                MathUtils.random(3f, 6f), 0f, MathUtils.random(1.2f, 2.4f), Kind.MOTE, MOTE, MathUtils.random(6f), 0f,
            )
        }
        steamTimer -= delta
        if (steamTimer <= 0f) {
            steamTimer = MathUtils.random(0.18f, 0.3f)
            val c = space.plateToWorld(space.plate.steam.first + MathUtils.random(-18f, 18f), space.plate.steam.second)
            particles += Particle(
                c.x, c.y, MathUtils.random(-3f, 3f), MathUtils.random(16f, 26f),
                MathUtils.random(2.2f, 3.2f), 0f, MathUtils.random(6f, 9f), Kind.STEAM, STEAM, MathUtils.random(6f), 0f,
            )
        }
    }

    private companion object {
        val SCORCH = Color(0.13f, 0.08f, 0.05f, 0.62f)
        val FROST = Color(0.86f, 0.95f, 1f, 0.5f)
        val EMBER_GLOW = Color(1f, 0.62f, 0.28f, 0.9f)
        val DUST = Color(0.86f, 0.79f, 0.66f, 1f)
        val MOTE = Color(1f, 0.93f, 0.78f, 1f)
        val STEAM = Color(1f, 1f, 1f, 1f)
        val STEAM_THICK = Color(1f, 1f, 1f, 1.7f)
        val SMOKE = Color(0.62f, 0.6f, 0.58f, 1f)
        val FLASH = Color(1f, 0.98f, 0.92f, 1f)
        val SPARK_WHITE = Color(1f, 0.93f, 0.72f, 1f)
        val DUST_PALE = Color(0.95f, 0.9f, 0.8f, 1f)
        /** Пыль у подставки: тёплая, тоном дерева, а не белые комки. */
        val DUST_WARM = Color(0.82f, 0.72f, 0.58f, 0.85f)
        val STAR = Color(1f, 0.96f, 0.85f, 1f)
        val AIM_RED = Color(0.93f, 0.2f, 0.16f, 1f)
        val AIM_RING = Color(1f, 0.42f, 0.32f, 1f)
        val CRACK = Color(0.75f, 0.92f, 1f, 1f)
        val SMOKE_PUFF = Color(0.85f, 0.83f, 0.8f, 0.9f)

        /** Петля покоя ламп: размах пятна света в пикселях картины и период. */
        const val LAMP_IDLE_SWAY = 14f
        const val LAMP_PERIOD = 5.6f

        /** Вспышка удара: 0.12 с (04 §2). */
        const val FLASH_LIFE = 0.12f

        /** Частота колебаний тряски (04 §5). */
        const val SHAKE_HZ = 18f
        const val SHOVE_HZ = 1.9f
        const val SHOVE_RISE = 0.05f
        val CONFETTI = listOf(
            Color(0.88f, 0.29f, 0.23f, 1f), Color(0.25f, 0.6f, 0.37f, 1f), Color(0.89f, 0.6f, 0.16f, 1f),
            Color(0.5f, 0.7f, 0.9f, 1f), Color(0.54f, 0.37f, 0.79f, 1f), Color(0.95f, 0.87f, 0.65f, 1f),
        )

    }
}
