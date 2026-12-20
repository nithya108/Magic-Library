# Magic Library — The Five Secret Chambers

A browser-based fantasy puzzle adventure built with vanilla HTML, CSS, and JavaScript. Explore five magical chambers, solve clues, decode symbols, and unlock the final passage.

## Chambers

1. **The First Shelf** — Swap enchanted books into the correct order: **Moon → Star → Sun**.
2. **Enchanted Books (Riddles)** — Solve three classic riddles with optional hints and scoring.
3. **The Lost Symbols** — Decode three ancient symbolic marks using the provided clues.
4. **Cursed Library** — Choose the safe path across three atmospheric trials.
5. **The Final Passage** — Complete the Librarian's four-part final test to restore the library.

## Features

- Progressive chamber unlocking (complete each chamber to unlock the next)
- Per-chamber timer and score tracking
- Hint system for Chambers 2–5 (with score penalties)
- Responsive layout for desktop and mobile screens
- Keyboard focus indicators, ARIA state attributes, and `prefers-reduced-motion` support
- Zero dependencies and no build step required

## Project Structure

```text
Magic-Library/
├── index.html   # All screens and chamber layouts
├── style.css    # Dark fantasy theme, typography, layout, and responsive styles
└── script.js    # Screen navigation, timers, scoring, hints, and chamber puzzle logic
```

## How to Run Locally

Open `index.html` directly in any modern web browser, or serve the folder with a lightweight local server (for example, `python -m http.server` or VS Code Live Server).

## Fonts

Typography uses Google Fonts (`Cinzel` and `DM Sans`). An internet connection is only needed to load those fonts; all game logic runs entirely offline in the browser.
