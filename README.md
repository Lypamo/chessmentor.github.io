<div align="center">

# ♟ Chess Mentor

**A chess analysis and training web app powered by Stockfish.**  
**Веб-приложение для анализа и тренировки шахмат с движком Stockfish.**

[**Open app / Открыть приложение**](https://lypamo.github.io/chessmentor.github.io/) · [GitHub](https://github.com/Lypamo/chessmentor.github.io)

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-f1e05a?logo=javascript&logoColor=222)
![Stockfish](https://img.shields.io/badge/Engine-Stockfish-779556)
![Firebase](https://img.shields.io/badge/Online-Firebase-ffca28?logo=firebase&logoColor=222)
![PWA](https://img.shields.io/badge/PWA-supported-5a0fc8)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-222?logo=github)

[English](#english) · [Русский](#русский)

</div>

---

## Русский

Chess Mentor — браузерное шахматное приложение для разбора партий, поиска ошибок, тренировки и игры против Stockfish. Работает на компьютерах и мобильных устройствах, не требует установки отдельной программы.

### Возможности

- **Разбор PGN.** Импортируй партию, просматривай ходы и позиции, перемещайся по партии в удобном темпе.
- **Анализ Stockfish.** Получай оценку позиции, лучшие продолжения и классификацию ходов — от хороших до ошибок и зевков.
- **Точность игры.** Сравнивай приблизительную точность белых и чёрных и смотри, где оценка позиции изменилась сильнее всего.
- **Тренировка ошибок.** Возвращайся к неточностям и ошибкам из своих партий и попробуй самостоятельно найти лучший ход.
- **Игра против движка.** Выбирай сторону и уровень сложности, играй полноценные партии или используй свободную доску.
- **Анализ позиции.** Загружай FEN и проверяй отдельные позиции с помощью Stockfish.
- **Онлайн-игра.** Создавай комнату и приглашай соперника по ссылке. Ходы синхронизируются через Firebase Realtime Database.
- **Анонимный профиль.** Для онлайн-режима используется Firebase Anonymous Authentication — без электронной почты и пароля. Можно задать никнейм.
- **История партий.** Импортированные партии и игры против Stockfish сохраняются локально в браузере. Завершённые онлайн-партии сохраняются в анонимном профиле.
- **Автоочистка.** Сообщения общего чата старше 24 часов удаляются при открытии приложения, а просроченные онлайн-комнаты — при открытии онлайн-раздела; сохранённая история партий в профиле не затрагивается.
- **PWA.** Приложение можно установить на поддерживаемое устройство через браузер.

### Онлайн-режим и приватность

Онлайн-игра использует Firebase Realtime Database и анонимную авторизацию. Отдельный игровой сервер, PeerJS и прямое P2P-соединение не используются.

- Для игры обоим участникам нужен доступ к интернету и Firebase.
- Никнейм не требует указания настоящего имени или контактных данных.
- Профиль и онлайн-история привязаны к анонимному Firebase ID.
- Анонимный профиль сохраняется в текущем браузере. Очистка данных сайта или смена устройства может привести к потере доступа к нему.
- Импортированные PGN и партии против Stockfish хранятся локально на устройстве; онлайн-партии — в Firebase.

### Технологии

| Часть | Технологии |
|---|---|
| Интерфейс | HTML, CSS, JavaScript |
| Шахматная логика и PGN | [chess.js](https://github.com/jhlywa/chess.js) |
| Шахматный движок | [Stockfish.js 19 Lite](https://github.com/nmrugg/stockfish.js/tree/v19.0.1) |
| Выполнение движка | Web Worker, WebAssembly |
| Онлайн-игра и профили | Firebase Authentication, Realtime Database |
| Локальное хранение | Local Storage |
| Установка | Web App Manifest, Service Worker |
| Хостинг | GitHub Pages |

### Запуск

**В браузере:** [lypamo.github.io/chessmentor.github.io](https://lypamo.github.io/chessmentor.github.io/)

**Локально:**

```bash
git clone https://github.com/Lypamo/chessmentor.github.io.git
cd chessmentor.github.io
```

Затем открой проект через локальный HTTP-сервер, например VS Code Live Server. Для корректной работы Service Worker и PWA используй HTTPS или localhost.

### Структура проекта

| Файл | Назначение |
|---|---|
| `index.html` | Основное приложение: анализ, тренировка и игра против Stockfish |
| `online.html` | Онлайн-комнаты и синхронизация партий |
| `profile.html` | Анонимный профиль и история онлайн-партий |
| `global-chat-widget.js` | Встроенный общий чат для всех разделов |
| `firebase_database_rules.json` | Правила безопасности Firebase Realtime Database |
| `manifest.webmanifest` | Настройки PWA |
| `sw.js` | Кэширование ресурсов |
| `stockfish-worker.js` | Запуск шахматного движка |
| `stockfish-19-lite-single.js` | JavaScript-сборка Stockfish |
| `stockfish-19-lite-single.wasm` | WebAssembly-сборка Stockfish |

### Ограничения

- Оценка точности и классификация ходов — расчёты Chess Mentor, они могут отличаться от показателей других шахматных платформ.
- Объяснения ходов основаны на анализе движка и эвристиках приложения; они не заменяют полноценный шахматный комментарий.
- Скорость анализа зависит от устройства и глубины поиска.
- Локальная история хранится в браузере и может быть удалена при очистке данных сайта.
- Анонимный профиль пока не имеет механизма восстановления или переноса между устройствами.

### Лицензии

- **Stockfish.js 19.0.1 Lite** — GPL-3.0. Текст лицензии: [licenses/Stockfish-GPL-3.0.txt](licenses/Stockfish-GPL-3.0.txt). Исходный проект: [nmrugg/stockfish.js](https://github.com/nmrugg/stockfish.js/tree/v19.0.1).
- **chess.js 1.4.0** — BSD-2-Clause. Текст лицензии: [licenses/chess.js-BSD-2-Clause.txt](licenses/chess.js-BSD-2-Clause.txt).
- Дополнительная информация: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Лицензии сторонних компонентов не распространяются автоматически на собственный код Chess Mentor. Отдельная лицензия проекта пока не указана.

---

## English

Chess Mentor is a browser-based chess application for reviewing games, finding mistakes, practising positions, and playing against Stockfish. It works on desktop and mobile devices without requiring a separate installation.

### Features

- **PGN review.** Import a game, browse its moves, and revisit any position on the board.
- **Stockfish analysis.** Get position evaluations, engine recommendations, and move classifications.
- **Move accuracy.** Compare approximate accuracy for White and Black and identify critical moments.
- **Mistake training.** Revisit inaccuracies and blunders from your games and try to find a better move yourself.
- **Play against the engine.** Choose a side and difficulty, play a full game, or use the free board.
- **Position analysis.** Load a FEN position and analyse it with Stockfish.
- **Online games.** Create a room and invite an opponent using a link. Moves are synchronised through Firebase Realtime Database.
- **Anonymous profile.** Online play uses Firebase Anonymous Authentication — no email address or password required. You can choose a nickname.
- **Game history.** Imported games and games against Stockfish are stored locally in the browser. Completed online games are saved to the anonymous profile.
- **Automatic cleanup.** Global chat messages older than 24 hours are removed when the app is opened, and expired online rooms are cleaned up when the online section is opened; saved profile game history is kept.
- **PWA support.** Install the app on supported devices through your browser.

### Online play & privacy

Online games use Firebase Realtime Database and anonymous authentication. The app does not use a separate game server, PeerJS, or direct P2P connections.

- Both players need an internet connection and access to Firebase.
- A nickname is enough; no real name or contact details are required.
- The profile and online game history are linked to an anonymous Firebase ID.
- The anonymous profile is retained in the current browser. Clearing site data or switching devices may result in losing access to it.
- Imported PGNs and games against Stockfish are stored locally; online games are stored in Firebase.

### Tech stack

| Area | Technology |
|---|---|
| Interface | HTML, CSS, JavaScript |
| Chess logic and PGN | [chess.js](https://github.com/jhlywa/chess.js) |
| Chess engine | [Stockfish.js 19 Lite](https://github.com/nmrugg/stockfish.js/tree/v19.0.1) |
| Engine runtime | Web Worker, WebAssembly |
| Online play and profiles | Firebase Authentication, Realtime Database |
| Local storage | Browser Local Storage |
| Installability | Web App Manifest, Service Worker |
| Hosting | GitHub Pages |

### Run locally

**Live app:** [lypamo.github.io/chessmentor.github.io](https://lypamo.github.io/chessmentor.github.io/)

**Clone the repository:**

```bash
git clone https://github.com/Lypamo/chessmentor.github.io.git
cd chessmentor.github.io
```

Serve the project using a local HTTP server, such as VS Code Live Server. Service Worker and PWA features require HTTPS or localhost.

### Project structure

| File | Description |
|---|---|
| `index.html` | Main app: analysis, training, and Stockfish games |
| `online.html` | Online rooms and game synchronisation |
| `profile.html` | Anonymous profile and online game history |
| `global-chat-widget.js` | Embedded global chat widget across app sections |
| `firebase_database_rules.json` | Firebase Realtime Database security rules |
| `manifest.webmanifest` | PWA configuration |
| `sw.js` | Resource caching |
| `stockfish-worker.js` | Chess engine worker |
| `stockfish-19-lite-single.js` | Stockfish JavaScript build |
| `stockfish-19-lite-single.wasm` | Stockfish WebAssembly build |

### Limitations

- Accuracy scores and move classifications are Chess Mentor estimates and may differ from other chess platforms.
- Move explanations are based on engine analysis and application heuristics; they are not a substitute for expert chess commentary.
- Analysis speed depends on the device and search depth.
- Local game history is stored in the browser and may be lost when site data is cleared.
- Anonymous profiles do not yet support account recovery or transfer between devices.

### Licenses

- **Stockfish.js 19.0.1 Lite** — GPL-3.0. License text: [licenses/Stockfish-GPL-3.0.txt](licenses/Stockfish-GPL-3.0.txt). Upstream project: [nmrugg/stockfish.js](https://github.com/nmrugg/stockfish.js/tree/v19.0.1).
- **chess.js 1.4.0** — BSD-2-Clause. License text: [licenses/chess.js-BSD-2-Clause.txt](licenses/chess.js-BSD-2-Clause.txt).
- Additional notices: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Third-party licenses do not automatically apply to Chess Mentor's own code. The project does not currently specify a separate license for its original code.

---

<div align="center">

Made by [Lypamo](https://github.com/Lypamo)

</div>
