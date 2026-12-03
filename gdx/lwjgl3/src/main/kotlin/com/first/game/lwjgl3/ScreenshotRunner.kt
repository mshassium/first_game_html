package com.first.game.lwjgl3

import com.badlogic.gdx.ApplicationListener
import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.Pixmap
import com.badlogic.gdx.graphics.PixmapIO
import com.badlogic.gdx.utils.ScreenUtils
import com.first.game.DebugTrace

/**
 * Обёртка над игрой, снимающая кадры в PNG и закрывающая приложение.
 *
 * Нужна для проверки экранов из командной строки: системный скриншот требует
 * отдельных прав, а этот путь работает всегда и одинаково на любой машине.
 *
 * Два режима:
 * - [frames] — снять перечисленные кадры в PNG и выйти;
 * - [auto] — запись целой партии для судьи визуала (tools/judge): КАЖДЫЙ кадр
 *   уходит сырыми байтами в ffmpeg и становится `match.mp4` (60 к/с; с ключом
 *   first.fixedstep номер кадра видео = номер кадра игры). PNG в Java пишется
 *   ~1.5 с на кадр, поэтому для потока он не годится. Выход через `tail` кадров
 *   после итога партии или на кадре `max`. Рядом пишутся журнал событий
 *   `events.tsv` и `stats.tsv` — яркость и разница с прошлым кадром.
 */
class ScreenshotRunner(
    private val delegate: ApplicationListener,
    private val outputDir: String,
    private val frames: Map<Int, String>,
    private val exitAfterLastFrame: Boolean = true,
    private val auto: AutoShots? = null,
) : ApplicationListener by delegate {

    /** Параметры записи целой партии: `first.frames=auto:tail,max`. */
    data class AutoShots(val tail: Int = 240, val max: Int = 60000, val ffmpeg: String = "ffmpeg")

    private var frame = 0
    private val stats = StringBuilder("frame\tbusy\tluma\tdiff\n")
    private var previous: FloatArray? = null
    private var encoder: Process? = null
    private var chunk = ByteArray(0)

    override fun create() {
        if (auto != null) DebugTrace.enabled = true
        delegate.create()
    }

    override fun render() {
        DebugTrace.frame = frame
        delegate.render()
        if (auto == null) {
            frames[frame]?.let(::shoot)
            frame++
            if (exitAfterLastFrame && frames.isNotEmpty() && frame > frames.keys.max()) Gdx.app.exit()
            return
        }
        val raw = ScreenUtils.getFrameBufferPixmap(0, 0, Gdx.graphics.backBufferWidth, Gdx.graphics.backBufferHeight)
        measure(raw)
        record(raw, auto)
        raw.dispose()
        frame++
        val ended = DebugTrace.resultFrame >= 0 && frame > DebugTrace.resultFrame + auto.tail
        if (ended || frame > auto.max) finish()
    }

    /** Кадр сырыми RGBA в ffmpeg; видео уменьшается до логического размера окна. */
    private fun record(raw: Pixmap, auto: AutoShots) {
        val proc = encoder ?: ProcessBuilder(
            auto.ffmpeg, "-y", "-loglevel", "error",
            "-f", "rawvideo", "-pix_fmt", "rgba", "-s", "${raw.width}x${raw.height}", "-r", "60", "-i", "-",
            // H.264 требует чётных сторон: окно, не влезшее в экран, система ужимает до любого размера.
            "-vf", "vflip,scale=${Gdx.graphics.width / 2 * 2}:${Gdx.graphics.height / 2 * 2}:flags=area",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p",
            "$outputDir/match.mp4",
        ).redirectErrorStream(true).redirectOutput(ProcessBuilder.Redirect.INHERIT).start().also { encoder = it }
        val pixels = raw.pixels
        pixels.rewind()
        if (chunk.size != pixels.remaining()) chunk = ByteArray(pixels.remaining())
        pixels.get(chunk)
        proc.outputStream.write(chunk)
    }

    private fun finish() {
        Gdx.files.absolute("$outputDir/stats.tsv").writeString(stats.toString(), false)
        val log = DebugTrace.events.joinToString("") { (f, name) -> "$f\t$name\n" }
        Gdx.files.absolute("$outputDir/events.tsv").writeString("frame\tevent\n$log", false)
        encoder?.let {
            it.outputStream.close()
            it.waitFor()
        }
        Gdx.app.exit()
    }

    private fun shoot(name: String) {
        write(ScreenUtils.getFrameBufferPixmap(0, 0, Gdx.graphics.backBufferWidth, Gdx.graphics.backBufferHeight), name)
    }

    /** OpenGL отдаёт кадр снизу вверх — переворачиваем построчно и пишем PNG. */
    private fun write(raw: Pixmap, name: String) {
        val flipped = Pixmap(raw.width, raw.height, raw.format)
        for (row in 0 until raw.height) {
            flipped.drawPixmap(raw, 0, row, 0, raw.height - row - 1, raw.width, 1)
        }
        PixmapIO.writePNG(Gdx.files.absolute("$outputDir/$name.png"), flipped)
        raw.dispose()
        flipped.dispose()
        Gdx.app.log("screenshot", "$outputDir/$name.png")
    }

    /** Средняя яркость кадра и средняя разница с прошлым по сетке 8×8 px. */
    private fun measure(raw: Pixmap) {
        // Шаг сетки — 8 логических пикселей при любой плотности экрана.
        val step = 8 * raw.width / Gdx.graphics.width
        val cols = raw.width / step
        val rows = raw.height / step
        val luma = FloatArray(cols * rows)
        var sum = 0f
        for (y in 0 until rows) for (x in 0 until cols) {
            val c = raw.getPixel(x * step + step / 2, y * step + step / 2)
            val l = (0.2126f * (c ushr 24 and 0xff) + 0.7152f * (c ushr 16 and 0xff) + 0.0722f * (c ushr 8 and 0xff)) / 255f
            luma[y * cols + x] = l
            sum += l
        }
        val prev = previous
        var diff = 0f
        if (prev != null && prev.size == luma.size) {
            for (i in luma.indices) diff += kotlin.math.abs(luma[i] - prev[i])
            diff /= luma.size
        }
        previous = luma
        stats.append(frame).append('\t').append(if (DebugTrace.busy) 1 else 0).append('\t')
            .append("%.4f".format(sum / luma.size)).append('\t').append("%.4f".format(diff)).append('\n')
    }
}
