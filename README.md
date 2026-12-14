# Chess Mentor

**A mobile-first chess analysis and practice app powered by Stockfish.**  
**Мобильное приложение для анализа шахматных партий и тренировок на базе Stockfish.**

[English](#english) · [Русский](#русский) · [Open the app / Открыть приложение](https://lypamo.github.io/chessmentor.github.io/)

---

## English

Chess Mentor is a browser-based chess companion for reviewing PGN games, understanding mistakes, and practising against Stockfish. It is designed primarily for phones and can be installed as a Progressive Web App (PWA).

### Features

#### 1. Import and review PGN games
- Import a game by pasting its PGN.
- Player names, move list, result, and other available PGN headers are read from the game.
- After a successful import, the app opens the game review screen automatically.
- The app is not tied to a specific Chess.com or Lichess username. Enter your nickname to help identify your side, or select White/Black directly above the board.
- Step through the game, inspect positions, and jump to a move from the move list or analysis list.

#### 2. Stockfish move analysis
- Analyses the game move by move with Stockfish 19.
- Shows the engine's preferred continuation and an alternative candidate line.
- Displays evaluation changes and a short explanation of what happened and why a different move may have been stronger.
- Explanations can point out direct captures, checks, mating ideas, and tactical replies when these are present in the engine lines. In quieter positions, they may describe positional factors and suggest what to compare.
- Analysis runs in the browser. The default game-analysis depth is 8; actual speed depends on the device.

#### 3. Move grades and board annotations
Moves are assigned one of the following app-defined labels:

| Grade | Symbol |
|---|---:|
| Brilliant | !! |
| Great | ! |
| Best | ★ |
| Excellent | 👍 |
| Good | ✓ |
| Book | 📖 |
| Inaccuracy | ?! |
| Mistake | ? |
| Missed win | × |
| Blunder | ?? |

- A small grade marker appears beside the piece that made the reviewed move.
- The played move and the engine's suggested move are shown with arrows.
- Arrow colours distinguish the move grade; the best continuation is highlighted separately.
- Select a graded move to open its explanation and inspect the position.

#### 4. Training mode
- Start a practice position from one of your analysed inaccuracies, mistakes, or blunders.
- Try to find the engine's best move yourself.
- The training mode is intended as a learning aid, not as a replacement for a full chess lesson.

#### 5. Play against Stockfish
The **Free Board** tab includes a playable game against Stockfish:
- Choose to play White or Black, or use the board without a bot.
- Choose one of four search-depth presets: Beginner (4), Casual (7), Strong (10), or Maximum (14).
- Stockfish makes its own moves. Before playing, the app briefly shows the move it has selected with an arrow.
- Start a new game, undo moves, flip the board, or load a position from FEN.

The depth presets are engine search settings, not fixed Elo ratings. The actual playing strength and response time depend on the device and position.

#### 6. Saved games and PWA
- Imported games are saved in the browser's local storage and can be reopened from **My Games**.
- The app includes a web app manifest and service worker for installation as a PWA.
- Stockfish JavaScript and WebAssembly files are hosted with the app and included in the service-worker asset cache.

### Run locally or deploy

1. Serve the repository over **HTTPS** (GitHub Pages, Netlify, Cloudflare Pages, or a local development server).
2. Open the site in a modern browser.
3. Paste a PGN in the **Import** tab to review a game.
4. Open **Free Board** to play against Stockfish.

For Android, open the hosted site in Chrome and choose **Install app** or **Add to Home screen** from the browser menu.

### Technical notes

- **Chess rules and PGN parsing:** [chess.js 1.4.0](https://github.com/jhlywa/chess.js), imported from jsDelivr.
- **Chess engine:** Stockfish 19 Lite, single-threaded browser build.
- **Engine files:** `stockfish-19-lite-single.js` and `stockfish-19-lite-single.wasm`, served from the same origin as the app.
- **Engine execution:** Web Worker + WebAssembly.
- **PWA:** `manifest.webmanifest` and `sw.js`.
- **Game storage:** browser local storage; games are not synced to an online account.

### Important limitations

- Move labels are Chess Mentor's own approximations based on engine evaluation loss and a few heuristics. They are **not** Chess.com's proprietary classifications and will not always match Chess.com.
- The opening-book label is based on a limited set of recognised opening lines, not a complete opening database.
- Accuracy is an estimate based on evaluation changes, not Chess.com's proprietary accuracy formula.
- Explanations are generated from the engine's candidate moves and available tactical clues. They are designed to be more practical than a raw centipawn-loss number, but they may miss deeper strategic ideas or fail to identify a specific motif.
- Bot presets use Stockfish search depth, not guaranteed playing ratings. Higher depth can be slower, especially on phones.
- The app shell and Stockfish assets are hosted locally with the project, but chess.js is imported from jsDelivr. An internet connection is therefore needed to load that dependency unless it is already available in the browser cache.
- This is a PWA, **not a signed Android APK**. A native APK would require a separate Android packaging and signing process.

---

## Русский

Chess Mentor — шахматный помощник в браузере для разбора PGN-партий, поиска ошибок и тренировок против Stockfish. Интерфейс рассчитан в первую очередь на телефоны. Приложение можно установить как PWA.

### Возможности

#### 1. Импорт и просмотр партий
- Импорт партии вставкой PGN.
- Имена игроков, список ходов, результат и доступные заголовки считываются из PGN.
- После успешного импорта приложение автоматически открывает вкладку разбора.
- Приложение не привязано к одному нику Chess.com или Lichess. Укажи свой ник, чтобы приложение попробовало определить твою сторону, либо выбери белых/чёрных нажатием на плашку над доской.
- Можно перематывать партию, просматривать позиции и переходить к ходу из списка ходов или списка анализа.

#### 2. Анализ ходов Stockfish
- Поочерёдный анализ партии с помощью Stockfish 19.
- Показывается предпочтительное продолжение движка и альтернативный вариант.
- Отображаются изменения оценки и краткое объяснение того, что произошло и почему другой ход мог быть сильнее.
- Если в вариантах движка есть конкретная тактика, объяснение может указать на взятие, шах, матовую идею или тактический ответ. В спокойных позициях приложение описывает возможные позиционные причины и подсказывает, что сравнить.
- Анализ выполняется в браузере. Стандартная глубина анализа партии — 8; скорость зависит от устройства.

#### 3. Оценки ходов и обозначения на доске
Приложение использует следующие категории:

| Оценка | Обозначение |
|---|---:|
| Блестящий ход | !! |
| Замечательный ход | ! |
| Лучший ход | ★ |
| Отлично | 👍 |
| Хорошо | ✓ |
| Теоретический ход | 📖 |
| Неточность | ?! |
| Ошибка | ? |
| Упущенная победа | × |
| Зевок | ?? |

- Маленький значок оценки появляется рядом с фигурой, которой был сделан рассматриваемый ход.
- Стрелками показываются сыгранный ход и рекомендуемое продолжение движка.
- Цвет стрелки зависит от оценки хода; лучший вариант движка выделяется отдельно.
- Нажми на ход с оценкой, чтобы открыть объяснение и перейти к соответствующей позиции.

#### 4. Режим тренировки
- Можно начать тренировку с одной из своих неточностей, ошибок или зевков после анализа партии.
- Задача — самостоятельно найти лучший ход движка.
- Это вспомогательный режим для практики, а не замена полноценному шахматному обучению.

#### 5. Игра против Stockfish
Во вкладке **«Свободная доска»** можно сыграть полноценную партию против Stockfish:
- Выбрать игру за белых или чёрных либо отключить бота и ходить за обе стороны самостоятельно.
- Выбрать один из четырёх уровней глубины: начальный (4), любитель (7), сильный (10), максимальный (14).
- Stockfish самостоятельно делает ответные ходы. Перед ходом приложение ненадолго показывает выбранное направление стрелкой.
- Можно начать новую партию, отменять ходы, переворачивать доску и загружать позицию через FEN.

Уровни обозначают глубину поиска движка, а не фиксированный рейтинг Elo. Реальная сила игры и время ответа зависят от устройства и позиции.

#### 6. Сохранение партий и PWA
- Импортированные партии сохраняются в локальном хранилище браузера и доступны во вкладке **«Мои партии»**.
- В проекте есть манифест и Service Worker для установки приложения как PWA.
- Файлы Stockfish JavaScript и WebAssembly размещены вместе с приложением и добавлены в кеш Service Worker.

### Запуск и установка

1. Размести репозиторий на **HTTPS-хостинге** (GitHub Pages, Netlify, Cloudflare Pages или локальный сервер для разработки).
2. Открой сайт в современном браузере.
3. Чтобы разобрать партию, вставь PGN во вкладке **«Импорт»**.
4. Чтобы сыграть с движком, открой **«Свободная доска»**.

На Android открой сайт в Chrome и выбери в меню браузера **«Установить приложение»** или **«Добавить на главный экран»**.

### Техническая информация

- **Шахматные правила и разбор PGN:** [chess.js 1.4.0](https://github.com/jhlywa/chess.js), подключается через jsDelivr.
- **Шахматный движок:** Stockfish 19 Lite, однопоточная браузерная сборка.
- **Файлы движка:** `stockfish-19-lite-single.js` и `stockfish-19-lite-single.wasm`, загружаются с того же домена, что и приложение.
- **Запуск движка:** Web Worker + WebAssembly.
- **PWA:** `manifest.webmanifest` и `sw.js`.
- **Хранение партий:** локальное хранилище браузера; синхронизации с онлайн-аккаунтом нет.

### Важные ограничения

- Оценки ходов — собственная приблизительная классификация Chess Mentor на основе потери оценки движка и нескольких эвристик. Это **не** фирменная классификация Chess.com, поэтому оценки могут отличаться.
- Теоретические ходы определяются по ограниченному набору известных дебютных последовательностей, а не по полной дебютной базе.
- Точность партии рассчитывается приблизительно по изменениям оценки и не использует закрытую формулу Chess.com.
- Объяснения строятся на вариантах движка и доступных тактических признаках. Они понятнее, чем просто число потерянных centipawns, но могут не учитывать глубокие стратегические идеи или не распознать конкретный тактический мотив.
- Уровни бота задают глубину поиска Stockfish, а не гарантированный шахматный рейтинг. Большая глубина может заметно замедлять анализ на телефонах.
- Основные файлы приложения и Stockfish размещены вместе с проектом, но chess.js загружается с jsDelivr. Поэтому для загрузки этой зависимости нужен интернет, если библиотека ещё не закеширована браузером.
- Это PWA, **а не подписанный APK для Android**. Для нативного APK потребуется отдельная сборка и подпись приложения.

---

## Project structure

```text
.
├── index.html
├── manifest.webmanifest
├── sw.js
├── icon.svg
├── stockfish-worker.js
├── stockfish-19-lite-single.js
├── stockfish-19-lite-single.wasm
└── README.md
```

## Repository

[GitHub: Lypamo/chessmentor.github.io](https://github.com/Lypamo/chessmentor.github.io)  
[Live app](https://lypamo.github.io/chessmentor.github.io/)
