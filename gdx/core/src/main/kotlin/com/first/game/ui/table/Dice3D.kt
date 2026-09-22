package com.first.game.ui.table

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Camera
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.VertexAttributes
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g3d.Environment
import com.badlogic.gdx.graphics.g3d.Material
import com.badlogic.gdx.graphics.g3d.Model
import com.badlogic.gdx.graphics.g3d.ModelBatch
import com.badlogic.gdx.graphics.g3d.ModelInstance
import com.badlogic.gdx.graphics.g3d.attributes.ColorAttribute
import com.badlogic.gdx.graphics.g3d.attributes.TextureAttribute
import com.badlogic.gdx.graphics.g3d.environment.DirectionalLight
import com.badlogic.gdx.graphics.g3d.utils.ModelBuilder
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Quaternion
import com.badlogic.gdx.math.Vector3
import com.badlogic.gdx.utils.Disposable

/**
 * Кубики первого хода (E5): объёмные, из шести нарисованных граней.
 *
 * Плоская картинка кубика «крутится неестественно» (E5 р.2) — поэтому это
 * настоящий куб, который рисуется ModelBatch'ем поверх сцены в координатах мира.
 * Каждый катится со своей стороны стола (синий — противник, зелёный — игрок),
 * кувыркается вокруг оси качения и доворачивается так, что сверху оказывается
 * выпавшее число. Потом полежит и уедет со стола.
 */
class Dice3D(art: TableArt) : Disposable {

    private class Die(
        val instance: ModelInstance,
        val fromX: Float, val fromY: Float,
        val toX: Float, val toY: Float,
        val final: Quaternion,
        val axis: Vector3,
        val turns: Float,
        val delay: Float,
    )

    private val models = mutableListOf<Model>()
    private val blue: Model? = build(art, blue = true)
    private val green: Model? = build(art, blue = false)
    private val batch = ModelBatch()
    private val environment = Environment().apply {
        set(ColorAttribute(ColorAttribute.AmbientLight, 0.72f, 0.68f, 0.62f, 1f))
        // Свет сверху-слева, как у ламп на картине.
        add(DirectionalLight().set(0.45f, 0.42f, 0.38f, 0.5f, -0.4f, -1f))
    }
    private val shadow = art.roundShadow
    private val dice = mutableListOf<Die>()
    private var time = 0f
    private var size = 28f
    private var total = 0f
    private val tmpQ = Quaternion()
    private val shade = Color()

    val active: Boolean get() = dice.isNotEmpty()

    /** Вызывается, когда кубики ушли со стола: партия ждёт конца ритуала. */
    private var onFinished: (() -> Unit)? = null

    /**
     * Бросок. Координаты — в мире: откуда летит и где останавливается каждый кубик.
     * [scale] — множитель длительностей из настроек скорости анимации.
     */
    fun roll(
        youValue: Int, aiValue: Int,
        youFrom: Pair<Float, Float>, youTo: Pair<Float, Float>,
        aiFrom: Pair<Float, Float>, aiTo: Pair<Float, Float>,
        dieSize: Float, scale: Float,
        finished: () -> Unit,
    ) {
        dice.clear()
        onFinished = finished
        time = 0f
        size = dieSize
        total = TOTAL * scale
        val b = blue ?: return finish()
        val g = green ?: return finish()
        dice += make(g, youValue, youFrom, youTo, 0f)
        dice += make(b, aiValue, aiFrom, aiTo, 0.12f * scale)
    }

    private fun make(model: Model, value: Int, from: Pair<Float, Float>, to: Pair<Float, Float>, delay: Float): Die {
        val dx = to.first - from.first
        val dy = to.second - from.second
        // Катится — значит вращается вокруг оси, лежащей в плоскости стола поперёк пути.
        val axis = Vector3(-dy, dx, 0f).nor()
        return Die(
            ModelInstance(model), from.first, from.second, to.first, to.second,
            // Поворот вокруг вертикали стола (мировая Z), иначе кубик в покое заваливается набок.
            Quaternion(Vector3.Z, MathUtils.random(-25f, 25f)).mul(faceUp(value)),
            axis, MathUtils.random(2.2f, 3.2f), delay,
        )
    }

    /** Грань со значением [value] смотрит в камеру (+Z). Противоположные грани дают 7. */
    private fun faceUp(value: Int): Quaternion = when (value) {
        1 -> Quaternion()
        6 -> Quaternion(Vector3.X, 180f)
        2 -> Quaternion(Vector3.X, -90f)
        5 -> Quaternion(Vector3.X, 90f)
        3 -> Quaternion(Vector3.Y, -90f)
        else -> Quaternion(Vector3.Y, 90f)
    }

    fun update(delta: Float) {
        if (dice.isEmpty()) return
        // Первый кадр с кубиками компилирует шейдер 3D и приходит с огромным шагом —
        // без ограничения бросок перескакивает целиком.
        time += delta.coerceAtMost(1f / 30f)
        if (time >= total) finish()
    }

    private fun finish() {
        dice.clear()
        val callback = onFinished
        onFinished = null
        callback?.invoke()
    }

    /** Тени — обычным батчем, до кубиков: они лежат на столе. */
    fun drawShadows(batch2d: Batch) {
        for (die in dice) {
            val (x, y, h) = pose(die) ?: continue
            val s = size * (1.25f + h * 0.004f)
            shade.set(0f, 0f, 0f, 0.42f * fadeOut() * (1f - (h / 120f).coerceAtMost(0.6f)))
            batch2d.color = shade
            batch2d.draw(shadow, x - s / 2f + 4f, y - s / 2f - 5f, s, s)
        }
        batch2d.color = Color.WHITE
    }

    fun draw(camera: Camera) {
        if (dice.isEmpty()) return
        Gdx.gl.glClear(GL20.GL_DEPTH_BUFFER_BIT)
        batch.begin(camera)
        for (die in dice) {
            val (x, y, h) = pose(die) ?: continue
            val t = progress(die)
            val spin = (1f - Interpolation.pow2Out.apply(t)) * die.turns * 360f
            tmpQ.set(die.axis, spin).mul(die.final)
            // Камера сцены ортографическая, смотрит вдоль −Z с глубиной [0, 100]: кубик — посередине.
            val grow = 1f + h * 0.0025f
            die.instance.transform.idt()
                .translate(x, y + h, -50f)
                .rotate(tmpQ)
                .scale(size * grow, size * grow, size * grow)
            batch.render(die.instance, environment)
        }
        batch.end()
    }

    /** Центр кубика на столе и его высота над ним; null — ещё не вылетел. */
    private fun pose(die: Die): Triple<Float, Float, Float>? {
        if (time < die.delay) return null
        val t = progress(die)
        val e = Interpolation.pow2Out.apply(t)
        val x = die.fromX + (die.toX - die.fromX) * e
        var y = die.fromY + (die.toY - die.fromY) * e
        // Три отскока с затуханием — кубик брошен, а не приехал.
        val bounce = kotlin.math.abs(MathUtils.sin(t * MathUtils.PI * 3f)) * (1f - t) * (1f - t) * size * 2.4f
        // Уезжает со стола: после паузы соскальзывает к своему краю.
        val leave = ((time - total * LEAVE_AT) / (total * (1f - LEAVE_AT))).coerceIn(0f, 1f)
        y += (die.fromY - die.toY) * Interpolation.pow2In.apply(leave) * 1.4f
        return Triple(x, y, bounce)
    }

    private fun progress(die: Die): Float =
        ((time - die.delay) / (total * ROLL_SHARE)).coerceIn(0f, 1f)

    private fun fadeOut(): Float = 1f - ((time - total * LEAVE_AT) / (total * (1f - LEAVE_AT))).coerceIn(0f, 1f)

    private fun build(art: TableArt, blue: Boolean): Model? {
        val faces = (1..6).map { art.die(blue, it) ?: return null }
        val builder = ModelBuilder()
        builder.begin()
        val attributes = (VertexAttributes.Usage.Position or VertexAttributes.Usage.Normal or
            VertexAttributes.Usage.TextureCoordinates).toLong()
        val h = 0.5f
        // (значение, нормаль, «вверх» грани) — раскладка стандартного кубика.
        val layout = listOf(
            Triple(1, Vector3(0f, 0f, 1f), Vector3(0f, 1f, 0f)),
            Triple(6, Vector3(0f, 0f, -1f), Vector3(0f, 1f, 0f)),
            Triple(2, Vector3(0f, -1f, 0f), Vector3(0f, 0f, 1f)),
            Triple(5, Vector3(0f, 1f, 0f), Vector3(0f, 0f, -1f)),
            Triple(3, Vector3(1f, 0f, 0f), Vector3(0f, 1f, 0f)),
            Triple(4, Vector3(-1f, 0f, 0f), Vector3(0f, 1f, 0f)),
        )
        for ((value, normal, up) in layout) {
            val region = faces[value - 1]
            // Регион атласа задаёт сдвиг и масштаб UV в самом атрибуте текстуры, поэтому
            // меш остаётся в UV 0..1: задать диапазон ещё и на меше — значит применить
            // его дважды, и на грань попадёт крошечный кусок чужой текстуры.
            val material = Material(TextureAttribute.createDiffuse(region))
            val part = builder.part("face$value", GL20.GL_TRIANGLES, attributes, material)
            val right = Vector3(up).crs(normal)
            val c = Vector3(normal).scl(h)
            val r = Vector3(right).scl(h)
            val u = Vector3(up).scl(h)
            val p00 = Vector3(c).sub(r).sub(u)
            val p10 = Vector3(c).add(r).sub(u)
            val p11 = Vector3(c).add(r).add(u)
            val p01 = Vector3(c).sub(r).add(u)
            part.rect(p00, p10, p11, p01, normal)
        }
        return builder.end().also { models += it }
    }

    override fun dispose() {
        batch.dispose()
        models.forEach { it.dispose() }
    }

    private companion object {
        /** Полный ритуал: бросок, пауза, уход; доля на качение и момент ухода. */
        const val TOTAL = 2.4f
        const val ROLL_SHARE = 0.5f
        const val LEAVE_AT = 0.78f
    }
}
