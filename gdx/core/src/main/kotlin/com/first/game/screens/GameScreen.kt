package com.first.game.screens

import com.badlogic.gdx.Gdx
import com.badlogic.gdx.Input
import com.badlogic.gdx.graphics.Color
import com.badlogic.gdx.graphics.GL20
import com.badlogic.gdx.graphics.g2d.Batch
import com.badlogic.gdx.graphics.g2d.GlyphLayout
import com.badlogic.gdx.math.Interpolation
import com.badlogic.gdx.math.MathUtils
import com.badlogic.gdx.math.Rectangle
import com.badlogic.gdx.scenes.scene2d.Actor
import com.badlogic.gdx.scenes.scene2d.Group
import com.badlogic.gdx.scenes.scene2d.InputEvent
import com.badlogic.gdx.scenes.scene2d.InputListener
import com.badlogic.gdx.scenes.scene2d.Stage
import com.badlogic.gdx.scenes.scene2d.actions.Actions
import com.badlogic.gdx.scenes.scene2d.ui.Label
import com.badlogic.gdx.scenes.scene2d.ui.TextButton
import com.badlogic.gdx.scenes.scene2d.utils.ClickListener
import com.badlogic.gdx.utils.viewport.ExtendViewport
import com.first.game.DebugTrace
import com.first.game.FirstGame
import com.first.game.GamePrefs
import com.first.game.SaveGame
import com.first.game.SavedGame
import com.first.game.audio.SoundManager
import com.first.game.domain.ChoiceKind
import com.first.game.domain.Command
import com.first.game.domain.EndReason
import com.first.game.domain.GameEngine
import com.first.game.domain.GameEvent
import com.first.game.domain.GameState
import com.first.game.domain.Letter
import com.first.game.domain.Phase
import com.first.game.domain.Rules
import com.first.game.domain.SeededRng
import com.first.game.domain.Side
import com.first.game.domain.ai.aiPolicy
import com.first.game.i18n.Strings
import com.first.game.net.MatchClient
import com.first.game.net.NetStatus
import com.first.game.ui.AnimationDirector
import com.first.game.ui.BoardLayout
import com.first.game.ui.CardActor
import com.first.game.ui.ForbidBanner
import com.first.game.ui.GlowActor
import com.first.game.ui.Palette
import com.first.game.ui.TurnTimer
import com.first.game.ui.drawCover
import com.first.game.ui.table.Dice3D
import com.first.game.ui.table.LiftArc
import com.first.game.ui.table.LiftTo
import com.first.game.ui.table.Notepad
import com.first.game.ui.table.PlaneGroup
import com.first.game.ui.table.TableFx
import com.first.game.ui.table.TableLayout
import com.first.game.ui.table.TablePainter
import com.first.game.ui.table.TableSpace
import com.first.game.ui.table.TokenActor
import com.first.game.ui.table.Strike
import ktx.app.KtxScreen

/**
 * Игровой экран: стол, рука и все анимации.
 *
 * Разделение обязанностей строгое: движок считает правила и отдаёт события,
 * экран их проигрывает и перерисовывает доску. Никакой игровой логики здесь нет.
 */
class GameScreen(
    private val game: FirstGame,
    private val autoPlay: Boolean = false,
    /** Отложенная партия: экран открывается сразу в ней, без раздачи. */
    private val resumed: SavedGame? = null,
    /**
     * Сетевая партия. Когда она задана, правил экран не считает вовсе: ходы
     * уходят на сервер, а состояние и события приходят оттуда же.
     */
    private val net: MatchClient? = null,
) : KtxScreen {

    private val online: Boolean get() = net != null

    /** Ход отправлен и ответа ещё нет: новых касаний в это время не принимаем. */
    private val sending: Boolean get() = net?.busy == true

    private val assets = game.assets
    private val theme = game.theme
    private val stage = Stage(ExtendViewport(WORLD_WIDTH, WORLD_HEIGHT), game.batch)

    // Сид из first.seed воспроизводит партию для съёмки судьёй (см. DebugTrace).
    private val engine = GameEngine(SeededRng(DebugTrace.seed ?: System.currentTimeMillis()))
    private val policy = aiPolicy(GamePrefs.difficulty, SeededRng(DebugTrace.seed?.plus(1) ?: System.nanoTime()))

    /** В режиме автоигры за игрока тоже ходит ИИ — так проверяются все анимации подряд. */
    private val autoPolicy = aiPolicy(GamePrefs.difficulty, SeededRng(DebugTrace.seed?.plus(17) ?: (System.nanoTime() + 17)))
    // На столе клуба всё медленнее (E9 р.1): эффекты, добор и сброс не успевали читаться.
    private val director = AnimationDirector({ GamePrefs.animationSpeed }) { if (club) CLUB_TEMPO else 1f }

    private var state: GameState
    private var layout = BoardLayout(WORLD_WIDTH, WORLD_HEIGHT)

    private val boardGroup = Group()

    /**
     * Стол светлого клуба (E9). В альбомной раскладке карты, жетоны и полёты живут
     * в плоскости коврика и выводятся в перспективе картины; в портретной — старая
     * плоская раскладка ([BoardLayout]), для неё художник не задаётся.
     */
    private val painter = TablePainter(TableSpace(WORLD_WIDTH, WORLD_HEIGHT))
    private val clubPlate: com.first.game.ui.table.ClubPlate
        get() = if (layout.portrait) com.first.game.ui.table.ClubPlate.PORTRAIT else com.first.game.ui.table.ClubPlate.LANDSCAPE
    private val table = TableLayout()
    private val club: Boolean get() = assets.table.available && assets.background(clubPlate.texture) != null
    private val cardGroup = PlaneGroup()

    /** Жетоны, которые лежат на столе между ходами: маркер хода, запрет, ловушки. */
    private val tokenGroup = PlaneGroup()
    private val fxGroup = PlaneGroup()
    private val tableFx = TableFx(assets.table, { if (club) painter.space else null }) { assets.vfxRegion(it) }
    private val dice = Dice3D(assets.table)
    private val coffee = com.first.game.ui.table.Coffee { if (club) painter.space else null }

    /** Предметы, вырезанные из картины (§7): фигурки, кубики, миска, кружка, блокнот. */
    private val props = com.first.game.ui.table.TableProps(assets.table, { if (club) painter.space else null }, tableFx)
        .also { it.coffee = coffee }
    private val dragon = com.first.game.ui.table.Dragon(assets.table, { if (club) painter.space else null }) { x, y ->
        tableFx.puff(x, y)
    }

    /** Фигурки сторон: реакции светом поверх картины (03 §6), раздумье противника. */
    /** Лоток сброса в портрете — предмет мира под стопками (в альбоме он на картине). */
    private val discardTray = com.first.game.ui.table.DiscardTray({ if (club) painter.space else null }) { if (club) table.trayFloor() else null }
    private val figurines = com.first.game.ui.table.Figurines(assets.table, { if (club) painter.space else null }, tableFx, props)

    /**
     * Фоновая жизнь (pipeline §5): мелочи раз в 0.9–2.8 с и акценты раз в 7–10 с
     * поверх петель покоя. Пока идёт событие, расписание стоит.
     */
    private val idleLife = com.first.game.ui.table.IdleLife(
        micro = listOf(
            { handActors.filter { it.isVisible }.takeIf { it.isNotEmpty() }?.let { it[MathUtils.random(it.size - 1)].fidget() } },
            { figurines.sparkle(Side.YOU) },
            { tableFx.moteGlint() },
            { tableFx.steamPuff() },
            { figurines.sparkle(Side.AI) },
            { props.idleDie() },
            { props.idleBowl() },
        ),
        accents = listOf(
            { figurines.ponder(Side.AI) },
            { dragon.react(com.first.game.ui.table.Dragon.Mood.PUFF) },
            { tableFx.lampSwing(12f) },
            { coffee.shake(0.7f); tableFx.steamPuff() },
            { figurines.ponder(Side.YOU) },
            { props.idleFigure(Side.AI) },
            { props.idleFigure(Side.YOU) },
        ),
    )

    /** Раздумье противника над выбором: по какой из целей сейчас «водит взглядом». */
    private var intentTimer = 0f
    private var intentIndex = 0

    /**
     * Язык удара (pipeline-rules §2–3): все события стола собираются из одних
     * тактов — блик, рывок со шлейфом, стоп-кадр, звезда, осколки, толчок, соседи.
     */
    private val strike = com.first.game.ui.table.Strike(
        tableFx, { if (club) painter.space else null }, { director.duration(it) }, fxGroup,
        { ghostOf(it) },
        { tokenGroup.children.toList() + cardGroup.children.filter { it is CardActor && it !in handActors } },
    ) { coffee.shake(it); figurines.jolt(it) }

    /** Маркер хода — один на партию: переезжает между гнёздами, а не пересоздаётся. */
    private var marker: TokenActor? = null
    private var markerSide: Side? = null

    /** Ловушки в том виде, в каком они уже показаны на столе, — по стороне-жертве. */
    private val shownTraps = mutableMapOf<Side, Int>()

    /**
     * Жетон разыгранного действия (I у колоды, R у сброса), который ждёт своего
     * исхода: взятой карты, возвращённой карты или «выдохся». Потом поднимается.
     */
    private val actionTokens = mutableMapOf<Side, TokenActor>()
    private val uiGroup = Group()

    /** Всплывающие окна: их затемнение перехватывает касания по всей площади. */
    private val dialogGroup = Group()

    /**
     * Слой поверх диалогов. Кнопка правил живёт здесь, потому что забыть эффект
     * карты проще всего именно в момент выбора цели — тогда правила и нужны.
     * Порядок слоёв задан один раз и не зависит от того, кто когда добавился.
     */
    private val topGroup = Group()

    private var elapsedSeconds = 0f

    /** Сколько осталось на ход по данным сервера: в сетевой партии есть тайм-аут. */
    private var secondsLeft = 0f
    private var netStatus = NetStatus.POLLING
    private var netMessage = ""
    private val captionLayout = com.badlogic.gdx.graphics.g2d.GlyphLayout()

    /** Обратный отсчёт хода: рисуется поверх стола на последних секундах. */
    private val turnTimer = TurnTimer(assets, theme)
    private val candle = com.first.game.ui.table.CandleTimer(assets.table)

    /** Показ таймера без сетевой партии: секунды идут по кругу. Для отладки вида. */
    private val demoTimer = game.timerDemo
    private var demoSeconds = 9.4f
    private var aiDelay = 0f
    private val hudOverlay = HudOverlay()
    private var hudHint: Group? = null
    private var choiceDialog: Group? = null
    private var pauseDialog: Group? = null
    private var menuButton: com.badlogic.gdx.scenes.scene2d.ui.Button? = null
    private var rulesButton: TextButton? = null
    private val overlay = com.first.game.ui.Overlay(stage, theme, assets, game.sound)
    private var resultDialogShown = false

    /** Отладочный показ выбора остановил партию (см. first.overlay=steal|recover). */
    private var debugFrozen = false

    /**
     * Отложенные изменения доски.
     *
     * Движок применяет весь ход разом и отдаёт финальное состояние, а экран
     * проигрывает события по очереди. Если рисовать прямо из состояния, любое
     * изменение видно с первого кадра: взятая карта появляется в руке ещё до того,
     * как прилетит из колоды, а разыгранная исчезает раньше своего полёта.
     *
     * Поэтому вся пачка событий резервируется заранее, и каждое отпускается ровно
     * тогда, когда его анимация отыграла. Доска рисуется из состояния с поправкой
     * на эти списки.
     */
    private val pendingHandOps = mutableListOf<HandOp>()

    /** Положение карты руки до пересборки — чтобы рука перестраивалась плавно. */
    private class HandPose(val letter: Letter?, val rect: Rectangle, val rotation: Float)

    /** Куда только что приземлилась летевшая карта: с этого места она встаёт в руку. */
    private var lastLanding: HandPose? = null

    /** Раздача закончилась — рука при пересборке переворачивается лицом по одной карте. */
    private var flipDealt = false

    /** Карты руки игрока в порядке раскладки: события адресуют их по индексу. */
    private val handActors = mutableListOf<CardActor>()

    /** Текущая яркость руки — догоняет цель плавно (см. render). */
    private var handShade = 1f
    private var handGlow = 0f

    private val pendingSpace = mutableListOf<Pair<Side, Letter>>()
    private val leavingSpace = mutableListOf<Pair<Side, Letter>>()
    private val pendingDiscard = mutableListOf<Pair<Side, Letter>>()

    /** Верхние карты стопок сброса на столе клуба: их пересобирают отдельно от доски (R2-01). */
    private val discardActors = mutableMapOf<Side, CardActor>()

    /**
     * Длящиеся эффекты в том виде, в каком они уже показаны на столе.
     *
     * Из состояния их взять нельзя по той же причине, что и руку: движок применяет
     * ход целиком, и печать запрета появилась бы в тот кадр, когда карту F только
     * понесли на стол, а исчезла бы раньше, чем запрещённая карта дёрнулась и
     * улетела в сброс. Ключ — сторона, на которой эффект висит.
     */
    private val shownForbid = mutableMapOf<Side, Letter>()

    /** Печать появилась только что — при сборке доски ей добавляется «хлопок». */
    private var forbidPopOn: Side? = null

    init {
        DebugTrace.seed?.let { MathUtils.random.setSeed(it) }
        val start = engine.newGame()
        // В сетевой партии расклад присылает сервер. До первого ответа на столе
        // пусто: показывать свою раздачу было бы враньём, её тут же заменят.
        state = when {
            net != null -> emptyTable(start.state)
            resumed != null -> resumed.state
            else -> start.state
        }
        elapsedSeconds = resumed?.elapsedSeconds ?: 0f
        // Отложенная партия открывается без событий, поэтому висящие эффекты
        // берутся прямо из состояния: показывать их нечему было бы.
        for (side in Side.entries) {
            state.traps.forbidOn(side)?.let { shownForbid[side] = it }
        }
        for (side in Side.entries) shownTraps[side] = state.traps.trapsOn(side)
        stage.addActor(boardGroup)
        stage.addActor(cardGroup)
        stage.addActor(tokenGroup)
        stage.addActor(fxGroup)
        stage.addActor(tableFx)
        stage.addActor(uiGroup)
        stage.addActor(dialogGroup)
        stage.addActor(topGroup)
        boardGroup.addActor(BoardBackground())
        // Живые предметы картины: кофе в кружке и дракончик (E9 р.1). Фигурки игроков нарисованы
        // на самой картине и неподвижны (E9 р.6: анимация фигурок отвергнута). Только на столе клуба.
        boardGroup.addActor(props)
        boardGroup.addActor(discardTray)
        boardGroup.addActor(dragon)
        boardGroup.addActor(figurines)
        uiGroup.addActor(hudOverlay)
        addMenuButton()
        addRulesButton()
        placeHud()
        stage.addListener(object : InputListener() {
            override fun touchDown(event: InputEvent?, x: Float, y: Float, pointer: Int, button: Int): Boolean {
                game.sound.unlock()
                // Тап анимацию не пропускает (Rail 04.12): пропуск доигрывал добор и эффекты
                // мгновенно — новая карта просто возникала в руке, эффект обрывался.
                return false
            }
        })
        // Продолженная партия не переигрывает раздачу: доска собирается сразу.
        if (resumed == null && net == null) enqueue(start.events)
        syncBoard()
        net?.let(::connect)
    }

    // ------------------------------------------------------------ сетевая игра

    /** Пустой стол: заглушка на те доли секунды, пока не пришёл первый вид. */
    private fun emptyTable(sample: GameState): GameState = GameState(
        you = com.first.game.domain.SideState(),
        ai = com.first.game.domain.SideState(),
        turn = sample.turn,
        firstPlayer = sample.firstPlayer,
        firstTurnDone = true,
    )

    /**
     * Обратный отсчёт хода и состояние связи.
     *
     * Часы клиента и сервера расходятся, поэтому счётчик здесь — оценка;
     * решение о просрочке принимает только сервер. Как время вышло, просим его
     * засчитать тайм-аут: ждущая сторона в этот момент как раз онлайн.
     */
    /** Часы хода тикают и в те кадры, когда сервер молчит. */
    private fun tickTurnClock(delta: Float) {
        if (secondsLeft <= 0f) return
        secondsLeft -= delta
        if (secondsLeft <= 0f && state.actingSide == Side.AI) net?.claimTimeout()
    }

    /**
     * Ник соперника и состояние связи.
     *
     * Обе подписи живут у портретов, а не строкой над столом: центр верха занят
     * счётчиками, а в портретной раскладке там же начинается зона сброса —
     * надпись налезала прямо на неё.
     */
    private fun drawNetStatus(batch: Batch) {
        val rival = net?.opponent?.takeIf { it.isNotEmpty() } ?: demoOpponent()
        if (rival != null) {
            drawPortraitCaption(batch, layout.aiPortrait, rival, Palette.TEXT_MUTED)
        }

        val connection = when {
            netMessage.isNotEmpty() -> netMessage
            netStatus == NetStatus.OFFLINE -> Strings["online.reconnecting"]
            netStatus == NetStatus.POLLING -> Strings["online.polling"]
            else -> null
        }
        // Про связь говорим только когда с ней что-то не так.
        if (connection != null) {
            drawPortraitCaption(batch, layout.youPortrait, connection, Palette.school(Letter.S))
        }
    }

    /** Подпись под портретом, по его центру и не шире стола. */
    private fun drawPortraitCaption(batch: Batch, portrait: Rectangle, text: String, color: Color) {
        // На столе клуба подпись — почерком тёмными чернилами по дереву.
        val font = if (club) assets.handFont else theme.bodyMuted.font
        val scale = (portrait.width * 0.22f / font.capHeight).coerceIn(0.4f, 1f)
        font.data.setScale(scale)
        font.color = if (club) Palette.INK else Palette.rgba(color, 0.92f)
        captionLayout.setText(font, text)

        // Длинную подпись ужимаем: «Медленная связь» втрое шире портрета и
        // иначе ложится на рамку игровой зоны.
        val maxWidth = portrait.width * 2.4f
        if (captionLayout.width > maxWidth) {
            font.data.setScale(scale * maxWidth / captionLayout.width)
            captionLayout.setText(font, text)
        }
        // По центру портрета, но не за краем экрана: портреты стоят у самой
        // кромки, а подпись про связь заметно шире их.
        val pad = layout.worldWidth * 0.01f
        val x = (portrait.x + (portrait.width - captionLayout.width) / 2f)
            .coerceIn(pad, maxOf(pad, layout.worldWidth - captionLayout.width - pad))
        font.draw(batch, captionLayout, x, portrait.y - portrait.height * 0.06f)
        font.data.setScale(1f)
        font.color = Color.WHITE
    }

    /** В демо-режиме таймера ник подставляем, чтобы видеть раскладку целиком. */
    private fun demoOpponent(): String? = if (demoTimer) "Хозяин" else null

    private fun connect(client: MatchClient) {
        client.onView = { view ->
            // Сервер присылает состояние уже в нашей перспективе, поэтому доска
            // и анимации работают ровно так же, как в игре против ИИ.
            state = view.state
            secondsLeft = view.secondsLeft
            for (side in Side.entries) {
                state.traps.forbidOn(side)?.let { shownForbid[side] = it }
                if (view.events.isEmpty()) shownTraps[side] = state.traps.trapsOn(side)
            }
            if (view.events.isEmpty()) syncBoard() else enqueue(view.events)
        }
        client.onStatus = { status -> netStatus = status }
        client.onError = { code -> netMessage = errorText(code) }
        client.start()
    }

    /**
     * Круглая кнопка возврата в меню. На телефоне клавиши Esc нет, и без неё
     * выйти из партии можно было только системной кнопкой «назад».
     */
    private fun addMenuButton() {
        val icon = assets.icon("menu") ?: return
        val button = com.badlogic.gdx.scenes.scene2d.ui.Button(
            com.badlogic.gdx.scenes.scene2d.utils.TextureRegionDrawable(assets.roundButtonUp),
            com.badlogic.gdx.scenes.scene2d.utils.TextureRegionDrawable(assets.roundButtonDown),
        )
        button.add(com.badlogic.gdx.scenes.scene2d.ui.Image(icon)).grow()
        button.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                showPauseDialog()
            }
        })
        menuButton = button
        uiGroup.addActor(button)
        placeMenuButton()
    }

    /**
     * Кнопка правил рядом с колодой.
     *
     * Новички забывают способности карт, а окно правил до сих пор жило только
     * в меню — чтобы его открыть, приходилось выходить из партии.
     */
    private fun addRulesButton() {
        val button = TextButton(Strings["menu.rules"], theme.buttonCompact)
        button.label.setFontScale(RULES_BUTTON_SCALE)
        button.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                overlay.showRules()
            }
        })
        rulesButton = button
        topGroup.addActor(button)
        placeRulesButton()
    }

    /** Границы HUD нужны не для отрисовки, а чтобы он ловил касания по счётчикам. */
    private fun placeHud() {
        hudOverlay.setBounds(layout.hud.x, layout.hud.y, layout.hud.width, layout.hud.height)
    }

    /**
     * Описание счётчика под его иконкой.
     *
     * Значки в верхней строке ничего не поясняют сами по себе, а новичку неочевидно,
     * где чья колода и что означает дробь.
     */
    private fun showHudHint(key: String, anchor: Rectangle) {
        hideHudHint()
        val width = (layout.worldWidth * 0.22f).coerceIn(200f, 340f)
        val pad = width * 0.07f
        val label = overlay.wrapped(Strings[key])
        // Подсказка служебная и висит поверх стола: шрифт мельче, чем в правилах.
        label.setFontScale(HUD_HINT_FONT)
        label.setWidth(width - pad * 2f)
        val height = label.prefHeight + pad * 2f

        val x = (anchor.x + anchor.width / 2f - width / 2f)
            .coerceIn(pad, layout.worldWidth - width - pad)
        val y = (anchor.y - height - pad * 0.5f).coerceAtLeast(pad)

        val group = Group()
        group.setBounds(x, y, width, height)
        val panel = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.panelStone)
        panel.setBounds(0f, 0f, width, height)
        group.addActor(panel)
        label.setBounds(pad, pad, width - pad * 2f, height - pad * 2f)
        group.addActor(label)
        group.color.a = 0f
        group.addAction(
            Actions.sequence(
                Actions.fadeIn(0.12f),
                Actions.delay(HUD_HINT_TIME),
                Actions.fadeOut(0.2f),
                Actions.run { hideHudHint() },
            ),
        )
        topGroup.addActor(group)
        hudHint = group
    }

    private fun hideHudHint() {
        hudHint?.remove()
        hudHint = null
    }

    private fun placeRulesButton() {
        val button = rulesButton ?: return
        val rect = layout.rulesButton
        button.setBounds(rect.x, rect.y, rect.width, rect.height)
    }

    private fun placeMenuButton() {
        val button = menuButton ?: return
        val size = layout.hud.height * 0.86f
        button.setBounds(
            layout.worldWidth - size - layout.hud.height * 0.25f,
            layout.hud.y + (layout.hud.height - size) / 2f,
            size,
            size,
        )
    }

    override fun show() {
        // Отладка вида: -Dfirst.overlay=pause|choice открывает блокнот паузы или
        // жетоны выбора сразу, чтобы снять их скриншотом без кликов.
        when (game.bootOverlay) {
            "pause" -> stage.addAction(Actions.delay(0.5f, Actions.run { showPauseDialog() }))
            "choice" -> stage.addAction(Actions.delay(0.5f, Actions.run {
                // Отладочный показ не привязан к партии: иначе его снимет advance().
                if (club) showChoiceTokens(Letter.ALL, Strings["choice.forbid"]).also { choiceDialog = null }
            }))
        }
        Gdx.input.inputProcessor = stage
        Gdx.input.setCatchKey(Input.Keys.BACK, true)
        game.sound.playMusic(SoundManager.Track.BATTLE)
    }

    override fun render(frameDelta: Float) {
        // Отладка: -Dfirst.fixedstep — ровно 1/60 с на кадр, чтобы снимать анимацию покадрово.
        val delta = if (FIXED_STEP) 1f / 60f else frameDelta
        elapsedSeconds += delta
        net?.update(delta)
        if (online) tickTurnClock(delta)
        Gdx.gl.glClearColor(Palette.SHADOW.r, Palette.SHADOW.g, Palette.SHADOW.b, 1f)
        Gdx.gl.glClear(GL20.GL_COLOR_BUFFER_BIT)
        game.sound.update(delta)

        if (Gdx.input.isKeyJustPressed(Input.Keys.ESCAPE) || Gdx.input.isKeyJustPressed(Input.Keys.BACK)) {
            // Открытые правила закрываются первым нажатием, дальше спрашиваем о выходе.
            when {
                overlay.isOpen -> overlay.close()
                pauseDialog != null -> dismissPauseDialog()
                else -> showPauseDialog()
            }
            return
        }

        advance(delta)
        com.first.game.ui.IdleClock.advance(delta)
        idleLife.update(delta, club && director.isIdle && !state.isOver)
        stage.act(delta)
        // Яркость руки меняется плавно, ~0.18 с (R0-14): рука пересобирается новыми
        // актёрами, и флаг «приглушена» переключался за один кадр.
        val handTarget = if (handActors.any { it.dimmed }) HAND_DIM else 1f
        handShade += (handTarget - handShade) * (delta / 0.06f).coerceAtMost(1f)
        // Обводка «можно» проявляется за ~0.25 с, а не включается за кадр.
        val glowTarget = if (handActors.any { it.playable && !it.dimmed }) 1f else 0f
        handGlow += (glowTarget - handGlow) * (delta / 0.08f).coerceAtMost(1f)
        for (card in handActors) {
            card.shadeOverride = handShade
            card.glowOverride = handGlow
        }
        DebugTrace.busy = !director.isIdle
        dice.update(delta)

        // Тряска стола (E3): камера на кадр смещается на затухающую амплитуду.
        val camera = stage.viewport.camera
        val baseX = camera.position.x
        val baseY = camera.position.y
        val sx = tableFx.shakeX
        val sy = tableFx.shakeY
        camera.position.add(sx, sy, 0f)
        // Толчок L3–L4 наклоняет стол (04 §5); камера приближается ровно настолько,
        // насколько стол сейчас сдвинут, чтобы сдвиг и наклон не открывали край картины.
        // Приближение идёт вместе с толчком — «удар камерой». Масштаб общий для всего кадра.
        val tilt = tableFx.tilt
        val baseZoom = (camera as com.badlogic.gdx.graphics.OrthographicCamera).zoom
        val margin = maxOf(
            kotlin.math.abs(sx) / (stage.viewport.worldWidth / 2f),
            kotlin.math.abs(sy) / (stage.viewport.worldHeight / 2f),
        ) * 1.1f
        camera.zoom = baseZoom * (1f - kotlin.math.abs(tilt) * 0.03f - margin)
        if (tilt != 0f) camera.rotate(tilt)
        camera.update()
        stage.draw()
        if (dice.active) {
            game.batch.projectionMatrix = camera.combined
            game.batch.begin()
            dice.drawShadows(game.batch)
            game.batch.end()
            dice.draw(camera)
        }
        camera.position.set(baseX, baseY, camera.position.z)
        // Сбрасываем ориентацию точно, а не обратным поворотом: так ошибка не копится.
        camera.up.set(0f, 1f, 0f)
        camera.direction.set(0f, 0f, -1f)
        camera.zoom = baseZoom
        camera.update()

        drawTurnTimer(delta)
    }

    /**
     * Обратный отсчёт рисуется последним и только на исходе времени: пока его
     * много, счётчик над столом лишь мешает смотреть на карты.
     */
    private fun drawTurnTimer(delta: Float) {
        if (!online && !demoTimer) return
        val seconds = if (demoTimer) {
            demoSeconds = (demoSeconds - delta).let { if (it <= 0.2f) 9.4f else it }
            demoSeconds
        } else {
            if (state.isOver) 0f else secondsLeft
        }

        // Ждут того, чей портрет и подсвечен: у него же появляется отсчёт.
        val portrait = if (state.actingSide == Side.YOU) layout.youPortrait else layout.aiPortrait
        game.batch.projectionMatrix = stage.viewport.camera.combined
        game.batch.begin()
        if (club) {
            // Свеча рядом с маркером хода ждущей стороны (E6 р.3): ход и его время
            // читаются в одном месте.
            val (mx, my) = table.socket(state.actingSide, TableLayout.Socket.MARKER)
            val base = painter.space.toWorld(mx + CANDLE_OFFSET, my - table.socketDiameter * 0.4f)
            candle.draw(game.batch, delta, seconds, base.x, base.y, CANDLE_HEIGHT)
        } else {
            turnTimer.draw(game.batch, seconds, portrait)
        }
        drawNetStatus(game.batch)
        game.batch.end()
    }

    override fun resize(width: Int, height: Int) {
        stage.viewport.update(width, height, true)
        layout = BoardLayout(stage.viewport.worldWidth, stage.viewport.worldHeight)
        painter.space = TableSpace(layout.worldWidth, layout.worldHeight, clubPlate)
        table.portrait = layout.portrait
        val tablePainter = painter.takeIf { club }
        cardGroup.painter = tablePainter
        tokenGroup.painter = tablePainter
        fxGroup.painter = tablePainter
        uiGroup.isVisible = !club
        rulesButton?.isVisible = !club
        syncBoard()
        placeMenuButton()
        placeRulesButton()
        placeHud()
        hideHudHint()
        choiceDialog?.let { it.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight) }
    }

    /**
     * Сворачивание приложения — на телефоне игру чаще всего закрывают именно так,
     * и без сохранения здесь партия просто пропадёт.
     */
    override fun pause() {
        // Сетевую партию хранит сервер: она продолжится сама, где бы игрок
        // ни открыл игру снова.
        if (!online && !state.isOver) SaveGame.save(state, elapsedSeconds)
    }

    override fun dispose() {
        net?.stop()
        dice.dispose()
        props.dispose()
        discardTray.dispose()
        stage.dispose()
    }

    // ------------------------------------------------------------ игровой цикл

    /** Двигает партию вперёд, когда анимации отыграли и решение за нами или за ИИ. */
    private fun advance(delta: Float) {
        // Окно выбора живёт ровно столько, сколько партия ждёт от нас ответа.
        // Раньше его снимало только касание карты: если выбор дошёл до сервера
        // (вымпел уже висит, ход перешёл сопернику), окно оставалось поверх
        // чужого хода, и убрать его можно было только выбрав карту ещё раз.
        // Проверяем до простоя режиссёра: снимать его надо сразу, а не после
        // того, как отыграют анимации собственного выбора.
        if (choiceDialog != null && !(state.phase == Phase.AWAITING_CHOICE && state.actingSide == Side.YOU)) {
            dismissChoiceDialog()
        }

        if (!director.isIdle) return
        if (debugFrozen) return
        // Отладка вида: -Dfirst.overlay=steal|recover — автоигра доходит до момента,
        // когда выбирать есть из чего, замирает и показывает выбор нажатием по картам.
        val probe = game.bootOverlay
        if (club && (probe == "steal" && state.ai.space.size >= 2 || probe == "recover" && state.you.discard.size >= 2)) {
            debugFrozen = true
            val kind = if (probe == "steal") ChoiceKind.STEAL_TARGET else ChoiceKind.RECOVER_LETTER
            val source = if (probe == "steal") state.ai.space else state.you.discard
            showChoiceOnCards(kind, source.mapIndexed { i, l -> com.first.game.domain.ChoiceOption(i, l) }, Strings[if (probe == "steal") "choice.steal" else "choice.recover"])
            choiceDialog = null
            return
        }

        if (state.isOver) {
            if (!resultDialogShown) {
                if (!online) SaveGame.clear()
                showResultDialog()
            }
            return
        }

        if (online) {
            // Ход соперника придёт с сервера; своего выбора ждём диалогом ниже.
            if (state.actingSide != Side.YOU) return
            if (autoPlay) {
                // Проверочный режим: за нас ходит та же эвристика, что и за ИИ.
                aiDelay -= delta
                if (aiDelay <= 0f) {
                    aiDelay = director.duration(AI_THINK_TIME)
                    apply(policy.decide(state))
                }
                return
            }
            // Пока выбор летит на сервер, спрашивать заново нечего: состояние
            // меняется только с ответом, а диалог, открытый сразу после касания,
            // выглядит так, будто карту не выбрали.
            if (state.phase == Phase.AWAITING_CHOICE && choiceDialog == null && !sending) showChoiceDialog()
            return
        }

        if (state.actingSide == Side.AI || autoPlay) {
            if (state.actingSide == Side.AI) aiThinks(delta)
            aiDelay -= delta
            if (aiDelay <= 0f) {
                aiDelay = director.duration(AI_THINK_TIME)
                val brain = if (state.actingSide == Side.AI) policy else autoPolicy
                apply(brain.decide(state))
            }
            return
        }

        if (state.phase == Phase.AWAITING_CHOICE && choiceDialog == null) {
            showChoiceDialog()
        }
    }

    /**
     * Ход игрока.
     *
     * В одиночной партии состояние считается тут же. В сетевой команда уходит
     * на сервер, а состояние меняется только когда он ответит: считать правила
     * на клиенте — значит позволить их подделать.
     */
    private fun apply(command: Command) {
        val client = net
        if (client != null) {
            when (command) {
                is Command.PlayCard -> {
                    // Карта трогается с места сразу, не дожидаясь сервера: иначе
                    // между касанием и первым движением на столе висит пауза, и
                    // касание кажется потерянным.
                    handActors.getOrNull(command.handIndex)
                        ?.addAction(Actions.moveBy(0f, HOVER_LIFT, director.duration(0.1f)))
                    client.play(command.handIndex)
                }

                is Command.ChooseOption -> client.choose(command.optionIndex)
            }
            return
        }
        val result = engine.apply(state, command)
        state = result.state
        enqueue(result.events)
    }

    private fun enqueue(events: List<GameEvent>) {
        // Резервируем всю пачку сразу: иначе пересборка доски между событиями
        // покажет то, что случится только через несколько шагов.
        events.forEach(::reserve)
        var index = 0
        while (index < events.size) {
            // Раздача в начале партии идёт одним залпом: по карте за раз это
            // семь одинаковых перелётов подряд, и рука всё это время пустая.
            if (events[index] is GameEvent.CardDealt) {
                val batch = mutableListOf<GameEvent.CardDealt>()
                while (index < events.size && events[index] is GameEvent.CardDealt) {
                    batch += events[index] as GameEvent.CardDealt
                    index++
                }
                director.enqueue { done ->
                    dealHand(batch) {
                        batch.forEach(::release)
                        syncBoard()
                        // Пауза дожидается, пока рука откроется целиком: следующая
                        // пересборка руки обрывала переворот последних карт (аудит M-02).
                        delay(BEAT_PLAY + FLIP_STEP * 7 + FLIP_HALF * 2, done)
                    }
                }
                continue
            }
            val event = events[index]
            director.enqueue { done ->
                animate(event) {
                    release(event)
                    // Доска догоняет состояние сразу после события, а не после всей
                    // пачки: иначе карта, которую только что разыграли, продолжает
                    // висеть в руке до конца хода и выглядит задвоенной.
                    syncBoard()
                    // Пауза после каждого события. Без неё ход проигрывается одним
                    // непрерывным потоком: взял карту, разыграл, сработала способность,
                    // сбросил лишнее — и глазу негде разделить их.
                    delay(beatAfter(event), done)
                }
            }
            index++
        }
    }

    /** Событие ещё не проиграно: его изменения на доске не показываем. */
    private fun reserve(event: GameEvent) = shift(event, reserve = true)

    /** Событие отыграло: изменение можно показывать. */
    private fun release(event: GameEvent) = shift(event, reserve = false)

    private fun shift(event: GameEvent, reserve: Boolean) {
        // Отпускаются события в том же порядке, в каком резервировались, поэтому
        // снимаем первое совпадение: оно и есть самое раннее неотыгранное.
        fun hand(side: Side, op: HandOp) {
            if (side != Side.YOU) return
            if (reserve) pendingHandOps += op else pendingHandOps.remove(op)
        }

        fun zone(list: MutableList<Pair<Side, Letter>>, side: Side, letter: Letter) {
            if (reserve) list += side to letter else list.remove(side to letter)
        }

        when (event) {
            is GameEvent.CardDealt -> hand(event.side, HandOp.Added(event.letter))
            is GameEvent.CardDrawn -> hand(event.side, HandOp.Added(event.letter))
            is GameEvent.CardRecovered -> hand(event.side, HandOp.Added(event.letter))

            is GameEvent.CardPlayed -> {
                hand(event.side, HandOp.Removed(event.handIndex, event.letter))
                zone(pendingSpace, event.side, event.letter)
            }

            is GameEvent.HandOverflow -> {
                hand(event.side, HandOp.Removed(event.handIndex, event.letter))
                zone(pendingDiscard, event.side, event.letter)
            }

            is GameEvent.CardForbidden -> {
                hand(event.side, HandOp.Removed(event.handIndex, event.letter))
                zone(pendingDiscard, event.side, event.letter)
                // Печать снимается только после того, как карта дёрнулась и улетела.
                if (!reserve) shownForbid.remove(event.side)
            }

            is GameEvent.TrapTriggered -> {
                hand(event.side, HandOp.Removed(event.handIndex, event.letter))
                zone(pendingDiscard, event.side, event.letter)
                // Капкан исчезает со стола вместе со своей анимацией.
                if (!reserve) shownTraps[event.side] = event.trapsLeft
            }

            is GameEvent.CardStolen -> {
                zone(leavingSpace, event.victim, event.letter)
                zone(pendingDiscard, event.victim, event.letter)
            }

            // Флаг снимается вместе с картой, которая его держала.
            is GameEvent.ForbidBroken -> if (!reserve) shownForbid.remove(event.on)

            // Капканы на столе появляются и исчезают вместе со своей анимацией.
            is GameEvent.TrapSet -> if (!reserve) shownTraps[event.on] = event.trapCount
            is GameEvent.TrapFizzled -> if (!reserve) shownTraps[event.side] = event.trapsLeft

            // Запрет ложится на оппонента того, кто разыграл F, а печать встаёт
            // на его карту F — то есть в SPACE наложившей стороны.
            is GameEvent.ForbidSet -> if (!reserve) {
                shownForbid[event.by.other] = event.letter
                forbidPopOn = event.by.other
            }

            else -> Unit
        }
    }

    /**
     * Рука игрока такой, какой её уже показали: без ещё летящих и с ещё не улетевшими.
     *
     * Состояние движка — итог всей пачки, поэтому неотыгранные операции откатываются
     * с конца: индекс ушедшей карты задан относительно руки, какой она была перед
     * этим уходом, и вернуть её на место можно только после более поздних откатов.
     */
    private fun visualHand(): List<Letter> =
        state.you.hand.toMutableList().apply {
            for (op in pendingHandOps.asReversed()) {
                when (op) {
                    is HandOp.Added -> if (isNotEmpty()) removeAt(lastIndex)
                    is HandOp.Removed -> add(op.index.coerceIn(0, size), op.letter)
                }
            }
        }

    private fun visualSpace(side: Side): List<Letter> =
        state.side(side).space.toMutableList().apply {
            pendingSpace.filter { it.first == side }.forEach { remove(it.second) }
            addAll(leavingSpace.filter { it.first == side }.map { it.second })
        }

    private fun visualDiscard(side: Side): List<Letter> =
        state.side(side).discard.toMutableList().apply {
            pendingDiscard.filter { it.first == side }.forEach { remove(it.second) }
        }

    /**
     * Стартовая раздача: все карты вылетают из колоды разом и приземляются вместе.
     *
     * Рубашками вверх — до приземления игрок не должен знать свою руку; открывается
     * она целиком в момент, когда доска пересобирается.
     */
    private fun dealHand(batch: List<GameEvent.CardDealt>, done: () -> Unit) {
        DebugTrace.event("CardDealt x${batch.size}")
        game.sound.play(SoundManager.Sfx.CARD_DRAW)
        val duration = director.duration(DEAL_TIME)
        val yourCards = batch.filter { it.side == Side.YOU }
        val slots = handPlaces(yourCards.size)

        var pending = 0
        var yourIndex = 0
        for (event in batch) {
            val from = deckRect(event.side)
            val (to, turn) = if (event.side == Side.YOU) {
                slots.getOrElse(yourIndex++) { handTarget(Side.YOU) to 0f }
            } else {
                handTarget(Side.AI) to 0f
            }
            val ghost = CardActor(assets, null, faceUp = false)
            ghost.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
            fxGroup.addActor(ghost)
            pending++
            ghost.addAction(
                Actions.sequence(
                    Actions.parallel(
                        Actions.moveTo(to.x, to.y, duration, Interpolation.swing),
                        Actions.sizeTo(to.width, to.height, duration, Interpolation.sine),
                        Actions.rotateTo(turn, duration),
                        LiftArc(if (club) DEAL_ARC else 0f, duration),
                        if (club && event.side == Side.AI) Actions.fadeOut(duration, Interpolation.pow3In) else Actions.delay(0f),
                    ),
                    Actions.run {
                        ghost.remove()
                        if (--pending == 0) {
                            if (yourCards.isNotEmpty()) flipDealt = true
                            done()
                        }
                    },
                ),
            )
        }
        if (pending == 0) done()
    }

    // ------------------------------------------------------------- анимации

    /**
     * Пауза после события, в секундах до умножения на настройку скорости.
     *
     * Срабатывания способностей держатся заметно дольше перемещений: это самое
     * непонятное на экране, и его нужно успеть прочитать.
     */
    private fun beatAfter(event: GameEvent): Float = when (event) {
        is GameEvent.ForbidSet,
        is GameEvent.ForbidBroken,
        is GameEvent.TrapSet,
        is GameEvent.TrapTriggered,
        is GameEvent.CardStolen,
        is GameEvent.CardRecovered,
        is GameEvent.CardForbidden,
        is GameEvent.EffectFizzled,
        is GameEvent.TurnSkipped -> BEAT_ABILITY
        is GameEvent.CardPlayed -> BEAT_PLAY
        is GameEvent.GameStarted, is GameEvent.GameEnded -> 0f
        else -> BEAT_SHORT
    }

    private fun animate(event: GameEvent, done: () -> Unit) {
        DebugTrace.event(event.toString())
        if (club && animateOnTable(event, done)) return
        when (event) {
            is GameEvent.GameStarted -> animateDice(event, done)

            is GameEvent.CardDealt -> flyCard(
                from = deckRect(event.side),
                to = handArrivalSlot(event.side),
                letter = event.letter.takeIf { event.side == Side.YOU },
                sound = SoundManager.Sfx.CARD_DRAW,
                seconds = 0.34f,
                toRotation = handArrivalTurn(event.side),
                flip = club,
                vanish = club && event.side == Side.AI,
                done = done,
            )

            is GameEvent.CardDrawn -> flyCard(
                from = deckRect(event.side),
                to = handArrivalSlot(event.side),
                letter = event.letter.takeIf { event.side == Side.YOU },
                sound = SoundManager.Sfx.CARD_DRAW,
                seconds = 0.38f,
                toRotation = handArrivalTurn(event.side),
                flip = club,
                vanish = club && event.side == Side.AI,
                // T-03: свою добранную карту игрок видит крупно 1.2 с; рука противника скрыта.
                showcase = if (event.side == Side.YOU) table.showcase() else null,
            ) {
                // Добор от I: жетон-росток у колоды сделал своё и поднимается.
                liftActionToken(event.side)
                done()
            }

            is GameEvent.CardPlayed -> flyFromHand(
                side = event.side,
                handIndex = event.handIndex,
                to = spaceSlotFor(event.side, event.letter),
                letter = event.letter,
                sound = SoundManager.Sfx.CARD_PLACE,
                seconds = 0.55f,
                done = {
                    impact(spaceSlotFor(event.side, event.letter), event.letter, event.side)
                    done()
                },
            )

            is GameEvent.CardForbidden -> {
                game.sound.play(SoundManager.Sfx.FORBID_TRIGGER)
                // Печать отработала и сейчас пропадёт: без вспышки её исчезновение
                // происходит где-то сбоку от летящей карты и остаётся незамеченным.
                flashBanner(event.side)
                flyFromHand(
                    side = event.side,
                    handIndex = event.handIndex,
                    to = discardTarget(event.side),
                    letter = event.letter,
                    sound = null,
                    seconds = 0.75f,
                    shake = true,
                    done = done,
                )
            }

            is GameEvent.ForbidSet -> {
                game.sound.play(SoundManager.Sfx.FORBID_CAST)
                pulse(spaceTarget(event.by.other), Palette.school(Letter.F), done)
            }

            is GameEvent.CardRecovered -> {
                // R2-01: верхняя карта сброса уходит из лотка сама — призрак взлетает с
                // её места и под её углом, а стопка сразу пересобирается без неё. Раньше
                // карта была видна дважды (в показе и в лотке) и потом пропадала из лотка.
                if (club) refreshDiscard(event.side)
                flyCard(
                    from = discardTarget(event.side),
                    fromRotation = if (club) table.discardTilt(event.side) else 0f,
                    to = handArrivalSlot(event.side),
                    letter = event.letter,
                    sound = SoundManager.Sfx.RECOVER,
                    seconds = 0.7f,
                    toRotation = handArrivalTurn(event.side),
                    vanish = club && event.side == Side.AI,
                    // E-R: возвращённая карта открыта обоим — крупный показ 0.8 с, потом в руку.
                    showcase = table.showcase(),
                    // ≈0.85 с на экране с темпом стола.
                    showHold = 0.5f,
                    // Стопка сброса уже показывает состояние после возврата: её не прячем,
                    // иначе она исчезает на время полёта и возникает за кадр (R1-02).
                    hideSource = false,
                ) {
                    liftActionToken(event.side)
                    done()
                }
            }

            is GameEvent.CardStolen -> {
                game.sound.play(SoundManager.Sfx.STEAL)
                val victim = spaceSlotFor(event.victim, event.letter)
                assets.vfxRegion("fx_claw_slash")?.let { region ->
                    addGlow(
                        region,
                        victim.x + victim.width / 2f,
                        victim.y + victim.height / 2f,
                        victim.width * 1.7f,
                        1f,
                        Color.WHITE,
                    ) { actor ->
                        actor.rotation = -18f
                        actor.setScale(0.6f)
                        val slash = director.duration(0.8f)
                        actor.addAction(
                            Actions.sequence(
                                Actions.parallel(
                                    Actions.scaleTo(1.2f, 1.2f, slash * 0.6f, Interpolation.pow3Out),
                                    Actions.sequence(Actions.delay(slash * 0.25f), Actions.fadeOut(slash * 0.75f)),
                                ),
                                Actions.run { actor.remove() },
                            ),
                        )
                    }
                }
                flyCard(
                    from = spaceSlotFor(event.victim, event.letter),
                    to = discardTarget(event.victim),
                    letter = event.letter,
                    sound = null,
                    seconds = 0.7f,
                    done = done,
                )
            }

            is GameEvent.TrapSet -> {
                game.sound.play(SoundManager.Sfx.TRAP_SET)
                pulse(handRect(event.on), Palette.school(Letter.T), done)
            }

            is GameEvent.TrapTriggered -> {
                game.sound.play(SoundManager.Sfx.TRAP_SNAP)
                flyFromHand(
                    side = event.side,
                    handIndex = event.handIndex,
                    to = discardTarget(event.side),
                    letter = event.letter.takeIf { event.side == Side.YOU },
                    sound = null,
                    seconds = 0.6f,
                    shake = true,
                    done = done,
                )
            }

            is GameEvent.HandOverflow -> flyFromHand(
                side = event.side,
                handIndex = event.handIndex,
                to = discardTarget(event.side),
                letter = event.letter.takeIf { event.side == Side.YOU },
                sound = SoundManager.Sfx.CARD_DISCARD,
                seconds = 0.45f,
                done = done,
            )

            // Карту F унесли в сброс — вместе с ней срывается и её флаг.
            is GameEvent.ForbidBroken -> {
                game.sound.play(SoundManager.Sfx.FORBID_TRIGGER)
                flashBanner(event.on)
                delay(0.3f, done)
            }

            is GameEvent.TurnBegan -> {
                if (event.side == Side.YOU) game.sound.play(SoundManager.Sfx.TURN_START, pitchVariation = false)
                delay(0.08f, done)
            }

            is GameEvent.GameEnded -> {
                val won = event.outcome.winner == Side.YOU
                game.sound.play(
                    if (won) SoundManager.Sfx.VICTORY else SoundManager.Sfx.DEFEAT,
                    pitchVariation = false,
                )
                delay(0.4f, done)
            }

            else -> done()
        }
    }

    // ------------------------------------------------------- стол клуба (E4, E5)

    /**
     * События, которые на столе клуба показываются предметами, а не вспышками.
     * Возвращает false, если событие проигрывается общим путём (полёты карт).
     *
     * Грамматика E4: состояние — жетон на своём месте (запрет — в гнезде жертвы и
     * замок на карте F, ловушки — в гнезде жертвы), действие — сама карта едет по
     * прямой, а жетон действия (I у колоды, R у сброса, S на угол чужой карты)
     * падает на место, пока оно длится, и поднимается, когда всё сделано.
     */
    private fun animateOnTable(event: GameEvent, done: () -> Unit): Boolean {
        dragonReacts(event)
        figuresReact(event)
        when (event) {
            is GameEvent.GameStarted -> matchIntro { rollDice(event, done) }

            is GameEvent.TurnBegan -> {
                // M-01: затемнение входа снимается вместе с первым ходом.
                liftIntroShade()
                if (event.side == Side.YOU) {
                    game.sound.play(SoundManager.Sfx.TURN_START, pitchVariation = false)
                    // T-01: баннер «Твой ход» — только игроку; ход противника без баннера (T-02).
                    turnBanner()
                    moveMarker(event.side) { after(director.duration(TURN_BANNER_LEAD)) { done() } }
                } else {
                    moveMarker(event.side, done)
                }
            }

            is GameEvent.ForbidSet -> {
                game.sound.play(SoundManager.Sfx.FORBID_CAST)
                forbidStrike(event, done)
            }

            is GameEvent.ForbidBroken -> {
                game.sound.play(SoundManager.Sfx.FORBID_TRIGGER)
                breakForbid(event.on, done)
            }

            is GameEvent.CardForbidden -> {
                game.sound.play(SoundManager.Sfx.FORBID_TRIGGER)
                blockedByForbid(event, done)
            }

            is GameEvent.TrapSet -> {
                game.sound.play(SoundManager.Sfx.TRAP_SET)
                setTrap(event, done)
            }

            is GameEvent.TrapTriggered -> trapStrike(event, done)

            is GameEvent.TrapFizzled -> {
                snapTrap(event.side)
                delay(0.3f, done)
            }

            is GameEvent.CardStolen -> {
                game.sound.play(SoundManager.Sfx.STEAL)
                stealStrike(event, done)
            }

            is GameEvent.EffectFizzled -> fizzle(event.side, done)

            // P-04: розыгрыш противника — крупное превью и падение с высоты.
            is GameEvent.CardPlayed -> if (event.side == Side.AI) aiPlay(event, done) else return false

            is GameEvent.HandOverflow -> {
                game.sound.play(SoundManager.Sfx.CARD_DISCARD)
                overflow(event, done)
            }

            is GameEvent.GameEnded -> finale(event, done)

            else -> return false
        }
        return true
    }

    /**
     * Финал партии, L4 (скилл, 04 §8 и 07): стол гаснет, над рядом победителя
     * загорается тёплый свет, пауза-предвкушение, буквы победного ряда по одной
     * подпрыгивают с золотыми искрами, затем общий удар — вспышка, толчок,
     * у победы игрока ещё и конфетти. Блокнот итога выезжает только после этого.
     */
    private fun finale(event: GameEvent.GameEnded, done: () -> Unit) {
        val winner = event.outcome.winner
        val won = winner == Side.YOU
        val space = painter.space
        val slots = if (winner != null) table.spaceSlots(winner) else emptyList()
        val cards = slots.mapNotNull { slot ->
            cardGroup.children.filterIsInstance<CardActor>()
                .firstOrNull { kotlin.math.abs(it.x - slot.x) < 1f && kotlin.math.abs(it.y - slot.y) < 1f }
        }
        // Причина победы решает, что светится (судья R1-02): FIRST — весь ряд F-I-R-S-T
        // волной; «пять одинаковых» — только стопка одинаковых букв, остальной ряд притушен.
        val fiveCard = if (event.outcome.reason == com.first.game.domain.EndReason.FIVE_OF_A_KIND) {
            cards.maxByOrNull { it.stackCount }?.takeIf { it.stackCount >= 5 }
        } else null
        val row = when {
            fiveCard != null -> Rectangle(fiveCard.x, fiveCard.y, fiveCard.width, fiveCard.height)
            winner != null -> table.spaceSlot(winner, Letter.I).let {
                Rectangle(slots.first().x, it.y, slots.last().x + slots.last().width - slots.first().x, it.height)
            }
            else -> Rectangle(0f, 0f, TableSpace.WIDTH, TableSpace.HEIGHT)
        }

        // Затемнение стола под картами: смотри сюда, не трогай.
        val shade = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(1f))
        shade.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
        shade.color.a = 0f
        shade.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
        boardGroup.addActor(shade)
        shade.addAction(Actions.alpha(0.42f, director.duration(0.25f), Interpolation.fade))

        // Тёплый свет над рядом победителя: аддитивное пятно поверх затемнения.
        val c = space.toWorld(row.x + row.width / 2f, row.y + row.height / 2f)
        val lightW = (if (fiveCard != null) row.width * 3.2f else row.width) * space.scaleAt(row.x + row.width / 2f, row.y + row.height / 2f) * 1.35f
        val light = GlowActor(assets.glow)
        light.setBounds(c.x - lightW / 2f, c.y - lightW * 0.32f, lightW, lightW * 0.64f)
        light.color = Palette.rgba(Palette.GOLD, 0f)
        light.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
        boardGroup.addActor(light)
        light.addAction(Actions.alpha(0.55f, director.duration(0.4f), Interpolation.fade))

        val gold = Palette.GOLD
        // При «пяти одинаковых» остальные буквы ряда гаснут: смотреть надо на стопку.
        if (fiveCard != null) cards.filter { it !== fiveCard }.forEach {
            it.addAction(
                Actions.sequence(
                    Actions.color(Color(0.5f, 0.47f, 0.45f, 1f), director.duration(0.3f)),
                    Actions.delay(director.duration(FINALE_PAUSE + FINALE_STEP * 5 + FINALE_TAIL - 0.3f)),
                    Actions.color(Color.WHITE, director.duration(0.3f)),
                ),
            )
        }
        delay(FINALE_PAUSE) {
            game.sound.play(if (won) SoundManager.Sfx.VICTORY else SoundManager.Sfx.DEFEAT, pitchVariation = false)
            val step = director.duration(FINALE_STEP)
            val hoppers = if (fiveCard != null) fanOutStack(fiveCard) else cards
            hoppers.forEachIndexed { i, card ->
                card.addAction(
                    Actions.sequence(
                        Actions.delay(step * i),
                        Actions.run {
                            val p = space.toWorld(card.x + card.width / 2f, card.y + card.height * 0.8f)
                            tableFx.sparks(p.x, p.y, 12, burst = true, color = gold)
                        },
                        LiftTo(FINALE_HOP, step * 1.1f, Interpolation.pow2Out),
                        LiftTo(0f, step * 1.3f, Interpolation.bounceOut),
                    ),
                )
            }
            delay(FINALE_STEP * maxOf(hoppers.size, 1) + 0.25f) {
                // Общий удар: вспышка во весь ряд и толчок L4.
                val w = row.width * space.scaleAt(row.x + row.width / 2f, row.y + row.height / 2f)
                // Общий удар L4: вспышка, звезда, золотые искры, толчок с наклоном,
                // лампы вспыхивают и сыплют пыль, все предметы стола вздрагивают.
                strike.contact(
                    row.x + row.width / 2f, row.y + row.height / 2f, row.width * 0.35f,
                    Strike.Level.L4, Strike.Outcome.FINALE, row.x + row.width / 2f, row.y + row.height,
                )
                // Фигурки отвечают общему удару в его кадр: победитель подпрыгивает,
                // проигравшая качается на подставке, оседает и пылит (§7).
                figurines.finale(winner)
                tableFx.debris(c.x, c.y, TableFx.Debris.SPARKS_GOLD, 24, 0f, 1f, 2.6f)
                // Конфетти у любой победы (07 W-01, судья R0-10): взлетают с края стола
                // за рядом победителя, треть бумажек ложится на коврик и остаётся там
                // до выхода — след финала (W-05). У проигравшего — вмятина и трещина
                // у подставки, тоже до выхода.
                if (winner != null) {
                    // Хлопушки бьют из победного ряда: бумажки взлетают над ним и падают
                    // на коврик раньше, чем выедет блокнот.
                    val lo = space.toWorld(TableSpace.WIDTH / 2f, TableSpace.HEIGHT * 0.06f).y
                    val hi = space.toWorld(TableSpace.WIDTH / 2f, TableSpace.HEIGHT * 0.94f).y
                    for (k in floatArrayOf(0.2f, 0.8f)) {
                        val from = space.toWorld(row.x + row.width * k, row.y + row.height * 0.6f)
                        tableFx.confettiTrace(from.x, from.y, 50, minOf(lo, hi), maxOf(lo, hi), keepEvery = 2)
                    }
                    val spot = if (winner == Side.AI) space.plate.figureYou else space.plate.figureAi
                    // Вмятина и трещина — на столе перед подставкой, а не на ней.
                    val base = space.plateToWorld(spot.baseX - spot.baseW * 0.1f, spot.baseY + spot.baseW * 0.12f)
                    tableFx.baseCrack(base.x, base.y, spot.baseW * space.plateUnit)
                }
                light.addAction(Actions.sequence(Actions.delay(director.duration(1.2f)), Actions.fadeOut(director.duration(0.6f)), Actions.removeActor()))
                shade.addAction(Actions.sequence(Actions.delay(director.duration(1.2f)), Actions.fadeOut(director.duration(0.6f)), Actions.removeActor()))
                delay(FINALE_TAIL, done)
            }
        }
    }

    /**
     * W-02: стопка «пять одинаковых» раскрывается веером из пяти карт одной буквы
     * над своим слотом, чтобы было видно, что их пять; после удара веер снова
     * собирается в стопку. Возвращает карты веера по порядку волны.
     */
    private fun fanOutStack(stack: CardActor): List<CardActor> {
        val n = stack.stackCount.coerceAtMost(5)
        stack.isVisible = false
        val spread = stack.width * 0.62f
        val open = director.duration(0.22f)
        val fan = List(n) { i ->
            val k = i - (n - 1) / 2f
            val card = CardActor(assets, stack.letter, faceUp = true)
            card.setBounds(stack.x, stack.y, stack.width, stack.height, centerOrigin = true)
            cardGroup.addActor(card)
            card.addAction(
                Actions.sequence(
                    Actions.parallel(
                        Actions.moveBy(k * spread, 0f, open, Interpolation.pow2Out),
                        Actions.rotateTo(-k * 5f, open, Interpolation.pow2Out),
                    ),
                    // Веер собирается до того, как стол пересоберётся после финала:
                    // иначе стопка схлопывается за один кадр.
                    Actions.delay(director.duration(FINALE_STEP * n + 0.25f + FINALE_TAIL - 0.5f)),
                    Actions.parallel(
                        Actions.moveTo(stack.x, stack.y, open, Interpolation.pow2In),
                        Actions.rotateTo(0f, open),
                    ),
                    Actions.run { if (i == n - 1) stack.isVisible = true },
                    Actions.removeActor(),
                ),
            )
            card
        }
        return fan
    }

    /**
     * Противник думает (pipeline §1: ожидание — напряжение). Фигурка разгорается,
     * а если он выбирает цель, лёгкое кольцо «взгляда» перебегает по вариантам —
     * видно, над чем он думает, но не видно, что выберет.
     */
    private fun aiThinks(delta: Float) {
        figurines.think(Side.AI)
        val pending = state.pending ?: return
        if (state.phase != Phase.AWAITING_CHOICE || pending.side != Side.AI) return
        intentTimer -= delta
        if (intentTimer > 0f) return
        intentTimer = director.duration(INTENT_STEP)
        val targets: List<Rectangle> = when (pending.kind) {
            ChoiceKind.STEAL_TARGET -> pending.options.map { it.letter }.distinct().map { table.spaceSlot(Side.YOU, it) }
            ChoiceKind.RECOVER_LETTER -> listOf(table.discard(Side.AI))
            ChoiceKind.FORBID_LETTER -> listOf(table.spaceSlot(Side.AI, com.first.game.domain.Letter.F))
            ChoiceKind.TRAP_DISCARD -> emptyList()
        }
        if (targets.isEmpty()) return
        intentIndex = (intentIndex + 1) % targets.size
        val (bx, by) = centre(targets[intentIndex])
        val w = painter.space.toWorld(bx, by)
        val size = table.cardWidth * 1.6f * painter.space.scaleAt(bx, by)
        tableFx.ring(w.x, w.y, size, INTENT, director.duration(INTENT_STEP) * 1.3f)
    }

    /**
     * Баннер начала хода (07 T-01, 05 §2): бирка «Твой ход» над серединой коврика,
     * поп 0.2 с → держится 1.3 с → уходит 0.12 с; лампы теплеют, над фигуркой игрока
     * засвет. Предмет мира (бумажная бирка), а не плашка интерфейса.
     */
    private fun turnBanner() {
        val tag = com.first.game.ui.table.PaperTag(assets, Strings["hud.yourTurn"], TableSpace.WIDTH / 2f, TableSpace.HEIGHT / 2f, size = 1.7f)
        // R0-06: бирка не проявляется серой альфой, а выскакивает непрозрачной с
        // перелётом (0.4 → 1.12 → 1 за 0.2 с) на тёплом засвете — самый светлый
        // момент хода (закон 9). Уходит быстро, сжимаясь.
        tag.setScale(0.4f)
        tag.addAction(
            Actions.sequence(
                Actions.scaleTo(1.12f, 1.12f, director.duration(0.12f), Interpolation.pow2Out),
                Actions.scaleTo(1f, 1f, director.duration(0.08f), Interpolation.sine),
                // Держится 1.3 с на экране (07 T-01), а не 1.3 × темп стола ≈ 2.2 с:
                // бирка поверх рядов не должна задерживать взгляд (судья R0-06).
                Actions.delay(director.duration(0.75f)),
                // Уход — только уменьшением, непрозрачной: полупрозрачная бирка над
                // тёмным ковриком читалась серой плашкой (судья R0-06).
                Actions.scaleTo(1.06f, 1.06f, director.duration(0.05f), Interpolation.sine),
                Actions.scaleTo(0.02f, 0.02f, director.duration(0.14f), Interpolation.pow2In),
                Actions.removeActor(),
            ),
        )
        fxGroup.addActor(tag)
        painter.space.toWorld(TableSpace.WIDTH / 2f, TableSpace.HEIGHT / 2f, scratch).let {
            tableFx.flash(it.x, it.y, table.cardWidth * 4f * painter.space.scaleAt(TableSpace.WIDTH / 2f, TableSpace.HEIGHT / 2f), TURN_GLOW)
        }
        tableFx.lampSwing(8f)
        tableFx.lampsGlow(0.35f)
    }

    /** Фигурки отзываются на партию светом: ход, розыгрыш, удар, финал (03 §6). */
    private fun figuresReact(event: GameEvent) {
        when (event) {
            is GameEvent.TurnBegan -> figurines.turn(event.side)
            is GameEvent.CardPlayed -> figurines.cast(event.side)
            // Удары (кража, капкан, запрет) и финал фигурки получают в кадр контакта —
            // см. stealStrike, trapStrike, blockedByForbid, forbidStrike, finale.
            else -> {}
        }
    }

    /** Дракончик следит за партией: смотрит на розыгрыш, фыркает на пакости, радуется и грустит. */
    private fun dragonReacts(event: GameEvent) {
        val mood = when (event) {
            is GameEvent.CardPlayed -> com.first.game.ui.table.Dragon.Mood.LOOK
            is GameEvent.ForbidSet, is GameEvent.TrapSet, is GameEvent.TrapTriggered,
            is GameEvent.CardStolen, is GameEvent.CardForbidden -> com.first.game.ui.table.Dragon.Mood.PUFF
            is GameEvent.GameEnded ->
                if (event.outcome.winner == Side.YOU) com.first.game.ui.table.Dragon.Mood.CHEER else com.first.game.ui.table.Dragon.Mood.SULK
            else -> return
        }
        dragon.react(mood)
    }

    /** Жетон эффекта буквы — из листа жетонов E9. */
    /** Место перо-жетона у лотка сброса стороны. */
    private fun besideDiscard(side: Side): Pair<Float, Float> = table.discardToken(side)

    private fun effectToken(letter: Letter, cx: Float, cy: Float): TokenActor {
        val token = TokenActor(assets.table.token(letter) ?: assets.white, assets.table, table.tokenDiameter)
        token.placeAt(cx, cy)
        return token
    }

    /** Жетон-выбивка с буквой, написанной от руки цветом её школы. */
    private fun punchToken(label: String, cx: Float, cy: Float, diameter: Float): TokenActor {
        val token = TokenActor(assets.table.region("token_punch") ?: assets.white, assets.table, diameter)
        token.label = label
        token.labelFont = assets.handLargeFont
        Letter.entries.firstOrNull { it.name == label }?.let { token.labelColor.set(Palette.schoolInk(it)) }
        token.placeAt(cx, cy)
        return token
    }

    /**
     * Замок запрета в гнезде запрета жертвы (07 E-F1, судья R1-04): замок прилетает
     * от F наложившей стороны к ряду противника и держится там. Свою названную букву
     * игрок видит — она написана на замке; чужую нет (01-rules-spec §5.1).
     */
    private fun lockToken(victim: Side, letter: Letter): TokenActor {
        val (lx, ly) = table.socket(victim, TableLayout.Socket.FORBID)
        val lock = effectToken(Letter.F, lx, ly)
        lock.name = "lock:$victim"
        if (victim == Side.AI) {
            lock.label = letter.name
            lock.labelFont = assets.handLargeFont
            lock.labelColor.set(Palette.schoolInk(letter))
            lock.labelAt = TokenActor.LabelAt.BADGE
        }
        return lock
    }

    /** Жетон падает на своё место: сверху, с короткой пылью при касании (E4 р.3). */
    private fun dropToken(token: TokenActor, done: () -> Unit = {}) {
        token.lift = TOKEN_DROP
        token.color.a = 0f
        val fall = director.duration(0.34f)
        token.addAction(
            Actions.sequence(
                Actions.parallel(
                    LiftTo(0f, fall, Interpolation.pow2In),
                    Actions.fadeIn(fall * 0.3f),
                ),
                Actions.run {
                    landOn(Rectangle(token.x, token.y, token.width, token.height), 0.45f)
                    done()
                },
                Actions.scaleTo(1.07f, 1.07f, director.duration(0.08f)),
                Actions.scaleTo(1f, 1f, director.duration(0.1f)),
            ),
        )
    }

    /** Жетон снимают со стола: поднимается и тает. */
    private fun raiseToken(token: TokenActor) {
        val up = director.duration(0.3f)
        token.addAction(
            Actions.sequence(
                Actions.parallel(LiftTo(TOKEN_DROP * 0.5f, up, Interpolation.pow2In), Actions.fadeOut(up)),
                Actions.removeActor(),
            ),
        )
    }

    /**
     * Удар о стол в точке прямоугольника доски по грамматике скилла (04 §2):
     * белая вспышка в кадре контакта, пыль по нижнему краю, искры, толчок.
     */
    private fun landOn(rect: Rectangle, strength: Float = 1f) {
        if (!club) return
        val bx = rect.x + rect.width / 2f
        val by = rect.y + rect.height * 0.2f
        strike.contact(bx, by, rect.width * (0.6f + 0.4f * strength), Strike.Level.L1, Strike.Outcome.LAND)
    }

    // ------------------------------------------------------- язык удара: события

    private val scratch = com.badlogic.gdx.math.Vector2()

    private fun d(seconds: Float) = director.duration(seconds)

    private fun centre(r: Rectangle) = (r.x + r.width / 2f) to (r.y + r.height / 2f)

    /** Действие на уже пересчитанное (с темпом) время — для стоп-кадров из [Strike.contact]. */
    private fun after(scaledSeconds: Float, then: () -> Unit) {
        if (scaledSeconds <= 0f) return then()
        stage.addAction(Actions.sequence(Actions.delay(scaledSeconds), Actions.run(then)))
    }

    /** Копия предмета для шлейфа рывка: без тени, чтобы шлейф не «парил». */
    private fun ghostOf(actor: Actor): Actor? = when (actor) {
        is CardActor -> CardActor(assets, actor.letter, actor.faceUp).also { it.castsShadow = false }
        is TokenActor -> TokenActor(actor.region, assets.table, actor.width)
        else -> null
    }

    /** Карта SPACE, лежащая в слоте [rect], — чтобы затемнить цель в кадр удара. */
    private fun boardCardAt(rect: Rectangle): CardActor? =
        cardGroup.children.filterIsInstance<CardActor>().firstOrNull {
            it.isVisible && kotlin.math.abs(it.x - rect.x) < 2f && kotlin.math.abs(it.y - rect.y) < 2f
        }

    /** Прицельная линия намерения от точки доски к точке доски (04 §3). */
    private fun aimLine(x1: Float, y1: Float, x2: Float, y2: Float, life: Float) {
        val a = painter.space.toWorld(x1, y1, com.badlogic.gdx.math.Vector2())
        val b = painter.space.toWorld(x2, y2, com.badlogic.gdx.math.Vector2())
        tableFx.aim(a.x, a.y, b.x, b.y, d(life), ringSize = table.cardWidth * 1.25f * painter.space.scaleAt(x2, y2))
    }

    /**
     * Знаки результата (04 §6): печать-выбивка с символом или предметом мира, без
     * слов (решение судьи R1-03). Один и тот же исход — один и тот же знак.
     */
    private enum class Mark { LOST, BURNED, EMPTY, BACK, PLUS, BLOCKED, LIFTED }

    /**
     * Знак результата у места результата: поп-перелётом, держится [hold] секунд и
     * переживает предмет — карта уже в лотке, а знак ещё на месте. Знак сам
     * прижимается внутрь кадра (R1-01).
     */
    private fun mark(kind: Mark, bx: Float, by: Float, hold: Float) {
        // Решение Rail §7: знаков с цифрами и словами нет — результат показывает предмет,
        // а на месте остаётся след. Здесь только следы на столе.
        val w = painter.space.toWorld(bx, by, com.badlogic.gdx.math.Vector2())
        val size = table.cardWidth * 1.5f * painter.space.scaleAt(bx, by)
        when (kind) {
            Mark.LOST, Mark.BURNED -> {
                tableFx.scorch(w.x, w.y, size, d(hold + 0.3f))
                tableFx.debris(w.x, w.y, TableFx.Debris.ASH, 10, 0f, 1f, 1.6f)
            }
            Mark.BLOCKED -> tableFx.scorch(w.x, w.y, size * 0.9f, d(hold), frost = true)
            // Пустой сброс — только дымок (он уже в контакте промаха); добор и возврат
            // показывает сама карта.
            Mark.EMPTY, Mark.BACK, Mark.PLUS, Mark.LIFTED -> {}
        }
    }

    /**
     * Потерянная карта горит (§7): теплеет, обугливается и трескается, искры и
     * дымок поднимаются от неё. Карта — жёсткая картинка: горит цвет и свет, а не
     * форма. На месте горения остаётся подпалина с пеплом ([mark]).
     */
    private fun burnCard(card: CardActor, seconds: Float): com.badlogic.gdx.scenes.scene2d.Action {
        val total = d(seconds)
        val ticks = 6
        val at = com.badlogic.gdx.math.Vector2()
        fun cardWorld(): com.badlogic.gdx.math.Vector2 {
            painter.space.toWorld(card.x + card.width / 2f, card.y + card.height * 0.45f, at)
            return at.add(0f, card.lift)
        }
        return Actions.parallel(
            Actions.sequence(
                Actions.color(BURN_HOT, total * 0.35f, Interpolation.pow2Out),
                Actions.color(BURN_CHAR, total * 0.65f, Interpolation.pow2In),
            ),
            Actions.repeat(
                ticks,
                Actions.sequence(
                    Actions.run {
                        val p = cardWorld()
                        val s = card.width * painter.space.scaleAt(card.x, card.y)
                        tableFx.debris(p.x + MathUtils.random(-s * 0.3f, s * 0.3f), p.y - s * 0.4f, TableFx.Debris.SPARKS_GOLD, 3, 0f, 1f, 0.5f)
                        tableFx.debris(p.x, p.y, TableFx.Debris.ASH, 2, 0f, 1f, 0.8f)
                    },
                    Actions.delay(total / ticks),
                ),
            ),
            Actions.sequence(
                Actions.delay(total * 0.45f),
                Actions.run {
                    val p = cardWorld()
                    val s = card.width * painter.space.scaleAt(card.x, card.y)
                    tableFx.crack(p.x, p.y, s * 1.3f, total * 0.7f)
                    tableFx.smokePuff(p.x, p.y + s * 0.6f, s * 1.2f)
                },
            ),
        )
    }

    /**
     * Отлёт карты в лоток сброса: первые 150 мс замедленно, потом спокойная дуга —
     * непрозрачная, с тенью, без шлейфа (судья R1-02: шлейф у отлёта читался белым
     * смазом). В лотке — посадка L1 с пылью; карта ложится точно туда и под тем же
     * углом, где её покажет стопка, поэтому подмены за кадр нет. Тёмная карта
     * светлеет к посадке. [ash] — сгоревшая карта: у лотка остаётся пепел (T-06).
     */
    private fun tossToDiscard(card: CardActor, side: Side, seconds: Float, ash: Boolean = false, done: () -> Unit) {
        val to = table.discard(side)
        val total = d(seconds)
        val dx = to.x - card.x
        val dy = to.y - card.y
        card.color.a = 1f
        card.addAction(
            Actions.sequence(
                Actions.moveBy(dx * 0.05f, dy * 0.05f, d(0.15f), Interpolation.pow2Out),
                Actions.parallel(
                    // Дуга: сначала вдоль своего ряда наружу, потом к лотку — карта не
                    // пролетает над чужим рядом (R0-17). Подъём низкий по той же причине.
                    strike.arcVia(to.x, to.y, to.x, card.y + dy * 0.05f, seconds, Interpolation.pow2),
                    Actions.sizeTo(to.width, to.height, total, Interpolation.sine),
                    Actions.rotateTo(table.discardTilt(side), total, Interpolation.sine),
                    LiftArc(FLY_ARC * 0.3f, total),
                    Actions.color(Color.WHITE, total),
                ),
                Actions.run {
                    landOn(to, 0.7f)
                    if (ash) {
                        // След сгоревшей карты — у лотка, а не на месте горения (R1-03, R0-11).
                        val (bx, by) = besideDiscard(side)
                        mark(Mark.BURNED, bx, by, 1.8f)
                    }
                    card.remove()
                    done()
                },
            ),
        )
    }

    /**
     * E-F1, запрет наложен: красный заряд-печать на карте F, замок поднимается из неё и с разгона бьёт в угол карты — блок L2:
     * холодная вспышка, иней, кольцо, толчок стола.
     */
    private fun forbidStrike(event: GameEvent.ForbidSet, done: () -> Unit) {
        val caster = event.by
        val victim = caster.other
        val f = table.spaceSlot(caster, Letter.F)
        val (fx0, fy0) = centre(f)
        // Намерение — красный заряд-печать на самой карте F; замок вылетает из неё.
        strike.glint(fx0, fy0, f.width, AIM_RED)
        painter.space.toWorld(fx0, fy0, scratch).let { tableFx.ring(it.x, it.y, f.width * 1.8f, AIM_RED, d(0.5f)) }
        val lock = lockToken(victim, event.letter)
        val (lx, ly) = lock.centreX to lock.centreY
        lock.placeAt(fx0, fy0)
        lock.color.a = 0f
        fxGroup.addActor(lock)
        lock.addAction(
            Actions.sequence(
                Actions.delay(d(0.2f)),
                Actions.parallel(Actions.fadeIn(d(0.12f)), LiftTo(TOKEN_DROP * 1.3f, d(0.35f), Interpolation.pow2Out)),
                Actions.delay(d(0.15f)),
                // Перелёт к гнезду жертвы по дуге с разгоном 0.4 с (07 E-F1): изгиб пути —
                // через точку над серединой, жетон опускается к столу к концу.
                Actions.parallel(
                    strike.dashVia(
                        lx - lock.width / 2f, ly - lock.height / 2f,
                        (fx0 + lx) / 2f - lock.width / 2f + (ly - fy0) * 0.25f,
                        (fy0 + ly) / 2f - lock.height / 2f - (lx - fx0) * 0.25f,
                        0.4f, Interpolation.pow2In,
                    ),
                    LiftTo(0f, d(0.4f), Interpolation.pow2In),
                ),
                Actions.run {
                    val stop = strike.contact(lx, ly, f.width * 0.8f, Strike.Level.L2, Strike.Outcome.BLOCK, fx0, fy0)
                    figurines.hit(victim)
                    painter.space.toWorld(lx, ly, scratch).let {
                        tableFx.debris(it.x, it.y, TableFx.Debris.ICE, 10, 0f, 1f, 1.4f)
                    }
                    after(stop + d(0.35f)) {
                        lock.remove()
                        done()
                    }
                },
            ),
        )
    }

    /**
     * E-F3, запрет снят (пробитый блок, L3): холодная вспышка, замок дрожит и
     * трескается, затем раскалывается — лёд и тёплые искры, толчок с наклоном —
     * и растворяется; бирка «снят» висит ещё секунду.
     */
    private fun breakForbid(victim: Side, done: () -> Unit) {
        val lock = tokenGroup.findActor<TokenActor>("lock:$victim") ?: return delay(0.3f, done)
        lock.remove()
        fxGroup.addActor(lock)
        val lx = lock.centreX
        val ly = lock.centreY
        val w = painter.space.toWorld(lx, ly, com.badlogic.gdx.math.Vector2())
        val size = lock.width * painter.space.scaleAt(lx, ly)
        // E-F3 (07) — пробитый блок: замок, который стоял, ломается и исчезает.
        // Холодная вспышка 80 мс → замок дрожит под нагрузкой и трескается →
        // стоп-кадр L3 с осколками льда → обломки осыпаются вниз и тают.
        // На месте остаётся только след: трещина в инее, 1.5 с (R0-01). Никакого
        // нового медальона на месте замка — он читался как установка запрета.
        tableFx.flash(w.x, w.y, size * 1.4f, ICE_FLASH)
        lock.addAction(
            Actions.sequence(
                Actions.repeat(3, Actions.sequence(Actions.rotateBy(7f, d(0.025f)), Actions.rotateBy(-7f, d(0.025f)))),
                Actions.run {
                    val stop = strike.contact(lx, ly, lock.width * 1.6f, Strike.Level.L3, Strike.Outcome.BREAK, lx, ly + 60f)
                    // След: трещина и иней держатся на месте замка дольше самого замка.
                    tableFx.crack(w.x, w.y, size * 1.5f, d(1.6f))
                    tableFx.debris(w.x, w.y, TableFx.Debris.ICE, 14, 0f, -1f, 2.6f)
                    lock.addAction(
                        Actions.sequence(
                            Actions.delay(stop),
                            // Обломки падают: замок оседает на стол, кренится и тает.
                            Actions.parallel(
                                Actions.fadeOut(d(0.3f), Interpolation.pow2In),
                                Actions.moveBy(lock.width * 0.15f, -lock.height * 0.35f, d(0.3f), Interpolation.pow2In),
                                Actions.rotateBy(-35f, d(0.3f), Interpolation.pow2In),
                            ),
                            Actions.removeActor(),
                        ),
                    )
                    after(stop + d(0.75f), done)
                },
            ),
        )
    }

    /**
     * E-F2, запрет сработал (блок L2): карта летит к столу, упирается в замок —
     * стоп-кадр, иней, отскок с дрожью, бирка «запрет», — и уходит в лоток.
     */
    private fun blockedByForbid(event: GameEvent.CardForbidden, done: () -> Unit) {
        val victim = event.side
        val lock = tokenGroup.findActor<TokenActor>("lock:$victim")
        val source = handCard(victim, event.handIndex)
        val from = source?.let { Rectangle(it.x, it.y, it.width, it.height) } ?: handTarget(victim)
        source?.isVisible = false
        val slot = table.spaceSlot(victim, event.letter)
        val (gx, gy) = lock?.let { it.centreX to it.centreY } ?: centre(slot)
        val (fx0, fy0) = centre(from)
        // Карта останавливается перед замком, не долетая: между ними — край карты.
        var dx = gx - fx0
        var dy = gy - fy0
        val len = kotlin.math.sqrt(dx * dx + dy * dy).coerceAtLeast(1f)
        dx /= len
        dy /= len
        val reach = slot.height * 0.75f
        val stopX = gx - dx * reach - slot.width / 2f
        val stopY = gy - dy * reach - slot.height / 2f
        val card = CardActor(assets, event.letter, faceUp = victim == Side.YOU)
        card.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
        card.rotation = source?.rotation ?: 0f
        fxGroup.addActor(card)
        val fly = d(0.35f)
        card.addAction(
            Actions.sequence(
                Actions.parallel(
                    strike.dash(stopX, stopY, 0.35f, Interpolation.pow2In),
                    Actions.sizeTo(slot.width, slot.height, fly, Interpolation.sine),
                    Actions.rotateTo(0f, fly),
                    LiftArc(FLY_ARC * 0.6f, fly),
                    Actions.sequence(Actions.delay(fly * 0.5f), Actions.run { card.faceUp = true }),
                ),
                Actions.run {
                    val stop = strike.contact(gx, gy, slot.width * 0.7f, Strike.Level.L2, Strike.Outcome.BLOCK, fx0, fy0)
                    figurines.hit(victim)
                    card.addAction(
                        Actions.sequence(
                            Actions.delay(stop),
                            Actions.moveBy(-dx * 40f, -dy * 40f, d(0.12f), Interpolation.pow2Out),
                            Actions.repeat(5, Actions.sequence(Actions.rotateBy(5f, d(0.03f)), Actions.rotateBy(-5f, d(0.03f)))),
                            Actions.run {
                                painter.space.toWorld(card.x + card.width / 2f, card.y + card.height / 2f, scratch).let {
                                    tableFx.debris(it.x, it.y, TableFx.Debris.ICE, 10, 0f, 1f, 1.6f)
                                }
                                mark(Mark.BLOCKED, card.x + card.width / 2f, card.y + card.height / 2f, 1.5f)
                            },
                            Actions.color(Color(0.6f, 0.75f, 0.9f, 1f), d(0.2f)),
                            Actions.delay(d(0.25f)),
                            Actions.run {
                                tossToDiscard(card, victim, 0.4f) {
                                    liftForbid(victim)
                                    done()
                                }
                            },
                        ),
                    )
                },
            ),
        )
    }

    /**
     * E-T1, ловушка поставлена: блик на карте T, капкан вылетает из неё и по дуге
     * падает в гнездо жертвы — посадка с пылью и щелчком.
     */
    private fun setTrap(event: GameEvent.TrapSet, done: () -> Unit) {
        val src = table.spaceSlot(event.on.other, Letter.T)
        val (sx, sy) = centre(src)
        val (px, py) = trapPlace(event.on, shownTraps[event.on] ?: 0)
        val trap = effectToken(Letter.T, sx, sy)
        trap.color.a = 0f
        fxGroup.addActor(trap)
        strike.glint(sx, sy, src.width)
        val fly = d(0.4f)
        trap.addAction(
            Actions.sequence(
                Actions.delay(strike.glintLead),
                Actions.parallel(Actions.fadeIn(d(0.1f)), LiftTo(70f, d(0.18f), Interpolation.pow2Out)),
                Actions.parallel(
                    strike.dash(px - trap.width / 2f, py - trap.height / 2f, 0.4f, Interpolation.pow2In),
                    LiftTo(0f, fly, Interpolation.pow2In),
                ),
                Actions.run {
                    landOn(Rectangle(trap.x, trap.y, trap.width, trap.height), 0.6f)
                    painter.space.toWorld(px, py, scratch).let { tableFx.ring(it.x, it.y, trap.width * 1.6f, Color.WHITE, d(0.3f)) }
                },
                Actions.scaleTo(1.06f, 0.94f, d(0.06f)),
                Actions.scaleTo(1f, 1f, d(0.08f)),
                Actions.delay(d(0.2f)),
                Actions.run {
                    trap.remove()
                    done()
                },
            ),
        )
    }

    /**
     * E-T2, ловушка сработала (крит, L3): пауза-взвод, капкан захлопывается —
     * двойной стоп-кадр, щепки, сильный толчок с наклоном, лампы; карта подлетает,
     * показывается, темнеет и уходит в лоток; бирка «потеряно» остаётся у капкана.
     */
    private fun trapStrike(event: GameEvent.TrapTriggered, done: () -> Unit) {
        val victim = event.side
        val count = shownTraps[victim] ?: 0
        val trap = tokenGroup.findActor<TokenActor>("trap:$victim:${count - 1}")
        val (tx, ty) = trap?.let { it.centreX to it.centreY } ?: trapPlace(victim, 0)
        trap?.let {
            it.remove()
            fxGroup.addActor(it)
        }
        val source = handCard(victim, event.handIndex)
        val cardW = table.cardWidth
        val cardH = table.cardHeight
        delay(0.25f) {
            strike.glint(tx, ty, cardW * 0.6f)
            trap?.addAction(LiftTo(8f, d(0.15f), Interpolation.pow2Out))
        }
        delay(0.4f) {
            game.sound.play(SoundManager.Sfx.TRAP_SNAP)
            // Смена «открыт → закрыт» — объявленная резкая подмена со сжатием ≤8 % (pipeline-rules §4).
            trap?.addAction(
                Actions.sequence(
                    Actions.parallel(LiftTo(0f, d(0.05f), Interpolation.pow3In), Actions.scaleTo(1.08f, 0.92f, d(0.05f))),
                    Actions.scaleTo(1f, 1f, d(0.08f)),
                ),
            )
            val stop1 = strike.contact(tx, ty, cardW * 0.9f, Strike.Level.L3, Strike.Outcome.CRIT, tx + 40f, ty + 80f)
            figurines.hit(victim)
            // Двойной стоп у самого сильного: короткое «эхо» — вторая вспышка и волна соседей.
            after(stop1) {
                painter.space.toWorld(tx, ty, scratch).let { tableFx.flash(it.x, it.y, cardW * 0.8f) }
                strike.flinch(tx, ty, 8f)
                after(d(0.12f)) {
                    val from = source?.let { Rectangle(it.x, it.y, it.width, it.height) }
                        ?: Rectangle(tx - cardW * 0.25f, ty - cardH * 0.25f, cardW * 0.5f, cardH * 0.5f)
                    source?.isVisible = false
                    val card = CardActor(assets, event.letter)
                    card.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
                    card.rotation = source?.rotation ?: 0f
                    fxGroup.addActor(card)
                    // Показ (07 E-T2): капкан выдёргивает карту — она подскакивает на 26 и
                    // уходит крупно в слот показа у колоды, поднятая над столом. Горит там,
                    // а не на слоте SPACE, где выглядела сыгранной (судья R1-03).
                    val show = table.showcase()
                    card.addAction(
                        Actions.sequence(
                            LiftTo(26f, d(0.1f), Interpolation.pow2Out),
                            Actions.parallel(
                                Actions.moveTo(show.x, show.y, d(0.3f), Interpolation.pow2Out),
                                Actions.sizeTo(show.width, show.height, d(0.3f), Interpolation.pow2Out),
                                LiftTo(SHOW_LIFT, d(0.3f), Interpolation.pow2Out),
                                Actions.rotateTo(-4f, d(0.3f)),
                            ),
                            Actions.delay(d(0.25f)),
                            burnCard(card, 0.7f),
                            Actions.run {
                                tossToDiscard(card, victim, 0.4f, ash = true) {
                                    trap?.let(::raiseToken)
                                    done()
                                }
                            },
                        ),
                    )
                }
            }
        }
    }

    /**
     * E-S, кража (попадание, L2): красная прицельная линия от S к цели, рука-жетон
     * встаёт из карты S, блик, подготовка, рывок со шлейфом, удар — стоп-кадр,
     * звезда, искры, толчок вдоль пути руки, соседи вздрагивают, цель темнеет —
     * и улетает в лоток; рука возвращается, звезда-знак держится на пустом месте.
     */
    private fun stealStrike(event: GameEvent.CardStolen, done: () -> Unit) {
        val victim = event.victim
        val src = table.spaceSlot(victim.other, Letter.S)
        val (sx, sy) = centre(src)
        val slot = spaceSlotFor(victim, event.letter)
        val (tx, ty) = centre(slot)
        // Такты E-S (07): прицельная стрелка сразу → рука встаёт из S → блик → подготовка
        // → рывок 0.15 с pow3In со шлейфом → контакт. Контакт ~1 с после начала события.
        aimLine(sx, sy, tx, ty, 0.75f)
        // Рука-жетон крупнее обычного жетона (R0-09): рывок и возврат читаются глазом.
        val hand = TokenActor(assets.table.token(Letter.S) ?: assets.white, assets.table, table.tokenDiameter * 1.7f)
        hand.placeAt(sx, sy)
        hand.color.a = 0f
        fxGroup.addActor(hand)
        hand.addAction(
            Actions.sequence(
                Actions.parallel(Actions.fadeIn(d(0.1f)), LiftTo(24f, d(0.1f))),
                Actions.delay(d(0.12f)),
                Actions.run { strike.glint(sx, sy, src.width) },
                Actions.delay(strike.glintLead),
                // Подготовка: рука отходит назад-вверх, прочь от цели — замах.
                Actions.parallel(
                    LiftTo(64f, d(0.12f), Interpolation.pow2Out),
                    Actions.moveBy((sx - tx) * 0.06f, (sy - ty) * 0.06f, d(0.12f), Interpolation.pow2Out),
                ),
                Actions.parallel(
                    strike.dash(tx - hand.width / 2f, ty - hand.height / 2f, 0.15f),
                    LiftTo(10f, d(0.15f), Interpolation.pow3In),
                ),
                Actions.run {
                    // Контакт L2: стоп-кадр, звезда, искры, толчок стола вдоль пути руки
                    // (направление S → цель), соседи вздрагивают волной, фигурка жертвы — тоже.
                    val stop = strike.contact(tx, ty, slot.width, Strike.Level.L2, Strike.Outcome.HIT, sx, sy)
                    figurines.hit(victim)
                    val target = boardCardAt(slot)
                    target?.color?.set(0.42f, 0.38f, 0.38f, 1f)
                    // Знак держится на опустевшем месте 1.5 с — дольше самой карты.
                    painter.space.toWorld(tx, ty, scratch).let {
                        tableFx.star(it.x, it.y, slot.width * painter.space.scaleAt(tx, ty) * 0.9f, STEAL_MARK, d(1.5f))
                    }
                    hand.addAction(
                        Actions.sequence(
                            Actions.delay(stop),
                            // Возврат медленнее удара: рука отходит к S и там гаснет.
                            Actions.parallel(
                                Actions.moveTo(sx - hand.width / 2f, sy - hand.height / 2f, d(0.3f), Interpolation.pow2Out),
                                LiftTo(30f, d(0.3f)),
                            ),
                            Actions.parallel(LiftTo(0f, d(0.2f), Interpolation.pow2In), Actions.fadeOut(d(0.25f))),
                            Actions.removeActor(),
                        ),
                    )
                    after(stop) {
                        hideCardAt(slot)
                        val card = CardActor(assets, event.letter)
                        card.setBounds(slot.x, slot.y, slot.width, slot.height, centerOrigin = true)
                        card.color.set(0.42f, 0.38f, 0.38f, 1f)
                        fxGroup.addActor(card)
                        // Цель отлетает от удара: короткий отскок вдоль пути руки, потом в лоток.
                        val kx = (tx - sx)
                        val ky = (ty - sy)
                        val kl = kotlin.math.sqrt(kx * kx + ky * ky).coerceAtLeast(1f)
                        card.addAction(
                            Actions.sequence(
                                Actions.parallel(
                                    Actions.moveBy(kx / kl * 22f, ky / kl * 22f, d(0.12f), Interpolation.pow2Out),
                                    LiftTo(18f, d(0.12f), Interpolation.pow2Out),
                                    Actions.rotateBy(if (kx > 0f) -8f else 8f, d(0.12f)),
                                ),
                                Actions.run { tossToDiscard(card, victim, 0.45f, done = done) },
                            ),
                        )
                    }
                },
            ),
        )
    }

    /** Знак результата у руки стороны: у своей — над последней картой, у противника — у его колоды. */
    private fun resultMark(kind: Mark, side: Side) {
        val (x, y) = if (side == Side.YOU) centre(handArrivalSlot(side)).let { it.first to it.second + table.cardHeight * 0.75f }
        // У противника знак лежит на его колоде: рядом с ней — его ряд SPACE (R1-04).
        else centre(deckRect(side)).let { it.first to it.second + table.cardHeight * 0.15f }
        mark(kind, x, y, 1.5f)
    }

    /**
     * T-06, переполнение руки: лишняя карта поднимается и показывается, темнеет
     * и уходит в лоток; на лотке бирка «сгорело».
     */
    private fun overflow(event: GameEvent.HandOverflow, done: () -> Unit) {
        val side = event.side
        val source = handCard(side, event.handIndex)
        val from = source?.let { Rectangle(it.x, it.y, it.width, it.height) } ?: centre(deckRect(side)).let { (x, y) ->
            Rectangle(x - table.cardWidth / 2f, y - table.cardHeight / 2f, table.cardWidth, table.cardHeight)
        }
        source?.isVisible = false
        val card = CardActor(assets, event.letter)
        card.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
        card.rotation = source?.rotation ?: 0f
        fxGroup.addActor(card)
        // T-06: лишняя карта показывается крупно в слоте показа — том же, где добор,
        // и не поверх колоды (судья R0-11). Там горит, потом уходит в лоток; пепел и
        // подпалина остаются у лотка.
        val showRect = table.showcase()
        val show = Actions.parallel(
            Actions.moveTo(showRect.x, showRect.y, d(0.3f), Interpolation.pow2Out),
            Actions.sizeTo(showRect.width, showRect.height, d(0.3f), Interpolation.pow2Out),
            LiftTo(SHOW_LIFT, d(0.3f), Interpolation.pow2Out),
            Actions.rotateTo(-8f, d(0.3f)),
        )
        card.addAction(
            Actions.sequence(
                show,
                Actions.rotateTo(0f, d(0.15f), Interpolation.pow2Out),
                Actions.delay(d(0.2f)),
                burnCard(card, 0.7f),
                Actions.run { tossToDiscard(card, side, 0.4f, ash = true) { done() } },
            ),
        )
    }

    /** Затемнение входа в матч (M-01): держится до первого хода. */
    private var introShade: Actor? = null

    /**
     * M-01, вход в матч (судья R1-05): стол гаснет до ×0.45, фигурки выходят по
     * очереди — засвет над каждой и подскок на подставке, шаг 0.4 с, — затем бросок
     * кубиков. Затемнение снимается вместе с первым ходом ([liftIntroShade]).
     */
    private fun matchIntro(then: () -> Unit) {
        val shade = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(1f))
        shade.setBounds(-200f, -200f, layout.worldWidth + 400f, layout.worldHeight + 400f)
        shade.color.a = 0f
        shade.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
        boardGroup.addActor(shade)
        introShade = shade
        shade.addAction(Actions.alpha(0.5f, d(0.2f), Interpolation.fade))
        val space = painter.space
        listOf(Side.AI, Side.YOU).forEachIndexed { i, side ->
            after(d(0.25f + 0.4f * i)) {
                val fig = props.figure(side) ?: return@after
                val c = space.plateToWorld(fig.baseX, fig.y0 + fig.h * 0.5f)
                val size = fig.h * space.plateUnit * 1.9f
                val light = GlowActor(assets.glow)
                light.setBounds(c.x - size / 2f, c.y - size / 2f, size, size)
                light.color = Color(1f, 0.86f, 0.62f, 0f)
                light.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
                boardGroup.addActor(light)
                light.addAction(
                    Actions.sequence(
                        Actions.alpha(0.6f, d(0.18f), Interpolation.pow2Out),
                        Actions.delay(d(0.3f)),
                        Actions.alpha(0.18f, d(0.5f)),
                        Actions.delay(d(1.2f)),
                        Actions.fadeOut(d(0.4f)),
                        Actions.removeActor(),
                    ),
                )
                figurines.turn(side)
                props.hop(side)
            }
        }
        after(d(1.1f), then)
    }

    private fun liftIntroShade() {
        val shade = introShade ?: return
        introShade = null
        shade.addAction(Actions.sequence(Actions.fadeOut(d(0.3f)), Actions.removeActor()))
    }

    /** Крупное превью карты противника (P-04): одно на стол, уходит, когда показ нужен другому. */
    private var aiPreview: CardActor? = null

    /**
     * P-04, розыгрыш противника (07, судья R0-07): его карта крупно встаёт в слот
     * показа (поп 0.15 с, тёплый ореол) и держится ~2 с — зритель успевает прочесть
     * букву. Сама карта рубашкой выходит из-за дальнего края коврика, поднимается
     * высоко над своим слотом, открывается (объявленная подмена со сжатием) и
     * падает: тень сходится к карте, при посадке тёплый ореол и пыль.
     */
    private fun aiPlay(event: GameEvent.CardPlayed, done: () -> Unit) {
        game.sound.play(SoundManager.Sfx.CARD_PLACE)
        val slot = spaceSlotFor(Side.AI, event.letter)
        // Превью стоит правее слота показа: в слоте показа оно накрывало бы правую
        // колонку ряда (T), то есть цель посадки (04 §… «превью — никогда не на цели»).
        val show = table.showcase().let { Rectangle(it).also { r -> r.x += TableSpace.WIDTH * 0.08f } }
        dropAiPreview()
        val preview = CardActor(assets, event.letter, faceUp = true)
        preview.setBounds(show.x, show.y, show.width, show.height, centerOrigin = true)
        preview.lift = SHOW_LIFT
        preview.setScale(0.6f)
        preview.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
        fxGroup.addActor(preview)
        aiPreview = preview
        painter.space.toWorld(show.x + show.width / 2f, show.y + show.height / 2f, scratch).let {
            tableFx.ring(it.x, it.y + SHOW_LIFT, show.width * painter.space.scaleAt(show.x, show.y) * 1.5f, WARM_HALO, d(0.45f))
        }
        preview.addAction(
            Actions.sequence(
                Actions.scaleTo(1.06f, 1.06f, d(0.1f), Interpolation.pow2Out),
                Actions.scaleTo(1f, 1f, d(0.05f), Interpolation.sine),
            ),
        )
        after(d(1.25f)) { if (aiPreview === preview) dropAiPreview() }

        val from = handTarget(Side.AI)
        val card = CardActor(assets, event.letter, faceUp = false)
        card.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
        fxGroup.addActor(card)
        card.addAction(
            Actions.sequence(
                Actions.parallel(
                    Actions.moveTo(slot.x, slot.y, d(0.3f), Interpolation.pow2Out),
                    Actions.sizeTo(slot.width, slot.height, d(0.3f), Interpolation.pow2Out),
                    LiftTo(AI_DROP, d(0.3f), Interpolation.pow2Out),
                    Actions.rotateTo(0f, d(0.3f)),
                ),
                // Переворот — объявленная подмена со сжатием ≤8 % (pipeline §4).
                Actions.scaleTo(0.93f, 1.05f, d(0.05f)),
                Actions.run { card.faceUp = true },
                Actions.scaleTo(1f, 1f, d(0.07f)),
                Actions.delay(d(0.05f)),
                // Падение: тень сходится к карте, удар о стол — лёгкий (L1).
                LiftTo(0f, d(0.3f), Interpolation.pow2In),
                Actions.run {
                    impact(slot, event.letter, Side.AI)
                    card.remove()
                    done()
                },
            ),
        )
    }

    /** Превью противника уходит: уменьшается и гаснет за 0.15 с. */
    private fun dropAiPreview() {
        val preview = aiPreview ?: return
        aiPreview = null
        preview.clearActions()
        preview.addAction(
            Actions.sequence(
                // Превью уходит уменьшением непрозрачным, как бирка хода (судья R1-02:
                // полупрозрачные кадры превью читались кроссфейдом).
                Actions.scaleTo(0.02f, 0.02f, d(0.18f), Interpolation.pow2In),
                Actions.removeActor(),
            ),
        )
    }

    /**
     * Пустой сброс у R — промах (L0–L1, pipeline-rules §3): контакта нет. Над
     * сыгранной R появляется крупное перо, планирует, покачиваясь, к пустому лотку,
     * ложится, сереет и гаснет; поднимается серый дымок «пшик» ~1 с. Без вспышки и
     * толчка — промах тихий, но виден на раскадровке (судья R1-01).
     */
    private fun fizzle(side: Side, done: () -> Unit) {
        // Жетон-перо у лотка (положен при розыгрыше R) уходит: перо приходит от карты.
        actionTokens.remove(side)?.let(::raiseToken)
        val r = table.spaceSlot(side, Letter.R)
        val (rx, ry) = centre(r)
        val tray = table.discard(side)
        val (ex, ey) = centre(tray)
        val feather = TokenActor(assets.table.token(Letter.R) ?: assets.white, assets.table, table.tokenDiameter * 2.2f)
        feather.placeAt(rx, ry)
        feather.lift = FIZZLE_LIFT
        feather.color.a = 0f
        fxGroup.addActor(feather)
        val fall = d(0.7f)
        val x0 = feather.x
        val y0 = feather.y
        val x1 = ex - feather.width / 2f
        val y1 = ey - feather.height / 2f
        // Перо планирует: путь к лотку с покачиванием поперёк, поворот туда-сюда,
        // высота падает ускоряясь — как у лёгкого предмета, а не как у удара.
        val glide = object : com.badlogic.gdx.scenes.scene2d.actions.TemporalAction(fall) {
            override fun update(percent: Float) {
                val sway = MathUtils.sin(percent * MathUtils.PI * 3f) * 22f * (1f - percent)
                feather.setPosition(
                    x0 + (x1 - x0) * Interpolation.sine.apply(percent) + sway,
                    y0 + (y1 - y0) * Interpolation.sine.apply(percent),
                )
                feather.rotation = MathUtils.sin(percent * MathUtils.PI * 3f + 0.6f) * 28f * (1f - percent * 0.6f)
                feather.lift = FIZZLE_LIFT * (1f - Interpolation.pow2In.apply(percent))
            }
        }
        feather.addAction(
            Actions.sequence(
                Actions.fadeIn(d(0.12f)),
                Actions.delay(d(0.1f)),
                glide,
                Actions.run {
                    // «Пшик»: серый дымок над пустым лотком, три клуба один за другим.
                    painter.space.toWorld(ex, ey, scratch)
                    val wx = scratch.x
                    val wy = scratch.y
                    // Дымок светлый, пепельный: тёмно-серый на тёмном дереве лотка не читался
                    // (судья R1-01). Пять клубов поднимаются столбиком около секунды.
                    val size = tray.height * painter.space.scaleAt(ex, ey) * 2.4f
                    val grey = FIZZLE_SMOKE
                    tableFx.smokePuff(wx, wy, size, grey, 1.2f)
                    tableFx.smokeColumn(wx, wy, size * 0.8f, grey)
                    after(d(0.12f)) { tableFx.smokePuff(wx - size * 0.15f, wy + size * 0.3f, size * 1.15f, grey, 1.2f) }
                    after(d(0.24f)) { tableFx.smokePuff(wx + size * 0.12f, wy + size * 0.6f, size * 1.3f, grey, 1.3f) }
                    after(d(0.36f)) { tableFx.smokePuff(wx - size * 0.05f, wy + size * 0.9f, size * 1.4f, grey, 1.3f) }
                    after(d(0.48f)) { tableFx.smokePuff(wx + size * 0.08f, wy + size * 1.2f, size * 1.5f, grey, 1.2f) }
                },
                Actions.parallel(
                    Actions.color(Color(0.55f, 0.53f, 0.5f, 1f), d(0.3f)),
                    Actions.rotateBy(-12f, d(0.3f), Interpolation.pow2Out),
                ),
                // Перо уходит, рассыпаясь в дым: сжимается непрозрачным, без кроссфейда.
                Actions.scaleTo(0.02f, 0.02f, d(0.25f), Interpolation.pow2In),
                Actions.removeActor(),
            ),
        )
        delay(1.45f, done)
    }

    /** Запрет снят: замок и выбивка поднимаются со стола. */
    private fun liftForbid(victim: Side) {
        val token = tokenGroup.findActor<TokenActor>("lock:$victim") ?: return
        token.remove()
        fxGroup.addActor(token)
        raiseToken(token)
    }

    /** Капкан срабатывает: верхний жетон щёлкает и поднимается. */
    private fun snapTrap(side: Side) {
        val count = shownTraps[side] ?: 0
        val token = tokenGroup.findActor<TokenActor>("trap:$side:${count - 1}") ?: return
        token.remove()
        fxGroup.addActor(token)
        val snap = director.duration(0.09f)
        token.addAction(
            Actions.sequence(
                Actions.scaleTo(1.22f, 0.8f, snap),
                Actions.scaleTo(1f, 1f, snap),
                Actions.run { raiseToken(token) },
            ),
        )
    }

    /** Место очередного капкана в гнезде ловушек: стопка со сдвигом, чтобы было видно, сколько. */
    private fun trapPlace(side: Side, index: Int): Pair<Float, Float> {
        val (sx, sy) = table.socket(side, TableLayout.Socket.TRAP)
        return (sx + index * 9f) to (sy - index * 6f)
    }

    /** Жетон действия (I, R) ложится на своё место и ждёт исхода. */
    private fun placeActionToken(side: Side, letter: Letter) {
        // Перо R лежит на столе у лотка, а не на стопке (Rail 03.12: жетон наезжал на карту).
        val (x, y) = if (letter == Letter.I || !club) table.besideOf(if (letter == Letter.I) deckRect(side) else discardTarget(side)) else besideDiscard(side)
        actionTokens.remove(side)?.let(::raiseToken)
        val token = effectToken(letter, x, y)
        fxGroup.addActor(token)
        actionTokens[side] = token
        dropToken(token)
    }

    private fun liftActionToken(side: Side) {
        actionTokens.remove(side)?.let(::raiseToken)
    }

    /** Маркер хода переезжает в гнездо активной стороны — по дуге, без вращений (E8 р.6). */
    private fun moveMarker(side: Side, done: () -> Unit) {
        val token = marker ?: return done()
        val (x, y) = table.socket(side, TableLayout.Socket.MARKER)
        if (markerSide == side) return done()
        markerSide = side
        val duration = director.duration(0.5f)
        token.addAction(
            Actions.sequence(
                Actions.parallel(
                    Actions.moveTo(x - token.width / 2f, y - token.height / 2f, duration, Interpolation.sine),
                    LiftArc(MARKER_ARC, duration),
                ),
                Actions.run {
                    landOn(Rectangle(token.x, token.y, token.width, token.height), 0.5f)
                    done()
                },
            ),
        )
    }

    /** Кубики E5: каждый катится со своей стороны стола к центру коврика. */
    private fun rollDice(event: GameEvent.GameStarted, done: () -> Unit) {
        game.sound.play(SoundManager.Sfx.DICE_ROLL, pitchVariation = false)
        val space = painter.space
        fun world(x: Float, y: Float) = space.toWorld(x, y).let { it.x to it.y }
        val size = table.cardWidth * DIE_OF_CARD * space.scaleAt(TableSpace.WIDTH / 2f, TableSpace.HEIGHT / 2f)
        val scale = GamePrefs.animationSpeed.factor
        dice.roll(
            youValue = event.youRoll, aiValue = event.aiRoll,
            youFrom = world(TableSpace.WIDTH * 0.28f, -40f), youTo = world(TableSpace.WIDTH * 0.46f, TableSpace.HEIGHT * 0.38f),
            aiFrom = world(TableSpace.WIDTH * 0.72f, TableSpace.HEIGHT + 60f), aiTo = world(TableSpace.WIDTH * 0.55f, TableSpace.HEIGHT * 0.62f),
            dieSize = size, scale = scale,
        ) { done() }
    }

    /**
     * Прячет карту доски, стоящую в заданном месте.
     *
     * Возвращать видимость не нужно: сразу после анимации доска пересобирается.
     */
    private fun hideCardAt(rect: Rectangle) {
        val centerX = rect.x + rect.width / 2f
        val centerY = rect.y + rect.height / 2f
        val reach = rect.width * 0.6f
        cardGroup.children
            .filterIsInstance<CardActor>()
            .firstOrNull {
                it.isVisible &&
                    kotlin.math.abs(it.x + it.width / 2f - centerX) < reach &&
                    kotlin.math.abs(it.y + it.height / 2f - centerY) < reach
            }
            ?.isVisible = false
    }

    /**
     * Полёт карты, покидающей руку игрока.
     *
     * Стартовая точка берётся у карты с индексом из события, а не у первой карты
     * с такой буквой: одинаковых букв в руке бывает несколько, и поиск по букве
     * уносил со стола не ту карту, на которую нажали.
     */
    private fun flyFromHand(
        side: Side,
        handIndex: Int,
        to: Rectangle,
        letter: Letter?,
        sound: SoundManager.Sfx?,
        seconds: Float,
        shake: Boolean = false,
        done: () -> Unit,
    ) {
        val card = handCard(side, handIndex)
        // Рука противника на столе не разложена: его карта появляется из-за дальнего
        // края коврика, рубашкой, и открывается по пути — как у живого соперника.
        val from = card?.let { Rectangle(it.x, it.y, it.width, it.height) } ?: handTarget(side)
        // Прячем именно этого актёра: в руке карты наезжают друг на друга, и поиск
        // по координате точки вылета может попасть в соседнюю.
        card?.isVisible = false
        flyCard(
            from, to, letter, sound, seconds, shake, hideSource = false,
            fromRotation = card?.rotation ?: 0f,
            flip = club && side == Side.AI,
            done = done,
        )
    }

    /**
     * Ghost-карта, летящая между зонами. Сами актёры доски не двигаются.
     *
     * На столе клуба полёт — дуга над ковриком (E1 «упругий»): карта поднимается,
     * её тень остаётся на столе. [flip] — карта вылетает рубашкой и открывается на
     * середине пути (добор из колоды). [vanish] — уходит в руку противника и тает.
     */
    private fun flyCard(
        from: Rectangle,
        to: Rectangle,
        letter: Letter?,
        sound: SoundManager.Sfx?,
        seconds: Float,
        shake: Boolean = false,
        hideSource: Boolean = true,
        fromRotation: Float = 0f,
        toRotation: Float = 0f,
        flip: Boolean = false,
        vanish: Boolean = false,
        /** Слот крупного показа по пути (T-03, E-R): карта встаёт туда, держится [showHold] и уходит в руку. */
        showcase: Rectangle? = null,
        // 0.7 × темп стола 1.7 ≈ 1.2 с на экране — норма T-03 (судья: показ шёл ~3 с).
        showHold: Float = 0.7f,
        done: () -> Unit,
    ) {
        if (showcase != null && club) return showcaseFlight(from, to, letter, sound, showcase, showHold, fromRotation, toRotation, flip, vanish, hideSource, done)
        sound?.let(game.sound::play)
        val duration = director.duration(seconds)
        // Карта на доске, стоящая в точке вылета, прячется: без этого во время
        // полёта видны обе — оригинал в руке и летящий призрак.
        if (hideSource) hideCardAt(from)
        val ghost = CardActor(assets, letter, faceUp = letter != null && !flip)
        ghost.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
        ghost.rotation = fromRotation
        fxGroup.addActor(ghost)

        val arc = if (!club) Actions.delay(0f) else LiftArc(FLY_ARC, duration)
        val turn = if (club) Actions.rotateTo(toRotation, duration, Interpolation.sine) else Actions.delay(0f)
        val open = if (flip && letter != null) {
            Actions.sequence(Actions.delay(duration * 0.5f), Actions.run { ghost.faceUp = true })
        } else {
            Actions.delay(0f)
        }
        val fade = if (vanish) Actions.fadeOut(duration, Interpolation.pow3In) else Actions.delay(0f)

        val move = Actions.sequence(
            if (shake && club) {
                // Запрет или ловушка: карта дёргается на месте, потом уходит (E1 A-21).
                Actions.repeat(
                    5,
                    Actions.sequence(
                        Actions.rotateBy(5f, duration * 0.06f),
                        Actions.rotateBy(-5f, duration * 0.06f),
                    ),
                )
            } else if (shake) {
                Actions.repeat(
                    4,
                    Actions.sequence(
                        Actions.moveBy(8f, 0f, duration * 0.05f),
                        Actions.moveBy(-8f, 0f, duration * 0.05f),
                    ),
                )
            } else {
                Actions.delay(0f)
            },
            Actions.parallel(
                Actions.moveTo(to.x, to.y, duration, Interpolation.swing),
                Actions.sizeTo(to.width, to.height, duration, Interpolation.sine),
                arc, turn, open, fade,
            ),
            Actions.run {
                if (letter != null && !vanish) {
                    lastLanding = HandPose(letter, Rectangle(ghost.x, ghost.y, ghost.width, ghost.height), ghost.rotation)
                }
                ghost.remove()
                done()
            },
        )
        ghost.addAction(move)
    }

    /**
     * Полёт с крупным показом (07 T-03 и E-R): рубашка выходит из колоды или карта из
     * лотка, переворачивается в полёте и встаёт в слот показа с наклоном −15°,
     * выпрямляется (0.25 с, `pow2Out`), держится — игрок успевает прочесть, что
     * пришло, — и уходит в руку (0.25 с). Подъём над столом даёт тень.
     */
    private fun showcaseFlight(
        from: Rectangle, to: Rectangle, letter: Letter?, sound: SoundManager.Sfx?, show: Rectangle, hold: Float,
        fromRotation: Float, toRotation: Float, flip: Boolean, vanish: Boolean, hideSource: Boolean, done: () -> Unit,
    ) {
        sound?.let(game.sound::play)
        dropAiPreview()
        if (hideSource) hideCardAt(from)
        val ghost = CardActor(assets, letter, faceUp = letter != null && !flip)
        ghost.setBounds(from.x, from.y, from.width, from.height, centerOrigin = true)
        ghost.rotation = fromRotation
        fxGroup.addActor(ghost)
        val rise = d(0.4f)
        ghost.addAction(
            Actions.sequence(
                Actions.parallel(
                    Actions.moveTo(show.x, show.y, rise, Interpolation.pow2Out),
                    Actions.sizeTo(show.width, show.height, rise, Interpolation.pow2Out),
                    LiftTo(SHOW_LIFT, rise, Interpolation.pow2Out),
                    Actions.rotateTo(-15f, rise, Interpolation.sine),
                    Actions.sequence(
                        Actions.delay(rise * 0.45f),
                        // Переворот — объявленная подмена со сжатием (pipeline §4), в середине пути.
                        Actions.scaleTo(0.94f, 1.04f, d(0.05f)),
                        Actions.run { if (letter != null) ghost.faceUp = true },
                        Actions.scaleTo(1f, 1f, d(0.07f)),
                    ),
                ),
                Actions.rotateTo(0f, d(0.25f), Interpolation.pow2Out),
                Actions.run {
                    val c = painter.space.toWorld(show.x + show.width / 2f, show.y + show.height / 2f, scratch)
                    tableFx.ring(c.x, c.y + SHOW_LIFT, show.width * painter.space.scaleAt(show.x, show.y) * 1.6f, COLD_HALO, 0.5f)
                },
                Actions.delay(d(hold)),
                Actions.parallel(
                    Actions.moveTo(to.x, to.y, d(0.25f), Interpolation.pow2In),
                    Actions.sizeTo(to.width, to.height, d(0.25f), Interpolation.pow2In),
                    LiftTo(0f, d(0.25f), Interpolation.pow2In),
                    Actions.rotateTo(toRotation, d(0.25f)),
                    if (vanish) Actions.fadeOut(d(0.25f), Interpolation.pow3In) else Actions.delay(0f),
                ),
                Actions.run {
                    if (letter != null && !vanish) {
                        lastLanding = HandPose(letter, Rectangle(ghost.x, ghost.y, ghost.width, ghost.height), ghost.rotation)
                    }
                    ghost.remove()
                    done()
                },
            ),
        )
    }

    /** Вспышка, звезда, кольцо и тематический элемент школы на месте приземления карты. */
    private fun impact(target: Rectangle, letter: Letter, side: Side) {
        if (club) {
            // Посадка — лёгкий удар L1 (pipeline-rules §3): пыль по контуру, короткий
            // стоп, без толчка стола. Ореол — цвет стороны из словаря 04 §1: голубой
            // у своей карты, тёплый у карты противника. У действий I и R жетон
            // ложится туда, где действие случится: к колоде или к сбросу.
            val cx = target.x + target.width / 2f
            val cy = target.y + target.height / 2f
            strike.contact(cx, target.y + target.height * 0.15f, target.width, Strike.Level.L1, Strike.Outcome.LAND)
            painter.space.toWorld(cx, cy, scratch).let {
                val w = target.width * painter.space.scaleAt(cx, cy)
                tableFx.ring(it.x, it.y, w * 2.2f, if (side == Side.YOU) COLD_HALO else WARM_HALO, 0.5f)
                if (side == Side.YOU) tableFx.debris(it.x, it.y + w * 0.4f, TableFx.Debris.SPARKS_ICE, 10, 0f, 1f, 0.6f)
            }
            if (letter == Letter.I || letter == Letter.R) placeActionToken(side, letter)
            return
        }
        val color = Palette.school(letter)
        val duration = director.duration(0.45f)
        val centerX = target.x + target.width / 2f
        val centerY = target.y + target.height / 2f

        // Мягкое свечение цвета школы.
        addGlow(assets.glow, centerX, centerY, target.width * 2.0f, 0.85f, color) { actor ->
            actor.addAction(
                Actions.sequence(
                    Actions.parallel(
                        Actions.fadeOut(duration, Interpolation.pow3Out),
                        Actions.scaleTo(1.3f, 1.3f, duration),
                    ),
                    Actions.run { actor.remove() },
                ),
            )
        }

        // Звезда-вспышка: быстрая, почти белая.
        assets.vfxRegion("fx_burst_star")?.let { region ->
            addGlow(region, centerX, centerY, target.width * 1.7f, 1f, Palette.rgba(color, 1f).lerp(Color.WHITE, 0.5f)) { actor ->
                actor.setScale(0.5f)
                actor.addAction(
                    Actions.sequence(
                        Actions.parallel(
                            Actions.scaleTo(1.15f, 1.15f, duration * 0.6f, Interpolation.pow3Out),
                            Actions.sequence(Actions.delay(duration * 0.25f), Actions.fadeOut(duration * 0.6f)),
                        ),
                        Actions.run { actor.remove() },
                    ),
                )
            }
        }

        // Кольцо ударной волны расходится наружу.
        assets.vfxRegion("fx_shockwave")?.let { region ->
            addGlow(region, centerX, centerY, target.width * 1.2f, 0.9f, color) { actor ->
                actor.setScale(0.35f)
                actor.addAction(
                    Actions.sequence(
                        Actions.parallel(
                            Actions.scaleTo(1.7f, 1.7f, duration * 1.4f, Interpolation.pow2Out),
                            Actions.fadeOut(duration * 1.4f, Interpolation.pow2In),
                        ),
                        Actions.run { actor.remove() },
                    ),
                )
            }
        }

        schoolBurst(letter, centerX, centerY, target.width)
    }

    /**
     * Тематический элемент школы поверх вспышки: у каждой буквы свой почерк,
     * чтобы эффект читался без чтения журнала.
     */
    private fun schoolBurst(letter: Letter, centerX: Float, centerY: Float, cardWidth: Float) {
        // Единственный показ того, какая именно школа сработала: держим дольше вспышки.
        val duration = director.duration(0.8f)
        val color = Palette.school(letter)
        when (letter) {
            // Запрет: рунное кольцо раскрывается, от него разлетаются звенья ледяной цепи.
            Letter.F -> {
                assets.vfxRegion("fx_ring_rune")?.let { region ->
                    addGlow(region, centerX, centerY, cardWidth * 1.5f, 0.95f, color) { actor ->
                        actor.setScale(0.4f)
                        actor.addAction(
                            Actions.sequence(
                                Actions.parallel(
                                    Actions.scaleTo(1.1f, 1.1f, duration, Interpolation.pow3Out),
                                    Actions.rotateBy(90f, duration),
                                    Actions.sequence(Actions.delay(duration * 0.4f), Actions.fadeOut(duration * 0.6f)),
                                ),
                                Actions.run { actor.remove() },
                            ),
                        )
                    }
                }
                assets.vfxRegion("fx_chain_link")?.let { region ->
                    repeat(3) { index ->
                        val angle = -30f + index * 30f
                        addGlow(region, centerX, centerY, cardWidth * 0.42f, 1f, Color.WHITE) { actor ->
                            actor.rotation = angle
                            actor.addAction(
                                Actions.sequence(
                                    Actions.parallel(
                                        Actions.moveBy(
                                            MathUtils.cosDeg(angle - 90f) * cardWidth * 0.7f,
                                            MathUtils.sinDeg(angle - 90f) * cardWidth * 0.7f,
                                            duration, Interpolation.pow2Out,
                                        ),
                                        Actions.fadeOut(duration, Interpolation.pow2In),
                                    ),
                                    Actions.run { actor.remove() },
                                ),
                            )
                        }
                    }
                }
            }
            // Прирост: листья поднимаются вверх.
            Letter.I -> assets.vfxRegion("fx_leaf")?.let { region ->
                repeat(5) { index ->
                    val offsetX = MathUtils.random(-0.45f, 0.45f) * cardWidth
                    addGlow(region, centerX + offsetX, centerY, cardWidth * 0.3f, 1f, Color.WHITE) { actor ->
                        actor.rotation = MathUtils.random(-40f, 40f)
                        actor.addAction(
                            Actions.sequence(
                                Actions.delay(index * duration * 0.08f),
                                Actions.parallel(
                                    Actions.moveBy(offsetX * 0.4f, cardWidth * 1.1f, duration, Interpolation.sineOut),
                                    Actions.rotateBy(MathUtils.random(-60f, 60f), duration),
                                    Actions.fadeOut(duration, Interpolation.pow2In),
                                ),
                                Actions.run { actor.remove() },
                            ),
                        )
                    }
                }
            }
            // Возврат: угольки взлетают из-под карты.
            Letter.R -> assets.vfxRegion("fx_ember")?.let { region ->
                repeat(6) { index ->
                    val offsetX = MathUtils.random(-0.4f, 0.4f) * cardWidth
                    addGlow(region, centerX + offsetX, centerY - cardWidth * 0.3f, cardWidth * 0.22f, 1f, Color.WHITE) { actor ->
                        actor.addAction(
                            Actions.sequence(
                                Actions.delay(index * duration * 0.06f),
                                Actions.parallel(
                                    Actions.moveBy(offsetX * 0.5f, cardWidth * 1.3f, duration, Interpolation.sineOut),
                                    Actions.fadeOut(duration, Interpolation.pow2In),
                                ),
                                Actions.run { actor.remove() },
                            ),
                        )
                    }
                }
            }
            // Кража: след когтей наискось по карте.
            Letter.S -> assets.vfxRegion("fx_claw_slash")?.let { region ->
                addGlow(region, centerX, centerY, cardWidth * 1.6f, 1f, Color.WHITE) { actor ->
                    actor.rotation = -18f
                    actor.setScale(0.7f)
                    actor.addAction(
                        Actions.sequence(
                            Actions.parallel(
                                Actions.scaleTo(1.25f, 1.25f, duration * 0.7f, Interpolation.pow3Out),
                                Actions.sequence(Actions.delay(duration * 0.2f), Actions.fadeOut(duration * 0.8f)),
                            ),
                            Actions.run { actor.remove() },
                        ),
                    )
                }
            }
            // Ловушка: челюсти капкана схлопываются.
            Letter.T -> assets.vfxRegion("fx_snare_jaws")?.let { region ->
                addGlow(region, centerX, centerY, cardWidth * 1.5f, 1f, Color.WHITE) { actor ->
                    actor.setScale(1.35f)
                    actor.addAction(
                        Actions.sequence(
                            Actions.parallel(
                                Actions.scaleTo(0.95f, 0.95f, duration * 0.45f, Interpolation.pow3In),
                                Actions.sequence(Actions.delay(duration * 0.45f), Actions.fadeOut(duration * 0.55f)),
                            ),
                            Actions.run { actor.remove() },
                        ),
                    )
                }
            }
        }
    }

    /** Кладёт светящийся элемент по центру и отдаёт его на настройку анимации. */
    private inline fun addGlow(
        region: com.badlogic.gdx.graphics.g2d.TextureRegion,
        centerX: Float,
        centerY: Float,
        width: Float,
        alpha: Float,
        color: Color,
        configure: (GlowActor) -> Unit,
    ) {
        val height = width * region.regionHeight / region.regionWidth
        val actor = GlowActor(region)
        actor.setBounds(centerX - width / 2f, centerY - height / 2f, width, height)
        actor.setOrigin(width / 2f, height / 2f)
        actor.color = Palette.rgba(color, alpha)
        fxGroup.addActor(actor)
        configure(actor)
    }

    private fun pulse(target: Rectangle, color: Color, done: () -> Unit) {
        val glow = com.badlogic.gdx.scenes.scene2d.ui.Image(assets.glow)
        glow.color = Palette.rgba(color, 0f)
        glow.setBounds(target.x, target.y - target.height * 0.2f, target.width, target.height * 1.4f)
        fxGroup.addActor(glow)
        // Пульс — единственный показ запрета и ловушки, поэтому он длиннее полёта карты.
        val duration = director.duration(0.55f)
        glow.addAction(
            Actions.sequence(
                Actions.alpha(0.8f, duration, Interpolation.fade),
                Actions.alpha(0f, duration, Interpolation.fade),
                // Удаляем внутри run: снятый со сцены актёр больше не тикает,
                // и всё, что стоит в очереди после removeActor, не выполнится.
                Actions.run {
                    glow.remove()
                    done()
                },
            ),
        )
    }

    /**
     * Вспышка на месте флага запрета, висящего на стороне [victim].
     *
     * Флаг исчезает молча, при следующей пересборке доски, — а исчезает он ровно
     * тогда, когда взгляд занят летящей в сброс картой. Вспышка привязывает одно
     * к другому: стало видно, из-за чего карта улетела.
     */
    private fun flashBanner(victim: Side) {
        val rect = forbidBannerRect(victim)
        val letter = shownForbid[victim] ?: Letter.F
        val region = assets.vfxRegion("fx_burst_star") ?: return
        val duration = director.duration(0.5f)
        addGlow(
            region,
            rect.x + rect.width / 2f,
            rect.y + rect.height / 2f,
            rect.width * 3f,
            1f,
            Palette.rgba(Palette.school(letter), 1f).lerp(Color.WHITE, 0.5f),
        ) { actor ->
            actor.setScale(0.4f)
            actor.addAction(
                Actions.sequence(
                    Actions.parallel(
                        Actions.scaleTo(1.3f, 1.3f, duration, Interpolation.pow3Out),
                        Actions.fadeOut(duration, Interpolation.pow2In),
                    ),
                    Actions.run { actor.remove() },
                ),
            )
        }
    }

    private fun animateDice(event: GameEvent.GameStarted, done: () -> Unit) {
        game.sound.play(SoundManager.Sfx.DICE_ROLL, pitchVariation = false)
        val duration = director.duration(1.1f)
        val size = layout.cardHeight * 0.8f
        val centerY = layout.worldHeight / 2f
        val dice = listOf(event.youRoll, event.aiRoll).mapIndexed { index, value ->
            val image = com.badlogic.gdx.scenes.scene2d.ui.Image(assets.dieFace(value))
            image.setBounds(
                layout.worldWidth / 2f + (if (index == 0) -size * 1.2f else size * 0.2f),
                centerY + size,
                size,
                size,
            )
            fxGroup.addActor(image)
            image
        }
        dice.forEachIndexed { index, image ->
            image.addAction(
                Actions.sequence(
                    Actions.delay(duration * 0.1f * index),
                    Actions.moveTo(image.x, centerY, duration * 0.6f, Interpolation.bounceOut),
                    Actions.delay(duration * 0.5f),
                    Actions.fadeOut(duration * 0.3f),
                    Actions.run {
                        image.remove()
                        if (index == dice.lastIndex) done()
                    },
                ),
            )
        }
    }

    private fun delay(seconds: Float, done: () -> Unit) {
        val duration = director.duration(seconds)
        if (duration <= 0f) {
            done()
            return
        }
        stage.addAction(Actions.sequence(Actions.delay(duration), Actions.run { done() }))
    }

    // ------------------------------------------------------------- отрисовка

    /** Пересобирает карты на столе под текущее состояние. */
    private fun syncBoard() {
        cardGroup.clear()
        if (club) {
            syncTable()
            return
        }
        tokenGroup.clear()
        marker = null

        addSpaceCards(Side.AI)
        addSpaceCards(Side.YOU)
        addForbidBanners()
        addHandCards()

        // Колода одна на обе стороны: рисуем её, пока хоть у кого-то остались карты.
        val deckAlive = Side.entries.any { state.side(it).deck.isNotEmpty() }
        if (deckAlive) {
            val rect = layout.deck
            val stack = assets.uiRegion("deck_stack")
            if (stack != null) {
                val image = com.badlogic.gdx.scenes.scene2d.ui.Image(stack)
                val height = rect.width * stack.regionHeight / stack.regionWidth
                image.setBounds(rect.x, rect.y + (rect.height - height) / 2f, rect.width, height)
                cardGroup.addActor(image)
            } else {
                val back = CardActor(assets, null, faceUp = false)
                back.setBounds(rect.x, rect.y, rect.width, rect.height, centerOrigin = true)
                cardGroup.addActor(back)
            }
        }
    }

    /**
     * Стол клуба: карты SPACE в своих слотах, сброс стопкой в конце ряда, жетоны
     * состояний в гнёздах, рука веером. Колоды нарисованы на картине — их не рисуем.
     */
    /** Пересобрать только стопку сброса стороны — под то, что уже показано. */
    private fun refreshDiscard(side: Side) {
        discardActors.remove(side)?.remove()
        val discard = visualDiscard(side)
        if (discard.isEmpty()) return
        val rect = table.discard(side)
        val top = CardActor(assets, discard.last())
        top.stackCount = discard.size
        top.pileSeed = side.ordinal + 1
        top.setBounds(rect.x, rect.y, rect.width, rect.height, centerOrigin = true)
        top.rotation = table.discardTilt(side)
        cardGroup.addActor(top)
        discardActors[side] = top
    }

    private fun syncTable() {
        discardActors.clear()
        for (side in Side.entries) {
            val space = visualSpace(side)
            for (letter in Letter.ALL) {
                val count = space.count { it == letter }
                if (count == 0) continue
                val slot = table.spaceSlot(side, letter)
                val card = CardActor(assets, letter)
                card.stackCount = count
                card.stackStyle = CardActor.StackStyle.LADDER
                card.setBounds(slot.x, slot.y, slot.width, slot.height, centerOrigin = true)
                cardGroup.addActor(card)
            }
            // Сброс лицом вверх, растущей стопкой: сверху — последняя сброшенная (E8 р.6).
            val discard = visualDiscard(side)
            if (discard.isNotEmpty()) {
                val rect = table.discard(side)
                val top = CardActor(assets, discard.last())
                top.stackCount = discard.size
                top.pileSeed = side.ordinal + 1
                top.setBounds(rect.x, rect.y, rect.width, rect.height, centerOrigin = true)
                top.rotation = table.discardTilt(side)
                cardGroup.addActor(top)
                discardActors[side] = top
            }
        }
        addHandCards()
        syncTokens()
    }

    /** Жетоны состояний пересобираются из того, что уже показано; маркер — один на партию. */
    private fun syncTokens() {
        val keep = marker
        tokenGroup.clear()
        // Запрет — один замок на карте F того, кто его наложил (E9 р.1): пока карта
        // на столе, запрет в силе. Дубль-жетон в гнезде жертвы сбивал с толку.
        for ((victim, letter) in shownForbid) {
            // Замок держится, пока запрет в силе, даже если карту F уже унесли: снятие
            // запрета — отдельное событие, и замок должен дожить до своего раскола (R0-02).
            tokenGroup.addActor(lockToken(victim, letter))
        }
        for (side in Side.entries) {
            repeat(shownTraps[side] ?: 0) { i ->
                val (x, y) = trapPlace(side, i)
                tokenGroup.addActor(effectToken(Letter.T, x, y).apply { name = "trap:$side:$i" })
            }
        }
        addServiceToken("token_menu", table.menuToken()) { showPauseDialog() }
        addServiceToken("token_rules", table.rulesToken()) { overlay.showRules() }

        val token = keep ?: TokenActor(
            assets.table.region("token_marker") ?: assets.white, assets.table, table.tokenDiameter,
        )
        val side = markerSide ?: state.turn
        if (keep == null || !token.hasActions()) {
            val (x, y) = table.socket(side, TableLayout.Socket.MARKER)
            token.placeAt(x, y)
            markerSide = side
        }
        marker = token
        tokenGroup.addActor(token)
    }

    /** Жетон-кнопка на дереве у коврика: меню и правила. */
    private fun addServiceToken(region: String, at: Pair<Float, Float>, action: () -> Unit) {
        val art = assets.table.region(region) ?: return
        val token = TokenActor(art, assets.table, table.serviceDiameter)
        token.placeAt(at.first, at.second)
        token.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                action()
            }

            override fun enter(event: InputEvent?, x: Float, y: Float, pointer: Int, fromActor: Actor?) {
                if (pointer == -1) token.addAction(LiftTo(HOVER_TOKEN, 0.12f))
            }

            override fun exit(event: InputEvent?, x: Float, y: Float, pointer: Int, toActor: Actor?) {
                if (pointer == -1) token.addAction(LiftTo(0f, 0.14f))
            }
        })
        tokenGroup.addActor(token)
    }

    /**
     * Карты ложатся в гнёзда, закреплённые за буквой: пустое гнездо сразу показывает,
     * какой буквы не хватает до набора.
     */
    private fun addSpaceCards(side: Side) {
        val zone = if (side == Side.AI) layout.aiSpace else layout.youSpace
        val space = visualSpace(side)
        val slots = layout.spaceSlots(zone)
        Letter.ALL.forEachIndexed { index, letter ->
            val count = space.count { it == letter }
            if (count == 0) return@forEachIndexed
            val slot = slots[index]
            val card = CardActor(assets, letter)
            card.stackCount = count
            card.setBounds(slot.x, slot.y, slot.width, slot.height, centerOrigin = true)
            cardGroup.addActor(card)
        }
    }

    /** Флаги запрета — единственное, что висит на столе между ходами. */
    private fun addForbidBanners() {
        for (side in Side.entries) {
            shownForbid[side]?.let { addForbidBanner(side, it) }
        }
    }

    /**
     * Флаг у карты F стороны, наложившей запрет на [victim].
     *
     * Свою названную букву игрок видит, чужую — нет: скрытая информация здесь
     * часть правил (01-rules-spec §5.1), а не недоделка интерфейса.
     */
    private fun addForbidBanner(victim: Side, letter: Letter) {
        val rect = forbidBannerRect(victim)
        val banner = ForbidBanner(assets, letter.takeIf { victim == Side.AI }) { elapsedSeconds }
        banner.setBounds(rect.x, rect.y, rect.width, rect.height)
        banner.setOrigin(rect.width / 2f, rect.height)
        cardGroup.addActor(banner)
        if (forbidPopOn == victim) {
            forbidPopOn = null
            unfurl(banner)
        }
    }

    /**
     * Разворачивание флага: он появляется между ходами, и без движения его не заметить.
     * Растёт от кольца вниз — точка отсчёта у актёра стоит на верхней кромке.
     */
    private fun unfurl(actor: Actor) {
        actor.setScale(1f, 0f)
        actor.color.a = 0f
        actor.addAction(
            Actions.parallel(
                Actions.scaleTo(1f, 1f, director.duration(0.4f), Interpolation.swingOut),
                Actions.fadeIn(director.duration(0.25f)),
            ),
        )
    }

    private fun addHandCards() {
        // Индекс карты уходит в команду движку, поэтому важно: отложенная рука
        // совпадает с настоящей, когда все анимации отыграли, — а разыграть карту
        // раньше и нельзя, обработчик клика ждёт простоя режиссёра.
        val hand = visualHand()
        val slots = handPlaces(hand.size)
        val playable = state.turn == Side.YOU && state.phase == Phase.AWAITING_PLAY && !state.isOver
        // Где карты руки стояли до пересборки: по ним рука перестраивается плавно,
        // а не скачком за кадр (судья, R0-03). Совпадение — по букве, по порядку.
        val before = handActors.filter { it.isVisible }.map { HandPose(it.letter, Rectangle(it.x, it.y, it.width, it.height), it.rotation) }.toMutableList()
        val landing = lastLanding
        lastLanding = null
        val flip = flipDealt
        flipDealt = false
        handActors.clear()
        hand.forEachIndexed { index, letter ->
            val (baseSlot, turn) = slots[index]
            // T-01: в свой ход рука поднимается на 15 и получает обводки «можно».
            val slot = if (playable && club) Rectangle(baseSlot).also { it.y += HAND_RAISE } else baseSlot
            val card = CardActor(assets, letter)
            card.setBounds(slot.x, slot.y, slot.width, slot.height, centerOrigin = true)
            card.rotation = turn
            val from = before.firstOrNull { it.letter == letter }?.also { before.remove(it) }
                ?: landing?.takeIf { it.letter == letter && club }
            if (from == null && club && slot !== baseSlot) {
                // Только что пришедшая карта стоит на месте без подъёма и поднимается
                // вместе с рукой, а не прыгает на 15 за кадр.
                card.setPosition(baseSlot.x, baseSlot.y)
                card.addAction(Actions.moveTo(slot.x, slot.y, director.duration(HAND_RELAYOUT), Interpolation.pow2Out))
            }
            if (from != null && club && (kotlin.math.abs(from.rect.x - slot.x) > 0.5f || kotlin.math.abs(from.rect.y - slot.y) > 0.5f)) {
                card.setPosition(from.rect.x, from.rect.y)
                card.rotation = from.rotation
                val t = director.duration(HAND_RELAYOUT)
                card.addAction(Actions.parallel(Actions.moveTo(slot.x, slot.y, t, Interpolation.pow2Out), Actions.rotateTo(turn, t, Interpolation.pow2Out)))
            }
            if (flip && club) {
                // После раздачи рука открывается по одной карте: ребро — и лицо (R0-04).
                card.faceUp = false
                val half = director.duration(FLIP_HALF)
                card.addAction(
                    Actions.sequence(
                        Actions.delay(director.duration(FLIP_STEP) * index),
                        Actions.scaleTo(0f, 1f, half, Interpolation.pow2In),
                        Actions.run { card.faceUp = true },
                        Actions.scaleTo(1f, 1f, half, Interpolation.pow2Out),
                    ),
                )
            }
            card.dimmed = !playable
            // Зелёная обводка «можно» (04 §1, 07 I-01): пульс 0.75↔1 за 1.5 с.
            card.playable = playable && club
            if (playable) {
                card.addListener(object : ClickListener() {
                    override fun clicked(event: InputEvent?, x: Float, y: Float) {
                        if (!director.isIdle || sending) return
                        game.sound.unlock()
                        apply(Command.PlayCard(index))
                    }

                    override fun enter(event: InputEvent?, x: Float, y: Float, pointer: Int, fromActor: Actor?) {
                        if (pointer != -1) return
                        // Ховер E1: карта приподнимается и выпрямляется, упруго.
                        if (club) {
                            card.zIndex = Int.MAX_VALUE
                            card.addAction(Actions.parallel(LiftTo(HOVER_CARD, 0.14f, Interpolation.swingOut), Actions.rotateTo(0f, 0.14f)))
                        } else {
                            card.addAction(Actions.moveBy(0f, HOVER_LIFT, 0.12f))
                        }
                    }

                    override fun exit(event: InputEvent?, x: Float, y: Float, pointer: Int, toActor: Actor?) {
                        if (pointer != -1) return
                        if (club) {
                            card.addAction(Actions.parallel(LiftTo(0f, 0.17f, Interpolation.sineOut), Actions.rotateTo(turn, 0.17f)))
                        } else {
                            card.addAction(Actions.moveBy(0f, -HOVER_LIFT, 0.12f))
                        }
                    }
                })
            }
            card.startIdle(index)
            handActors += card
            cardGroup.addActor(card)
        }
    }

    // ---------------------------------------------------------------- диалоги

    /**
     * Выход из партии: отложить или прервать.
     *
     * Без этого кнопка меню молча обрывала матч, и вернуться к нему было нельзя.
     * Третий пункт обязателен: кнопку нажимают и по ошибке.
     */
    private fun showPauseDialog() {
        if (pauseDialog != null || state.isOver) return
        if (club) {
            showPauseNotepad()
            return
        }
        val dialog = Group()
        dialog.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)

        val dim = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(0.72f))
        dim.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
        dialog.addActor(dim)

        val panelWidth = minOf(layout.worldWidth * 0.58f, layout.worldHeight * 0.9f)
        val buttonHeight = (layout.worldHeight * 0.085f).coerceIn(44f, 70f)
        val gap = layout.worldHeight * 0.02f
        val innerWidth = panelWidth * 0.8f

        // Заголовок и текст меряем до раскладки: высота панели считается по ним,
        // иначе кнопки вылезают за рамку, как только текст переносится на две строки.
        val title = Label(Strings["pause.title"], theme.title)
        title.setAlignment(com.badlogic.gdx.utils.Align.center)
        val body = overlay.wrapped(Strings["pause.body"])
        body.setAlignment(com.badlogic.gdx.utils.Align.center)
        body.setWidth(innerWidth)

        // Сетевую партию нельзя ни отложить, ни бросить молча: соперник ждёт
        // хода, и уйти из неё можно только сдавшись.
        val actions = if (online) {
            listOf<Pair<String, () -> Unit>>(
                "online.surrender" to {
                    net?.surrender()
                    dismissPauseDialog()
                },
                "pause.resume" to { dismissPauseDialog() },
            )
        } else {
            listOf<Pair<String, () -> Unit>>(
                "pause.save" to {
                    SaveGame.save(state, elapsedSeconds)
                    game.showMenu()
                },
                "pause.abandon" to {
                    SaveGame.clear()
                    game.showMenu()
                },
                "pause.resume" to { dismissPauseDialog() },
            )
        }
        val panelHeight = gap * 3f + title.prefHeight + gap + body.prefHeight +
            gap * 1.6f + buttonHeight * actions.size + gap * (actions.size - 1) + gap * 2.4f
        val panelX = (layout.worldWidth - panelWidth) / 2f
        val panelY = (layout.worldHeight - panelHeight) / 2f

        val frame = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.modalFrame)
        frame.setBounds(panelX, panelY, panelWidth, panelHeight)
        dialog.addActor(frame)

        title.setBounds(panelX, panelY + panelHeight - gap * 3f - title.prefHeight, panelWidth, title.prefHeight)
        dialog.addActor(title)

        body.setBounds(
            panelX + (panelWidth - innerWidth) / 2f, title.y - gap - body.prefHeight,
            innerWidth, body.prefHeight,
        )
        dialog.addActor(body)

        var buttonY = body.y - gap * 1.6f - buttonHeight
        for ((key, action) in actions) {
            val button = TextButton(Strings[key], theme.buttonCompact)
            button.label.setFontScale(PAUSE_BUTTON_SCALE)
            button.setBounds(panelX + (panelWidth - innerWidth) / 2f, buttonY, innerWidth, buttonHeight)
            button.addListener(object : ClickListener() {
                override fun clicked(event: InputEvent?, x: Float, y: Float) {
                    game.sound.play(SoundManager.Sfx.UI_CLICK)
                    action()
                }
            })
            dialog.addActor(button)
            buttonY -= buttonHeight + gap
        }

        dialog.color.a = 0f
        dialog.addAction(Actions.fadeIn(0.18f))
        dialogGroup.addActor(dialog)
        pauseDialog = dialog
    }

    /** Пауза на столе клуба — запись в блокноте, а не окно (E8 р.2). */
    /**
     * Ширина блокнота паузы и итога. В портрете экран вдвое уже, и блокнот в 62 %
     * ширины давал почерк мельче 16 px (судья, R0-02): там он почти во всю ширину.
     */
    private val notepadSize: Float get() = if (layout.portrait) 0.94f else 0.62f

    private fun showPauseNotepad() {
        val pad = Notepad(assets, theme, layout.worldWidth, layout.worldHeight, size = notepadSize)
        pad.leftPage(Strings["pause.title"], Strings["pause.body"])
        val actions = if (online) {
            listOf<Pair<String, () -> Unit>>(
                "pause.resume" to { dismissPauseDialog() },
                "online.surrender" to {
                    net?.surrender()
                    dismissPauseDialog()
                },
            )
        } else {
            listOf<Pair<String, () -> Unit>>(
                "pause.resume" to { dismissPauseDialog() },
                "pause.save" to {
                    SaveGame.save(state, elapsedSeconds)
                    game.showMenu()
                },
                "pause.abandon" to {
                    SaveGame.clear()
                    game.showMenu()
                },
            )
        }
        actions.forEachIndexed { index, (key, action) ->
            pad.item(index, Strings[key]) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                action()
            }
        }
        dialogGroup.addActor(pad)
        pauseDialog = pad
    }

    private fun dismissPauseDialog() {
        pauseDialog?.remove()
        pauseDialog = null
    }

    private fun showChoiceDialog() {
        val pending = state.pending ?: return
        val titleKey = when (pending.kind) {
            ChoiceKind.FORBID_LETTER -> "choice.forbid"
            ChoiceKind.RECOVER_LETTER -> "choice.recover"
            ChoiceKind.STEAL_TARGET -> "choice.steal"
            ChoiceKind.TRAP_DISCARD -> "choice.trap"
        }
        if (club) {
            if (pending.kind == ChoiceKind.FORBID_LETTER) {
                showChoiceTokens(pending.options.map { it.letter }, Strings[titleKey])
            } else {
                showChoiceOnCards(pending.kind, pending.options, Strings[titleKey])
            }
            return
        }

        val dialog = Group()
        dialog.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)

        val dim = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(0.72f))
        dim.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
        dialog.addActor(dim)

        val title = Label(Strings[titleKey], theme.title)
        title.setAlignment(com.badlogic.gdx.utils.Align.center)
        title.setBounds(0f, layout.worldHeight * 0.62f, layout.worldWidth, title.prefHeight)
        dialog.addActor(title)

        val cardWidth = layout.cardWidth * 0.85f
        val cardHeight = layout.cardHeight * 0.85f
        val gap = cardWidth * 0.18f
        val options = pending.options
        val totalWidth = options.size * cardWidth + (options.size - 1) * gap
        val scale = if (totalWidth > layout.worldWidth * 0.9f) layout.worldWidth * 0.9f / totalWidth else 1f
        var x = (layout.worldWidth - totalWidth * scale) / 2f
        val y = layout.worldHeight * 0.32f

        options.forEachIndexed { index, option ->
            val card = CardActor(assets, option.letter)
            card.setBounds(x, y, cardWidth * scale, cardHeight * scale, centerOrigin = true)
            card.addListener(object : ClickListener() {
                override fun clicked(event: InputEvent?, x: Float, y: Float) {
                    dismissChoiceDialog()
                    game.sound.play(SoundManager.Sfx.UI_CLICK)
                    apply(Command.ChooseOption(index))
                }
            })
            dialog.addActor(card)
            x += (cardWidth + gap) * scale
        }

        dialog.color.a = 0f
        dialog.addAction(Actions.fadeIn(director.duration(0.22f)))
        dialogGroup.addActor(dialog)
        choiceDialog = dialog
    }

    /**
     * Выбор на столе клуба (E8 р.2): перед рукой ложатся жетоны-выбивки с буквами,
     * над ними — бирка с вопросом почерком. Нажатый жетон и есть ответ.
     */
    private fun showChoiceTokens(letters: List<Letter>, title: String) {
        val group = PlaneGroup()
        group.painter = painter
        group.setSize(layout.worldWidth, layout.worldHeight)
        // Касания ловят только дети: иначе группа во весь экран закрыла бы карты под ней.
        group.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.childrenOnly
        val (tx, ty) = table.choiceCaption()
        group.addActor(com.first.game.ui.table.PaperTag(assets, title, tx, ty))
        addChoiceTokens(group, letters)
    }

    /**
     * Выбор карты (E9 р.1): нажимают прямо на карту. S — карты соперника на коврике
     * приподнимаются, T — карты своей руки, R — сброс раскладывается веером над
     * ковриком. Рядом — бирка с вопросом почерком.
     */
    private fun showChoiceOnCards(kind: ChoiceKind, options: List<com.first.game.domain.ChoiceOption>, title: String) {
        val group = PlaneGroup()
        group.painter = painter
        group.setSize(layout.worldWidth, layout.worldHeight)
        // Касания ловят только дети: иначе группа во весь экран закрыла бы карты под ней.
        group.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.childrenOnly
        fun choose(position: Int) {
            dismissChoiceDialog()
            game.sound.play(SoundManager.Sfx.UI_CLICK)
            apply(Command.ChooseOption(position))
        }
        when (kind) {
            ChoiceKind.STEAL_TARGET -> {
                group.addActor(com.first.game.ui.table.PaperTag(assets, title, TableSpace.WIDTH / 2f, TableLayout.y(-0.07f)))
                // Одинаковые буквы в слоте — одна стопка: крадётся любая из них.
                for (letter in options.map { it.letter }.distinct()) {
                    val position = options.indexOfFirst { it.letter == letter }
                    val slot = table.spaceSlot(Side.AI, letter)
                    val card = cardGroup.children.filterIsInstance<CardActor>()
                        .firstOrNull { kotlin.math.abs(it.x - slot.x) < 1f && kotlin.math.abs(it.y - slot.y) < 1f } ?: continue
                    offerCard(card) { choose(position) }
                }
            }

            ChoiceKind.TRAP_DISCARD -> {
                group.addActor(com.first.game.ui.table.PaperTag(assets, title, TableSpace.WIDTH / 2f, TableLayout.y(1.02f)))
                options.forEachIndexed { position, option ->
                    val card = handActors.getOrNull(option.index) ?: return@forEachIndexed
                    card.dimmed = false
                    offerCard(card) { choose(position) }
                }
            }

            else -> {
                // R: сброс раскладывается веером над серединой коврика.
                group.addActor(com.first.game.ui.table.PaperTag(assets, title, TableSpace.WIDTH / 2f, TableLayout.y(1.02f)))
                val letters = options.map { it.letter }.distinct()
                val step = table.cardWidth * 1.25f
                letters.forEachIndexed { i, letter ->
                    val position = options.indexOfFirst { it.letter == letter }
                    val card = CardActor(assets, letter)
                    val cx = TableSpace.WIDTH / 2f + (i - (letters.size - 1) / 2f) * step
                    card.setBounds(cx - table.cardWidth / 2f, TableSpace.HEIGHT / 2f - table.cardHeight / 2f, table.cardWidth, table.cardHeight, centerOrigin = true)
                    card.rotation = (i - (letters.size - 1) / 2f) * -3f
                    card.color.a = 0f
                    card.addAction(Actions.delay(i * 0.06f, Actions.fadeIn(0.2f)))
                    group.addActor(card)
                    offerCard(card) { choose(position) }
                }
            }
        }
        dialogGroup.addActor(group)
        choiceDialog = group
    }

    /** Карта, которую можно выбрать: приподнята и покачивается, нажатие — выбор. */
    private fun offerCard(card: CardActor, onPick: () -> Unit) {
        card.clearListeners()
        // Допустимая цель выбора обведена зелёным — «сюда можно» (судья R0-08).
        card.playable = true
        card.addAction(
            Actions.forever(
                Actions.sequence(
                    LiftTo(OFFER_LIFT, 0.5f, Interpolation.sine),
                    LiftTo(OFFER_LIFT * 0.55f, 0.5f, Interpolation.sine),
                ),
            ),
        )
        card.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) = onPick()
        })
    }

    private fun addChoiceTokens(group: PlaneGroup, letters: List<Letter>) {
        table.choiceRow(letters.size).forEachIndexed { index, (x, y) ->
            val letter = letters[index]
            val token = punchToken(letter.name, x, y, table.choiceDiameter)
            token.addListener(object : ClickListener() {
                override fun clicked(event: InputEvent?, x: Float, y: Float) {
                    dismissChoiceDialog()
                    game.sound.play(SoundManager.Sfx.UI_CLICK)
                    apply(Command.ChooseOption(index))
                }

                override fun enter(event: InputEvent?, x: Float, y: Float, pointer: Int, fromActor: Actor?) {
                    if (pointer == -1) token.addAction(LiftTo(HOVER_TOKEN * 1.6f, 0.12f, Interpolation.swingOut))
                }

                override fun exit(event: InputEvent?, x: Float, y: Float, pointer: Int, toActor: Actor?) {
                    if (pointer == -1) token.addAction(LiftTo(0f, 0.14f))
                }
            })
            group.addActor(token)
            token.addAction(Actions.delay(index * 0.05f, Actions.run { dropToken(token) }))
            token.color.a = 0f
        }
        // Рука на время выбора опускается: жетоны ложатся туда, где она была.
        for (card in handActors) card.addAction(Actions.moveBy(0f, -CHOICE_HAND_DROP, 0.25f, Interpolation.sine))
        dialogGroup.addActor(group)
        choiceDialog = group
    }

    private fun dismissChoiceDialog() {
        val wasOpen = choiceDialog != null
        choiceDialog?.remove()
        choiceDialog = null
        if (wasOpen && club) syncBoard()
    }

    private fun showResultDialog() {
        resultDialogShown = true
        DebugTrace.result()
        val outcome = state.outcome ?: return
        val won = outcome.winner == Side.YOU
        if (club) {
            // Итог партии — запись в том же блокноте (E8 р.5), стол под ним не гаснет.
            // Сначала полторы секунды виден финальный стол, потом по центру выезжает
            // блокнот в размер паузы (E9 р.1: маленький внизу терялся).
            // Судья R0-10: блокнот не проявляется альфой, а въезжает снизу, как
            // подвинутый по столу, непрозрачным; стол под ним притеняется отдельно.
            val pad = Notepad(assets, theme, layout.worldWidth, layout.worldHeight, dim = 0f, size = notepadSize)
            pad.clearActions()
            pad.color.a = 1f
            pad.setPosition(0f, -layout.worldHeight)
            pad.rotation = -4f
            pad.setOrigin(layout.worldWidth / 2f, layout.worldHeight / 2f)
            pad.addAction(
                Actions.delay(
                    RESULT_DELAY,
                    Actions.parallel(
                        Actions.moveTo(0f, 0f, 0.5f, Interpolation.swingOut),
                        Actions.rotateTo(0f, 0.5f, Interpolation.pow2Out),
                    ),
                ),
            )
            val padShade = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(0.3f))
            padShade.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
            padShade.touchable = com.badlogic.gdx.scenes.scene2d.Touchable.disabled
            padShade.color.a = 0f
            padShade.addAction(Actions.delay(RESULT_DELAY, Actions.fadeIn(0.4f)))
            dialogGroup.addActor(padShade)
            pad.leftPage(
                Strings[if (won) "result.victory" else "result.defeat"],
                Strings[resultReasonKey(outcome, won)],
                if (won) Notepad.WIN else Notepad.LOSE,
            )
            pad.item(0, Strings["common.newGame"]) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                game.startGame()
            }
            pad.item(1, Strings["common.menu"]) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                game.showMenu()
            }
            // Рука больше не нужна — уходит со стола, освобождая место блокноту.
            // Рука уезжает вниз за край стола по одной карте, а не тает (R0-10).
            handActors.forEachIndexed { i, card ->
                card.addAction(Actions.delay(i * 0.04f, Actions.moveBy(0f, -TableSpace.HEIGHT, 0.4f, Interpolation.pow2In)))
            }
            dialogGroup.addActor(pad)
            return
        }

        val dialog = Group()
        dialog.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
        val dim = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.dim(0.86f))
        dim.setBounds(0f, 0f, layout.worldWidth, layout.worldHeight)
        dialog.addActor(dim)

        // Рамка вокруг результата: без неё текст висит прямо на доске и выглядит недоделанным.
        val panelWidth = minOf(layout.worldWidth * 0.52f, layout.worldHeight * 0.95f)
        val panelHeight = layout.worldHeight * 0.46f
        val panelX = (layout.worldWidth - panelWidth) / 2f
        val panelY = (layout.worldHeight - panelHeight) / 2f
        val frame = com.badlogic.gdx.scenes.scene2d.ui.Image(theme.modalFrame)
        frame.setBounds(panelX, panelY, panelWidth, panelHeight)
        dialog.addActor(frame)

        val title = Label(Strings[if (won) "result.victory" else "result.defeat"], theme.titleLarge)
        title.setAlignment(com.badlogic.gdx.utils.Align.center)
        title.color = if (won) Palette.GOLD_LIGHT else Palette.TEXT_MUTED
        title.setBounds(panelX, panelY + panelHeight * 0.62f, panelWidth, title.prefHeight)
        dialog.addActor(title)

        val reason = Label(Strings[resultReasonKey(outcome, won)], theme.body)
        reason.setAlignment(com.badlogic.gdx.utils.Align.center)
        reason.wrap = true
        reason.setBounds(
            panelX + panelWidth * 0.08f,
            panelY + panelHeight * 0.44f,
            panelWidth * 0.84f,
            reason.prefHeight,
        )
        dialog.addActor(reason)

        val buttonWidth = panelWidth * 0.38f
        val buttonHeight = (layout.worldHeight * 0.085f).coerceIn(44f, 70f)
        val buttonY = panelY + panelHeight * 0.13f
        val gap = panelWidth * 0.06f

        dialog.addActor(
            resultButton(Strings["common.newGame"], panelX + panelWidth / 2f - buttonWidth - gap / 2f, buttonY, buttonWidth, buttonHeight) {
                game.startGame()
            },
        )
        dialog.addActor(
            resultButton(Strings["common.menu"], panelX + panelWidth / 2f + gap / 2f, buttonY, buttonWidth, buttonHeight) {
                game.showMenu()
            },
        )

        dialog.color.a = 0f
        dialog.addAction(Actions.fadeIn(0.3f))
        dialogGroup.addActor(dialog)
    }

    private fun resultReasonKey(outcome: com.first.game.domain.Outcome, won: Boolean): String =
        when (outcome.reason) {
            EndReason.FIRST_SET -> "result.firstSet"
            EndReason.FIVE_OF_A_KIND -> "result.fiveOfAKind"
            EndReason.DECK_OUT -> "result.deckOut"
            // Сетевые исходы: партия кончилась не по картам на столе, и без
            // объяснения результат выглядел бы взявшимся ниоткуда.
            EndReason.TIMEOUT -> if (won) "online.result.timeout.win" else "online.result.timeout.lose"
            EndReason.SURRENDER -> if (won) "online.result.surrender.win" else "online.result.surrender.lose"
        }

    private fun resultButton(
        text: String,
        x: Float,
        y: Float,
        width: Float,
        height: Float,
        action: () -> Unit,
    ): TextButton {
        val button = TextButton(text, theme.button)
        button.setBounds(x, y, width, height)
        // Высота подписи задаётся явно: по умолчанию Label просит
        // `capHeight - descent * 2`, у заголовочного шрифта это 71 при кнопке около 60 —
        // бокс не влезает и распирает таблицу. Плюс подъём прописных, которые Label
        // центрует ниже середины своего бокса (см. Theme.capSink).
        val label = button.label
        button.clearChildren()
        label.setAlignment(com.badlogic.gdx.utils.Align.center)
        button.add(label)
            .height(height * 0.5f)
            .expand()
            .center()
            .padBottom(theme.capSink(label) * 2f)
        button.addListener(object : ClickListener() {
            override fun clicked(event: InputEvent?, x: Float, y: Float) {
                game.sound.play(SoundManager.Sfx.UI_CLICK)
                action()
            }
        })
        return button
    }

    // ------------------------------------------------------------- координаты

    /**
     * Куда прилетает сброшенная карта.
     *
     * Панель сброса — это целый прямоугольник, и полёт в неё растягивал карту до
     * её габаритов: в портрете карта на мгновение раздувалась во всю ширину экрана.
     * Летим в карточное пятно внутри панели.
     */
    private fun discardTarget(side: Side): Rectangle {
        if (club) return table.discard(side)
        val panel = discardRect(side)
        val height = minOf(layout.cardHeight * 0.55f, panel.height * 0.7f)
        val width = height * (2f / 3f)
        return Rectangle(
            panel.x + panel.width / 2f - width / 2f,
            panel.y + (panel.height - height) / 2f,
            width, height,
        )
    }

    /** Колода одна на обе стороны, поэтому сторона на её положение не влияет. */
    private fun deckRect(side: Side): Rectangle = if (club) table.deck(side) else layout.deck

    private fun discardRect(side: Side): Rectangle =
        if (side == Side.AI) layout.aiDiscard else layout.youDiscard

    private fun handRect(side: Side): Rectangle =
        if (side == Side.YOU) layout.hand else layout.aiSpace

    /** Куда прилетает или откуда вылетает карта руки. */
    private fun handTarget(side: Side): Rectangle {
        if (club) {
            return if (side == Side.AI) table.opponentHand() else table.handSlots(1).first().rect
        }
        if (side == Side.AI) {
            return Rectangle(
                layout.aiSpace.x + layout.aiSpace.width / 2f - layout.cardWidth / 2f,
                layout.aiSpace.y + layout.aiSpace.height,
                layout.cardWidth,
                layout.cardHeight,
            )
        }
        val hand = layout.hand
        return Rectangle(
            hand.x + hand.width / 2f - layout.cardWidth / 2f,
            hand.y + (hand.height - layout.cardHeight) / 2f,
            layout.cardWidth,
            layout.cardHeight,
        )
    }

    private fun spaceTarget(side: Side): Rectangle {
        if (club) return table.spaceSlot(side, Letter.R)
        val zone = if (side == Side.AI) layout.aiSpace else layout.youSpace
        return Rectangle(
            zone.x + zone.width / 2f - layout.cardWidth / 2f,
            zone.y + (zone.height - layout.cardHeight) / 2f,
            layout.cardWidth,
            layout.cardHeight,
        )
    }

    /**
     * Гнездо буквы в зоне SPACE — туда карта и приземлится после пересборки доски.
     * Полёт в центр зоны выглядел как «карта уехала не туда, а потом прыгнула».
     */
    private fun spaceSlotFor(side: Side, letter: Letter): Rectangle {
        if (club) return table.spaceSlot(side, letter)
        val zone = if (side == Side.AI) layout.aiSpace else layout.youSpace
        val index = Letter.ALL.indexOf(letter)
        return layout.spaceSlots(zone).getOrNull(index) ?: spaceTarget(side)
    }

    /**
     * Куда приземляется приходящая в руку карта: последнее гнездо текущей раскладки.
     *
     * Точнее не получится — движок к моменту анимации уже применил всю пачку
     * событий, и промежуточных размеров руки не осталось.
     */
    private fun handArrivalSlot(side: Side): Rectangle {
        if (side == Side.AI) return handTarget(side)
        val hand = state.you.hand
        if (hand.isEmpty()) return handTarget(side)
        return handPlaces(hand.size).last().first
    }

    /**
     * Места карт руки и их поворот. На столе клуба рука лежит веером у нижнего
     * края, в старой раскладке — ровным рядом в панели.
     */
    private fun handPlaces(count: Int): List<Pair<Rectangle, Float>> =
        if (club) table.handSlots(count).map { it.rect to it.rotation } else layout.handSlots(count).map { it to 0f }

    /** Поворот карты, приходящей в руку: последняя карта веера. */
    private fun handArrivalTurn(side: Side): Float {
        if (!club || side == Side.AI) return 0f
        val size = state.you.hand.size
        return if (size == 0) 0f else handPlaces(size).last().second
    }

    /** Место флага: полоса слева от гнезда F в SPACE стороны, наложившей запрет. */
    private fun forbidBannerRect(victim: Side): Rectangle {
        val caster = victim.other
        return layout.forbidBannerSlot(if (caster == Side.AI) layout.aiSpace else layout.youSpace)
    }

    /**
     * Карта руки игрока по её месту в руке; null — если карты там уже нет.
     *
     * Рука ИИ не разложена по карте на карту, поэтому для неё показывать нечего.
     */
    private fun handSourceRect(side: Side, index: Int): Rectangle =
        handCard(side, index)?.let { Rectangle(it.x, it.y, it.width, it.height) } ?: handTarget(side)

    private fun handCard(side: Side, index: Int): CardActor? =
        if (side == Side.AI) null else handActors.getOrNull(index)?.takeIf { it.isVisible }


    // ------------------------------------------------------------- слои фона

    /** Панели зон и подписи. Отдельный актёр, чтобы не пересобирать их при ресайзе. */
    private inner class BoardBackground : Actor() {
        private val print = Color(0.59f, 0.77f, 0.91f, 0.4f)

        override fun draw(batch: Batch, parentAlpha: Float) {
            if (club) {
                drawClubTable(batch)
                return
            }
            drawTable(batch)
            drawZone(batch, layout.aiSpace, state.turn == Side.AI)
            drawZone(batch, layout.youSpace, state.turn == Side.YOU)

            drawPortrait(batch, layout.aiPortrait, Side.AI)
            drawPortrait(batch, layout.youPortrait, Side.YOU)

            batch.setColor(Color.WHITE)
            theme.panel.draw(batch, layout.hand.x, layout.hand.y, layout.hand.width, layout.hand.height)
            theme.panelStone.draw(
                batch, layout.aiDiscard.x, layout.aiDiscard.y, layout.aiDiscard.width, layout.aiDiscard.height,
            )
            theme.panelStone.draw(
                batch, layout.youDiscard.x, layout.youDiscard.y, layout.youDiscard.width, layout.youDiscard.height,
            )
            // Резной разделитель обозначает границу сторон там, где зоны идут
            // одна над другой. В ландшафте они и так разнесены, там его нет.
            if (layout.divider.width > 0f) {
                assets.uiRegion("divider_ornament")?.let { ornament ->
                    val rect = layout.divider
                    // Рисуем в натуральных пропорциях по центру: растянутый во всю
                    // ширину орнамент вырождается в бледную черту.
                    val height = rect.height
                    val width = minOf(rect.width, height * ornament.regionWidth / ornament.regionHeight)
                    batch.draw(
                        ornament, rect.x + (rect.width - width) / 2f, rect.y, width, height,
                    )
                }
            }
            batch.setColor(Color.WHITE)
        }

        /**
         * Картина клуба и печатная разметка коврика. Разметку рисует движок, а не
         * картина (E8 р.7): слоты считаются по той же плоскости, что и карты, поэтому
         * карта ложится ровно в свой контур.
         */
        private fun drawClubTable(batch: Batch) {
            assets.background(painter.space.plate.texture)?.let {
                batch.setColor(Color.WHITE)
                batch.drawCover(it, layout.worldWidth, layout.worldHeight)
            }
            val art = assets.table
            for (side in Side.entries) {
                for (slot in table.spaceSlots(side)) {
                    painter.draw(
                        batch, art.slotOutline, slot.x + slot.width / 2f, slot.y + slot.height / 2f,
                        slot.width * 1.04f, slot.height * 1.03f, color = print, columns = 2, rows = 3,
                    )
                }
                // Печатное кольцо — только у гнезда маркера хода: пустые гнёзда
                // запрета и ловушек превращали край коврика в ряд лишних кругов.
                // У сброса контура нет вовсе — он читался как шестой слот ряда.
                val (sx, sy) = table.socket(side, TableLayout.Socket.MARKER)
                painter.draw(
                    batch, art.socketRing, sx, sy, table.socketDiameter, table.socketDiameter,
                    color = print, columns = 2, rows = 2,
                )
            }
            batch.setColor(Color.WHITE)
        }

        /** Полноэкранный фон стола под всей раскладкой. */
        private fun drawTable(batch: Batch) {
            val texture = assets.background(
                if (layout.portrait) "bg_table_portrait" else "bg_table_landscape",
            ) ?: return
            batch.setColor(Color.WHITE)
            batch.drawCover(texture, layout.worldWidth, layout.worldHeight)
        }

        private fun drawZone(batch: Batch, rect: Rectangle, active: Boolean) {
            // Панель полупрозрачна: под ней нарисован стол, и он должен читаться.
            val opacity = if (assets.background("bg_table_landscape") != null) 0.62f else 0.92f
            drawPanel(batch, rect, Palette.rgba(Color.WHITE, opacity))
            // Пустые гнёзда под каждую букву: сразу видно, чего не хватает до набора.
            assets.uiRegion("slot_card")?.let { slot ->
                batch.setColor(1f, 1f, 1f, 0.5f)
                for (position in layout.spaceSlots(rect)) {
                    batch.draw(slot, position.x, position.y, position.width, position.height)
                }
                batch.setColor(Color.WHITE)
            }
            if (active) {
                batch.setColor(Palette.rgba(Palette.GOLD, 0.22f))
                batch.draw(assets.glow, rect.x, rect.y, rect.width, rect.height)
            }
        }

        /** Панель рисуется 9-patch'ем: резные углы держат размер, тянется только середина. */
        /**
         * Портрет стороны в круглой раме. Рама активной стороны подсвечивается —
         * это второй, более заметный указатель на то, чей сейчас ход.
         */
        private fun drawPortrait(batch: Batch, rect: Rectangle, side: Side) {
            val portrait = assets.uiRegion(if (side == Side.YOU) "portrait_player" else "portrait_ai")
            val frame = assets.uiRegion("frame_portrait")
            if (portrait == null && frame == null) return

            val active = state.turn == side && !state.isOver
            if (active) {
                // Пульсация привязана к часам сцены, а не к состоянию — считать нечего.
                val pulse = 0.45f + 0.25f * MathUtils.sin(elapsedSeconds * 3f)
                batch.setColor(Palette.rgba(Palette.GOLD, pulse))
                val halo = rect.width * 0.55f
                batch.draw(
                    assets.glow,
                    rect.x - halo / 2f, rect.y - halo / 2f,
                    rect.width + halo, rect.height + halo,
                )
            }

            // Портрет вписан внутрь кольца, поэтому уменьшаем его на толщину рамы.
            portrait?.let {
                val inset = rect.width * 0.14f
                batch.setColor(if (active) Color.WHITE else Palette.rgba(Color.WHITE, 0.72f))
                batch.draw(
                    it,
                    rect.x + inset, rect.y + inset,
                    rect.width - inset * 2f, rect.height - inset * 2f,
                )
            }
            frame?.let {
                batch.setColor(Color.WHITE)
                batch.draw(it, rect.x, rect.y, rect.width, rect.height)
            }
            batch.setColor(Color.WHITE)
        }

        private fun drawPanel(batch: Batch, rect: Rectangle, color: Color) {
            batch.setColor(color)
            theme.panelStone.draw(batch, rect.x, rect.y, rect.width, rect.height)
        }
    }

    /** HUD, счётчики, сбросы и журнал боя — весь текст экрана. */
    private inner class HudOverlay : Actor() {
        private val glyphs = GlyphLayout()

        /**
         * Границы счётчиков в координатах сцены, заполняются при отрисовке.
         *
         * Позиции считаются по ширине чисел, а она меняется на ходу, поэтому
         * готовых прямоугольников заранее нет — запоминаем те, что нарисовали.
         */
        private val counterBounds = linkedMapOf<String, Rectangle>()

        init {
            addListener(object : ClickListener() {
                override fun clicked(event: InputEvent?, x: Float, y: Float) {
                    val stageX = this@HudOverlay.x + x
                    val stageY = this@HudOverlay.y + y
                    val hit = counterBounds.entries.firstOrNull { it.value.contains(stageX, stageY) }
                        ?: return
                    game.sound.play(SoundManager.Sfx.UI_CLICK)
                    showHudHint("hud.hint.${hit.key}", hit.value)
                }
            })
        }

        override fun draw(batch: Batch, parentAlpha: Float) {
            // На столе клуба счётчиков и надписей нет (E8 р.7): ход показывает маркер,
            // сброс — стопка, остальное — сами предметы.
            if (club) return
            val body = assets.bodyFont
            val title = assets.titleFont
            val hud = layout.hud

            val turnText = when {
                state.isOver -> Strings["hud.gameOver"]
                state.turn == Side.YOU -> Strings["hud.yourTurn"]
                else -> Strings["hud.opponentTurn"]
            }
            title.color = if (state.turn == Side.YOU) Palette.GOLD_LIGHT else Palette.TEXT_MUTED
            title.draw(batch, turnText, hud.x + 16f, hud.y + hud.height * 0.78f)
            title.color = Color.WHITE

            body.color = Palette.TEXT
            val iconSize = hud.height * 0.52f
            val capTop = hud.y + hud.height * 0.74f
            // В libGDX y при отрисовке — верх прописных, а не базовая линия. Середина
            // цифр лежит на capHeight/2 ниже, по ней и центруется иконка.
            val iconY = capTop - body.capHeight / 2f - iconSize / 2f

            val timer = formatTime(elapsedSeconds)
            glyphs.setText(body, timer)
            var x = hud.x + hud.width - glyphs.width - hud.height * 1.35f
            body.draw(batch, timer, x, capTop)
            assets.icon("hourglass")?.let {
                batch.setColor(Color.WHITE)
                batch.draw(it, x - iconSize * 1.15f, iconY, iconSize, iconSize)
            }

            // Счётчики руки, колоды и оппонента с иконками перед числами.
            val counters = listOf(
                "hand" to "${state.you.hand.size}/${Rules.HAND_LIMIT}",
                "deck" to "${state.you.deck.size}",
                "duel" to "${state.ai.hand.size} / ${state.ai.deck.size}",
            )
            val gap = iconSize * 0.45f
            var totalWidth = 0f
            for ((icon, value) in counters) {
                glyphs.setText(body, value)
                totalWidth += glyphs.width + gap * 2f + if (assets.icon(icon) != null) iconSize else 0f
            }
            x = hud.x + (hud.width - totalWidth) / 2f
            counterBounds.clear()
            for ((icon, value) in counters) {
                val start = x
                assets.icon(icon)?.let {
                    batch.setColor(Color.WHITE)
                    batch.draw(it, x, iconY, iconSize, iconSize)
                    x += iconSize + gap * 0.4f
                }
                body.draw(batch, value, x, capTop)
                glyphs.setText(body, value)
                x += glyphs.width + gap * 1.6f
                // Зона нажатия — иконка вместе со своим числом, на всю высоту строки.
                counterBounds[icon] = Rectangle(start, hud.y, x - start, hud.height)
            }

            drawDiscard(batch, layout.aiDiscard, Side.AI)
            drawDiscard(batch, layout.youDiscard, Side.YOU)
            body.color = Color.WHITE
        }

        /**
         * Сброс стороны. Панель стоит вплотную к своему ряду, поэтому подпись
         * короткая: чей это сброс, видно по положению, а не по тексту.
         *
         * Форма панели зависит от ориентации — в landscape она узкая и высокая,
         * в portrait широкая и низкая, — поэтому миниатюры раскладываются в сетку,
         * число колонок в которой считается от пропорций самой панели.
         */
        private fun drawDiscard(batch: Batch, rect: Rectangle, side: Side) {
            val body = assets.bodyFont
            val discard = visualDiscard(side)
            val padX = rect.width * 0.07f
            val padY = rect.height * 0.09f

            val captionHeight = rect.height * 0.16f
            val captionScale = (captionHeight * 0.62f / body.capHeight).coerceAtMost(0.8f)
            body.data.setScale(captionScale)
            body.color = Palette.TEXT_MUTED
            glyphs.setText(body, Strings["hud.discard"])
            body.draw(
                batch, glyphs,
                rect.x + (rect.width - glyphs.width) / 2f,
                rect.y + rect.height - padY,
            )
            body.data.setScale(1f)

            val contentTop = rect.y + rect.height - captionHeight - padY
            val contentHeight = (contentTop - rect.y - padY).coerceAtLeast(16f)

            val entries = Letter.ALL.map { it to discard.count { card -> card == it } }.filter { it.second > 0 }
            if (entries.isEmpty()) {
                body.color = Palette.TEXT
                return
            }

            // В узкой высокой панели миниатюры идут в два ряда, в широкой низкой — в один.
            // Урны здесь больше нет: она занимала половину панели и ничего не сообщала,
            // а место нужно самим сброшенным картам.
            val available = rect.width - padX * 2f
            val rows = if (rect.height > rect.width) 2 else 1
            val columns = ((entries.size + rows - 1) / rows).coerceAtLeast(1)
            val gap = 0.12f
            val byWidth = available / (columns + (columns - 1) * gap)
            val byHeight = contentHeight / (rows + (rows - 1) * gap) * (2f / 3f)
            val width = minOf(byWidth, byHeight).coerceAtLeast(8f)
            val height = width * (3f / 2f)

            // Сетка миниатюр центруется в панели, как и подпись над ней.
            val usedRows = ((entries.size + columns - 1) / columns).coerceAtLeast(1)
            val gridWidth = columns * width + (columns - 1) * width * gap
            val gridHeight = usedRows * height + (usedRows - 1) * height * gap
            val gridX = rect.x + (rect.width - gridWidth) / 2f
            val gridTop = contentTop - (contentHeight - gridHeight) / 2f

            for ((index, entry) in entries.withIndex()) {
                val (letter, count) = entry
                val column = index % columns
                val row = index / columns
                val x = gridX + column * width * (1f + gap)
                val y = gridTop - height - row * height * (1f + gap)
                batch.setColor(Color.WHITE)
                batch.draw(assets.cardFace(letter), x, y, width, height)
                if (count > 1) {
                    val scale = height * 0.30f / body.capHeight
                    body.data.setScale(scale)
                    body.color = Palette.GOLD_LIGHT
                    glyphs.setText(body, "×$count")
                    body.draw(batch, glyphs, x + width - glyphs.width, y + glyphs.height + 2f)
                    body.data.setScale(1f)
                }
            }
            body.color = Palette.TEXT
        }


        private fun formatTime(seconds: Float): String {
            val total = seconds.toInt()
            return "%02d:%02d".format(total / 60, total % 60)
        }
    }

    /**
     * Отложенное изменение руки игрока.
     *
     * Хранится позиция, а не только буква: одинаковых букв в руке бывает несколько,
     * и по букве нельзя понять, какая из них ушла — а от этого зависит и порядок
     * оставшихся карт, и то, какая карта вылетит в анимации.
     */
    private sealed interface HandOp {
        val letter: Letter

        /** Карта пришла в руку. Движок всегда кладёт её в конец. */
        data class Added(override val letter: Letter) : HandOp

        /** Карта ушла из руки с места [index] — индекс в руке до этого события. */
        data class Removed(val index: Int, override val letter: Letter) : HandOp
    }

    private companion object {
        const val WORLD_WIDTH = 1280f
        const val WORLD_HEIGHT = 720f
        const val AI_THINK_TIME = 0.65f

        /** Сколько баннер хода держит очередь событий после переезда маркера (добор идёт под ним). */
        const val TURN_BANNER_LEAD = 0.5f

        /** Раздумье над выбором: шаг «взгляда» по целям и цвет кольца (тёплый, не красный: ещё не удар). */
        const val INTENT_STEP = 0.32f
        val INTENT = Color(1f, 0.9f, 0.72f, 0.55f)

        /** Паузы между событиями, в секундах до умножения на настройку скорости. */
        const val BEAT_SHORT = 0.12f
        const val BEAT_PLAY = 0.22f
        const val BEAT_ABILITY = 0.5f

        /** Длительность стартовой раздачи: все карты летят одновременно. */
        const val DEAL_TIME = 0.6f
        const val HOVER_LIFT = 14f

        /** Стол клуба: подъём карты при ховере и жетона-кнопки, высоты дуг (единицы мира). */
        const val HOVER_CARD = 26f
        const val HOVER_TOKEN = 10f
        const val FLY_ARC = 70f
        const val DEAL_ARC = 50f
        const val MARKER_ARC = 40f
        const val TOKEN_DROP = 90f

        /** Насколько опускается рука (единицы доски), пока на столе лежат жетоны выбора. */
        const val CHOICE_HAND_DROP = 120f

        /** Во сколько раз медленнее идут анимации на столе клуба. */
        const val CLUB_TEMPO = 1.7f

        /** Цвета языка удара (словарь 04 §1): красный прицел, холод, ореолы сторон, знак кражи. */
        val AIM_RED = Color(0.93f, 0.2f, 0.16f, 1f)
        val ICE_FLASH = Color(0.7f, 0.88f, 1f, 1f)
        val COLD_HALO = Color(0.55f, 0.8f, 1f, 0.85f)
        val WARM_HALO = Color(1f, 0.62f, 0.45f, 0.85f)
        val STEAL_MARK = Color(1f, 0.85f, 0.5f, 1f)

        /** Чернила знака «запрещено»: красный словаря 04 §1 — запрет. */
        /** Горение карты (§7): тёплый накал, потом уголь. */
        /** Тёплый засвет начала хода игрока. */
        val TURN_GLOW = Color(1f, 0.93f, 0.75f, 0.55f)

        /** Подъём карты в слоте показа над столом: тень отходит. */
        const val SHOW_LIFT = 36f
        const val FIZZLE_LIFT = 90f
        const val AI_DROP = 130f
        const val HAND_DIM = 0.66f
        const val HAND_RAISE = 15f
        val FIZZLE_SMOKE = Color(0.86f, 0.84f, 0.8f, 0.95f)
        val BURN_HOT = Color(1f, 0.72f, 0.42f, 1f)
        val BURN_CHAR = Color(0.3f, 0.22f, 0.18f, 1f)

        /** Амплитуда направленного толчка L2, единицы мира (04 §5: 3–4 px при 720p, у нас мир крупнее). */
        const val SHOVE_L2 = 6f

        /** Финал L4: пауза-предвкушение, шаг волны букв, высота прыжка, толчок, хвост до блокнота. */
        const val FINALE_PAUSE = 0.7f

        /** Перестройка руки (R0-03) и переворот розданных карт (R0-04), секунды до темпа. */
        const val HAND_RELAYOUT = 0.16f
        const val FLIP_HALF = 0.06f
        const val FLIP_STEP = 0.06f
        const val FINALE_STEP = 0.16f
        const val FINALE_HOP = 60f
        const val FINALE_SHOVE = 11f
        const val FINALE_TAIL = 0.5f

        val FIXED_STEP = System.getProperty("first.fixedstep") != null

        /** Сколько секунд виден финальный стол перед блокнотом итога. */
        const val RESULT_DELAY = 0.9f

        /** Насколько приподнимается карта, которую можно выбрать (единицы мира). */
        const val OFFER_LIFT = 20f

        /** Свеча-таймер: сдвиг от гнезда маркера (единицы доски) и высота (единицы мира). */
        const val CANDLE_OFFSET = 62f
        const val CANDLE_HEIGHT = 105f

        /** Кубик в долях ширины карты: вдвое крупнее «реального» масштаба E5 р.4 — решение судьи E9 р.1, точки читаются сразу. */
        const val DIE_OF_CARD = 0.7f

        /** Масштаб шрифта в подсказке счётчика относительно обычного текста. */
        const val HUD_HINT_FONT = 0.72f

        /** Сколько держится подсказка по счётчику, прежде чем растаять. */
        const val HUD_HINT_TIME = 4f

        /** Подписи на кнопках паузы длинные, поэтому мельче обычных. */
        const val PAUSE_BUTTON_SCALE = 0.72f

        /** Подпись на кнопке правил мельче обычной: кнопка узкая и служебная. */
        const val RULES_BUTTON_SCALE = 0.62f

    }
}
