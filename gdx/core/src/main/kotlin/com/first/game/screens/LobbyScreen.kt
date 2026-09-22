package com.first.game.screens

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.scenes.scene2d.Stage
import com.badlogic.gdx.scenes.scene2d.ui.Label
import com.badlogic.gdx.scenes.scene2d.ui.Table
import com.badlogic.gdx.utils.Align
import com.badlogic.gdx.utils.viewport.ExtendViewport
import com.first.game.FirstGame
import com.first.game.i18n.Strings
import com.first.game.net.NetResult
import com.first.game.net.RoomInfo
import com.first.game.net.RoomsApi
import com.first.game.ui.Palette
import com.first.game.ui.drawCover
import com.first.game.ui.menuButton
import ktx.app.KtxScreen

/**
 * Ожидание соперника в своей комнате.
 *
 * Код комнаты показан крупно: его диктуют другу голосом или пересылают, и он
 * должен читаться с одного взгляда. Комната опрашивается по таймеру — живая
 * подписка ради одного события того не стоит.
 */
class LobbyScreen(private val game: FirstGame, private val room: RoomInfo) : KtxScreen {

    private val stage = Stage(ExtendViewport(WORLD_WIDTH, WORLD_HEIGHT), game.batch)
    private val theme = game.theme
    private val root = Table()

    private var pollTimer = 0f
    private var message = ""
    private var leaving = false

    /** Сколько ещё показывать отметку «скопировано». */
    private var copiedFor = 0f

    init {
        stage.addActor(root)
        build()
    }

    override fun show() {
        Gdx.input.inputProcessor = stage
    }

    override fun render(delta: Float) {
        Gdx.gl.glClearColor(Palette.SHADOW.r, Palette.SHADOW.g, Palette.SHADOW.b, 1f)
        Gdx.gl.glClear(GL20.GL_COLOR_BUFFER_BIT)
        game.sound.update(delta)

        game.assets.background("bg_menu")?.let { texture ->
            game.batch.projectionMatrix = stage.viewport.camera.combined
            game.batch.begin()
            game.batch.setColor(1f, 1f, 1f, 1f)
            game.batch.drawCover(texture, stage.viewport.worldWidth, stage.viewport.worldHeight)
            game.batch.end()
        }

        if (copiedFor > 0f) {
            copiedFor -= delta
            if (copiedFor <= 0f) build()
        }

        if (!leaving) {
            pollTimer += delta
            if (pollTimer >= POLL_SECONDS) {
                pollTimer = 0f
                checkRoom()
            }
        }

        stage.act(delta)
        stage.draw()
    }

    override fun resize(width: Int, height: Int) {
        stage.viewport.update(width, height, true)
        build()
    }

    override fun dispose() = stage.dispose()

    /** Как только сервер посадил гостя и начал партию, уходим за стол. */
    private fun checkRoom() {
        RoomsApi.state(room.id) { result ->
            when (result) {
                is NetResult.Ok -> {
                    val matchId = result.value.matchId
                    if (matchId != null) {
                        game.startNetGame(matchId)
                    } else if (result.value.status == "closed") {
                        message = errorText("room_not_found")
                        build()
                    }
                }
                is NetResult.Fail -> {
                    // Сеть моргнула — не повод выкидывать хозяина из комнаты,
                    // следующий опрос через пару секунд.
                    Gdx.app.log("net", "комната ${room.code}: ${result.code}")
                    if (result.code != "offline") {
                        message = errorText(result.code)
                        build()
                    }
                }
            }
        }
    }

    private fun copyCode() {
        Gdx.app.clipboard.contents = room.code
        copiedFor = COPIED_SECONDS
        build()
    }

    private fun leave() {
        leaving = true
        RoomsApi.leave(room.id) { game.showOnline() }
    }

    private fun build() {
        root.clear()
        root.setFillParent(true)
        root.center()

        val worldHeight = stage.viewport.worldHeight
        val worldWidth = stage.viewport.worldWidth
        val gap = worldHeight * 0.02f
        val capSize = (worldHeight * 0.05f).coerceIn(26f, 40f)
        val buttonWidth = (worldWidth * 0.3f).coerceIn(240f, 420f)
        val buttonHeight = (worldHeight * 0.085f).coerceIn(44f, 70f)
        onPaper(worldWidth, worldHeight)

        root.add(Label(Strings["online.waiting.title"], theme.titleLarge).apply {
            color = Palette.INK_ACCENT
            setAlignment(Align.center)
        }).padBottom(gap).row()

        root.add(Label(Strings["online.code"], theme.bodyMuted)).padBottom(gap * 0.3f).row()
        root.add(Label(room.code, theme.titleLarge).apply { color = Palette.INK_ACCENT })
            .padBottom(gap * 0.4f).row()

        // Код диктуют голосом или пересылают, поэтому его нужно уметь забрать
        // из игры: выделить текст на холсте нельзя, это не веб-страница.
        val copyLabel = if (copiedFor > 0f) Strings["online.copied"] else Strings["online.copy_code"]
        root.add(
            menuButton(theme, game.assets, game.sound, copyLabel, null, capSize, buttonWidth) { copyCode() },
        ).size(buttonWidth, buttonHeight).padBottom(gap).row()

        root.add(Label(message.ifEmpty { Strings["online.waiting.body"] }, theme.body).apply {
            setAlignment(Align.center)
            wrap = true
        }).width(worldWidth * 0.5f).padBottom(gap * 1.5f).row()

        root.add(
            menuButton(theme, game.assets, game.sound, Strings["online.leave"], null, capSize, buttonWidth) { leave() },
        ).size(buttonWidth, buttonHeight).row()
    }

    /**
     * Содержимое экрана — на листе из блокнота посреди стола (E9): прямо по
     * картине клуба почерк не читается.
     */
    private fun onPaper(worldWidth: Float, worldHeight: Float) {
        if (!game.assets.table.available) return
        root.setFillParent(false)
        root.setBounds(worldWidth * 0.2f, worldHeight * 0.03f, worldWidth * 0.6f, worldHeight * 0.94f)
        root.background = theme.modalFrame
        root.pad(worldHeight * 0.1f, worldWidth * 0.04f, worldHeight * 0.05f, worldWidth * 0.04f)
    }

    private companion object {
        const val WORLD_WIDTH = 1280f
        const val WORLD_HEIGHT = 720f

        /** Чаще незачем: партия начинается ровно один раз. */
        const val POLL_SECONDS = 2f

        /** Сколько держится отметка «скопировано». */
        const val COPIED_SECONDS = 1.6f
    }
}
