package com.first.game.ui.table

import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.TextureRegion
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Vector2
import com.badlogic.gdx.scenes.scene2d.Actor

/**
 * Дракончик-фигурка справа от коврика (E9 р.1: «хочу, чтобы он двигался»).
 *
 * Один нарисованный спрайт, оживлённый деформацией сетки: основание стоит, тело
 * дышит, голова чуть поворачивается, крыло вздрагивает, хвост покачивается.
 * Моргает заплаткой «закрытых глаз», которая едет вместе с головой. На партию
 * реагирует: смотрит на сыгранную карту, фыркает дымком на запрет и ловушку,
 * хлопает крыльями на победе, опускает голову на поражении.
 *
 * Координаты зон — в долях спрайта: u вправо, v вверх от низа основания.
 */
class Dragon(
    private val art: TableArt,
    private val spaceProvider: () -> TableSpace?,
    private val puff: (Float, Float) -> Unit,
) : Actor() {

    enum class Mood { LOOK, PUFF, CHEER, SULK }

    private val body: TextureRegion? = art.region("dragon")
    private val eyes: TextureRegion? = art.region("dragon_eyes")
    private val tint = Color()

    private var clock = MathUtils.random(10f)
    private var nextBlink = 2f
    private var blink = 0f
    private var mood: Mood? = null
    private var moodTime = 0f
    private var puffed = false

    // Текущие отклонения частей — сглаживаются к целям, без рывков.
    private var head = 0f
    private var wing = 0f
    private var hop = 0f

    fun react(kind: Mood) {
        mood = kind
        moodTime = 0f
        puffed = false
    }

    override fun act(delta: Float) {
        super.act(delta)
        clock += delta
        moodTime += delta
        if (mood != null && moodTime > MOOD_TIME[mood!!.ordinal]) mood = null

        nextBlink -= delta
        if (nextBlink <= 0f) {
            blink = BLINK_TIME
            // Иногда моргает дважды подряд — так живее.
            nextBlink = if (MathUtils.randomBoolean(0.2f)) 0.35f else MathUtils.random(2.5f, 6f)
        }
        blink = (blink - delta).coerceAtLeast(0f)

        val t = moodTime
        val headTarget = 0.025f * MathUtils.sin(clock * 0.6f) + when (mood) {
            Mood.LOOK -> 0.09f * bump(t, 1.4f)
            Mood.PUFF -> -0.05f * bump(t, 0.9f)
            Mood.SULK -> -0.14f * bump(t, 2.4f)
            Mood.CHEER -> 0.06f * MathUtils.sin(t * 9f) * bump(t, 1.8f)
            null -> 0f
        }
        val wingTarget = 0.04f * MathUtils.sin(clock * 1.1f) + when (mood) {
            Mood.CHEER -> 0.22f * MathUtils.sin(t * 16f) * bump(t, 1.8f)
            Mood.PUFF -> 0.08f * bump(t, 0.9f)
            else -> 0f
        }
        head += (headTarget - head) * (1f - kotlin.math.exp(-delta * 10f))
        wing += (wingTarget - wing) * (1f - kotlin.math.exp(-delta * 14f))
        // Подскок — только тело: каменная подставка стоит на столе.
        hop = if (mood == Mood.CHEER) kotlin.math.abs(MathUtils.sin(t * 7f)) * 0.045f * bump(t, 1.8f) else 0f

        if (mood == Mood.PUFF && !puffed && t > 0.25f) {
            puffed = true
            val space = spaceProvider() ?: return
            val w = mesh.toWorld(space, NOSTRIL_U, NOSTRIL_V)
            puff(w.x, w.y)
        }
    }

    /** Плавный горб 0→1→0 за [length] секунд: подъём и возврат без щелчка. */
    private fun bump(t: Float, length: Float): Float {
        val k = (t / length).coerceIn(0f, 1f)
        return Interpolation.sine.apply(if (k < 0.3f) k / 0.3f else 1f - (k - 0.3f) / 0.7f)
    }

    /** Сетка спрайта на текущей картине: на портретной дракончик стоит в другом месте. */
    private var meshPlate: ClubPlate? = null
    private var mesh = SpriteMesh(ClubPlate.LANDSCAPE.dragonX, ClubPlate.LANDSCAPE.dragonY, ClubPlate.LANDSCAPE.dragonH, ASPECT)

    private fun meshFor(plate: ClubPlate): SpriteMesh {
        if (meshPlate !== plate) {
            mesh = SpriteMesh(plate.dragonX, plate.dragonY, plate.dragonH, ASPECT)
            meshPlate = plate
        }
        return mesh
    }
    private val deformer: (Float, Float, Vector2) -> Unit = ::deform

    override fun draw(batch: Batch, parentAlpha: Float) {
        val space = spaceProvider() ?: return
        val region = body ?: return
        val plate = space.plate
        meshFor(plate)
        val alpha = color.a * parentAlpha

        // Тень основания на столе: при подскоке светлеет и расплывается.
        val shadowAt = space.plateToWorld(plate.dragonX + mesh.plateW * 0.42f, plate.dragonY - 6f)
        val sw = mesh.plateW * 0.95f * space.plateUnit
        tint.set(0f, 0f, 0f, alpha * 0.42f)
        batch.color = tint
        batch.draw(art.roundShadow, shadowAt.x - sw / 2f + 6f, shadowAt.y - sw * 0.16f, sw, sw * 0.32f)

        tint.set(1f, 1f, 1f, alpha)
        val packed = tint.toFloatBits()
        mesh.draw(batch, space, region, packed, 0f, 0f, 1f, 1f, 0f, deformer)
        if (blink > 0f) eyes?.let { mesh.draw(batch, space, it, packed, EYES_U, EYES_V, EYES_W, EYES_H, 0f, deformer) }
        batch.color = Color.WHITE
    }

    /** Смещение точки спрайта: дыхание, голова, крыло, хвост. Основание неподвижно. */
    private fun deform(u: Float, v: Float, out: Vector2) {
        var x = u
        var y = v
        val alive = SpriteMesh.smooth(0.2f, 0.32f, v)
        // Дыхание: тело чуть раздувается от центра над основанием.
        val breath = MathUtils.sin(clock * 1.7f) * alive
        x = BREATH_X + (x - BREATH_X) * (1f + 0.012f * breath)
        y = BREATH_Y + (y - BREATH_Y) * (1f + 0.02f * breath)

        // Голова: поворот вокруг шеи.
        val wHead = SpriteMesh.smooth(0.44f, 0.58f, v) * (1f - SpriteMesh.smooth(0.42f, 0.56f, u))
        if (wHead > 0f) mesh.rotate(x, y, NECK_U, NECK_V, head * wHead, out).also { x = out.x; y = out.y }

        // Крыло: вздрагивает вокруг плеча.
        val wWing = SpriteMesh.smooth(0.5f, 0.66f, u) * SpriteMesh.smooth(0.5f, 0.64f, v)
        if (wWing > 0f) mesh.rotate(x, y, SHOULDER_U, SHOULDER_V, wing * wWing, out).also { x = out.x; y = out.y }

        // Хвост: кончик покачивается, у основания хвоста — неподвижно.
        val wTail = SpriteMesh.smooth(0.6f, 0.85f, u) * (1f - SpriteMesh.smooth(0.4f, 0.52f, v)) * SpriteMesh.smooth(0.12f, 0.22f, v)
        x += 0.018f * MathUtils.sin(clock * 2.1f) * wTail
        y += hop * alive
        out.set(x, y)
    }

    private companion object {
        const val ASPECT = 627f / 760f

        /** Опорные точки деформации, доли спрайта. */
        const val BREATH_X = 0.45f
        const val BREATH_Y = 0.22f
        const val NECK_U = 0.38f
        const val NECK_V = 0.5f
        const val SHOULDER_U = 0.56f
        const val SHOULDER_V = 0.58f
        const val NOSTRIL_U = 0.03f
        const val NOSTRIL_V = 0.53f

        /** Заплатка закрытых глаз: её место в спрайте (из 627×760: x 0, y 200..350). */
        const val EYES_U = 0f
        const val EYES_V = 1f - 350f / 760f
        const val EYES_W = 220f / 627f
        const val EYES_H = 150f / 760f

        const val BLINK_TIME = 0.14f

        /** Сколько длится каждая реакция, по порядку Mood. */
        val MOOD_TIME = floatArrayOf(1.4f, 0.9f, 1.8f, 2.4f)
    }
}
