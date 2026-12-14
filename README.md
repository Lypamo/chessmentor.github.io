# Chess Mentor — Android PWA

A dark, mobile-first chess game analyzer for PGN games, configured to recognize the player name **Frogoito**.

## Included
- PGN import through chess.js, including games where Frogoito is White or Black.
- Move list navigation and a board with the engine's best-move arrow/highlight.
- Stockfish analysis using a lightweight single-threaded build, depth 8, and up to two candidate moves per position.
- Per-side and Frogoito accuracy estimates based on evaluation loss.
- Tap an analyzed move to jump to the position immediately before it.
- Training mode for Frogoito's inaccuracies, mistakes, and blunders: replay the position and find Stockfish's top move.
- Local saved-game history and PWA install metadata.

## Run on Android
1. Host the contents of this folder on an HTTPS static host (GitHub Pages, Netlify, or Cloudflare Pages).
2. Open the hosted URL in Chrome on Android.
3. Choose Chrome menu → **Install app** / **Add to Home screen**.

## Notes and limitations
- Stockfish Lite Single is loaded as a direct Worker from unpkg.com; its matching WASM file is loaded from the same package directory. chess.js is loaded from a public CDN. An internet connection is needed on first load; engine availability depends on the CDN and browser's WebAssembly/Worker support.
- This is a PWA package, **not a signed APK**. A native APK requires a separate Android build/signing step (for example with Capacitor and Android Studio).
- The mobile-friendly default is depth 8 and up to two candidate moves. Each completed move is saved as progress. Analysis speed depends on the phone and network.
- Accuracy is a transparent estimate derived from evaluation loss, not Chess.com's proprietary accuracy calculation.
- The project has been syntax-checked, but the Stockfish CDN worker and full engine analysis still need a real-device browser test after deployment.

- Move explanations distinguish engine evaluation from coaching advice. The app gives a practical checklist, but it does not yet reliably identify every specific tactical motif (such as a pinned piece or a missed fork).


## Stockfish CDN check
If analysis reports a Stockfish loading error, open this exact script URL in Chrome: https://unpkg.com/stockfish@19.0.1/bin/stockfish-19-lite-single.js . A JavaScript file or download is expected; do not try to open the WASM file directly. The worker script loads its matching WASM file automatically.
