package com.first.game.lwjgl3

import com.badlogic.gdx.ApplicationListener
import com.badlogic.gdx.backends.lwjgl3.Lwjgl3Application
import com.badlogic.gdx.backends.lwjgl3.Lwjgl3ApplicationConfiguration
import com.first.game.FirstGame
import com.first.game.net.AppProfile
import com.first.game.net.NetSmokeApp
import com.first.game.net.Sockets

/**
 * Точка входа десктопной сборки.
 *
 * Отладочные ключи:
 *   -Dfirst.boot=game            — открыть сразу игровой стол
 *   -Dfirst.boot=online          — открыть сразу список комнат
 *   -Dfirst.boot=loading         — показать экран загрузки веб-сборки
 *   -Dfirst.autoplay=true        — обе стороны ведёт ИИ (дымовой прогон)
 *   -Dfirst.shots=/tmp/shots     — снять кадры в указанную папку и выйти
 *   -Dfirst.size=1280x720        — размер окна
 *   -Dfirst.frames=90,600        — на каких кадрах снимать
 *   -Dfirst.frames=auto:240      — записать всю партию в match.mp4 для судьи (ScreenshotRunner)
 *   -Dfirst.seed=7               — воспроизводимая партия: расклад, ходы ИИ, эффекты
 *   -Dfirst.overlay=rules        — сразу открыть оверлей меню (rules | settings)
 *   -Dfirst.speed=instant        — скорость анимаций: normal | fast | instant
 *   -Dfirst.net=duel             — сетевой прогон: партия через настоящий сервер
 *   -Dfirst.net=poll             — то же, но без сокета: проверка работы опросом
 *   -Dfirst.net=surrender        — партия со сдачей: проверка исхода на экране
 *   -Dfirst.timer=on             — крутить таймер хода на столе без сетевой партии
 *   -Dfirst.net=host             — окно-хозяин: заводит комнату и играет само
 *   -Dfirst.net=guest            — окно-гость: входит в первую комнату и играет само
 *   -Dfirst.profile=b            — отдельные настройки: два окна как разные игроки
 */
fun main() {
    // Постоянное соединение для сетевой игры: своего сокета у libGDX нет.
    // Ключ poll оставляет игру без сокета — так проверяется работа на опросе.
    if (System.getProperty("first.net") != "poll") Sockets.factory = { DesktopSocket() }

    System.getProperty("first.profile")?.let { AppProfile.suffix = it }

    val bootToGame = System.getProperty("first.boot") == "game"
    val autoPlay = System.getProperty("first.autoplay") == "true"
    val shots = System.getProperty("first.shots")
    val (width, height) = parseSize(System.getProperty("first.size"))

    val speed = System.getProperty("first.speed")?.let { name ->
        com.first.game.AnimationSpeed.entries.firstOrNull { it.name.equals(name, ignoreCase = true) }
    }
    // Экран загрузки живёт только в вебе и полторы секунды: без этого ключа
    // посмотреть на него нечем.
    val boot: ApplicationListener = when {
        System.getProperty("first.boot") == "loading" -> LoadingPreview()
        System.getProperty("first.net") == "surrender" -> NetSmokeApp(surrenderAfter = 3)
        System.getProperty("first.net") in listOf("duel", "poll") -> NetSmokeApp()
        else -> FirstGame(
            bootToGame, autoPlay, System.getProperty("first.overlay"), speed,
            bootNet = System.getProperty("first.net")?.takeIf { it == "host" || it == "guest" },
            bootToOnline = System.getProperty("first.boot") == "online",
            timerDemo = System.getProperty("first.timer") == "on",
        )
    }
    val listener: ApplicationListener = if (shots != null) {
        val framesKey = System.getProperty("first.frames")
        ScreenshotRunner(
            delegate = boot,
            outputDir = shots,
            frames = if (framesKey?.startsWith("auto") == true) emptyMap() else parseFrames(framesKey),
            auto = framesKey?.takeIf { it.startsWith("auto") }?.let(::parseAuto),
        )
    } else {
        boot
    }

    Lwjgl3ApplicationConfiguration().apply {
        setTitle("F!RST")
        setWindowedMode(width, height)
        setWindowSizeLimits(800, 450, -1, -1)
        useVsync(true)
        setForegroundFPS(60)
        Lwjgl3Application(listener, this)
    }
}

/** Номера кадров для снимков: "90,260,430" или пусто — набор по умолчанию. */
private fun parseFrames(value: String?): Map<Int, String> {
    val numbers = value?.split(",")?.mapNotNull { it.trim().toIntOrNull() }
        ?: listOf(90, 260, 430, 600, 900, 1400)
    return numbers.withIndex().associate { (index, frame) -> frame to "%02d".format(index + 1) }
}

/** "auto" или "auto:240,60000" — сколько кадров писать после итога и предел кадров. */
private fun parseAuto(value: String): ScreenshotRunner.AutoShots {
    val n = value.substringAfter(":", "").split(",").map { it.trim().toIntOrNull() }
    val d = ScreenshotRunner.AutoShots()
    return ScreenshotRunner.AutoShots(
        tail = n.getOrNull(0) ?: d.tail,
        max = n.getOrNull(1) ?: d.max,
        ffmpeg = System.getProperty("first.ffmpeg") ?: d.ffmpeg,
    )
}

private fun parseSize(value: String?): Pair<Int, Int> {
    val parts = value?.split("x") ?: return 1280 to 720
    val width = parts.getOrNull(0)?.toIntOrNull() ?: return 1280 to 720
    val height = parts.getOrNull(1)?.toIntOrNull() ?: return 1280 to 720
    return width to height
}
