# Wordle React

A feature-rich Wordle clone built with React and Tailwind CSS. Guess the hidden 5-letter word in 6 attempts, with real dictionary validation, multiple game modes, and accessibility settings.

---


## Features

- **6-attempt Wordle gameplay** — Classic rules: guess the 5-letter word within 6 tries
- **Color-coded feedback** — Green (correct position), Yellow (wrong position), Gray (not in word)
- **On-screen keyboard** — Clickable keyboard with color-updated keys, plus full physical keyboard support
- **Dictionary validation** — Guesses are validated against a real dictionary API — no made-up words allowed
- **Hard Mode** — Revealed hints must be used in all subsequent guesses
- **Light / Dark Mode** — Toggle between themes, persisted across sessions
- **Colorblind-friendly Mode** — Swaps green/yellow for blue/orange for better accessibility
- **Persistent settings** — All settings saved to `localStorage` and restored on reload

---

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI components and state management |
| Tailwind CSS v4 | Utility-first styling, dark mode |
| Vite | Development server and build tool |
| [Free Dictionary API](https://dictionaryapi.dev/) | Real-time guess validation |

---

## Project Structure

```
wordle-react/
├── src/
│   ├── components/
│   │   ├── Board.jsx        # 6x5 letter grid
│   │   ├── Keyboard.jsx     # On-screen keyboard
│   │   └── Settings.jsx     # Settings modal
│   ├── hooks/
│   │   ├── useGame.js       # Core game logic and state
│   │   └── useTheme.js      # Theme, colorblind, and hard mode settings
│   ├── utils.js             # evaluateGuess, checkHardMode, getColorScheme, isValidWord
│   ├── words.js             # Curated answer word list
│   ├── App.jsx              # Root component
│   ├── main.jsx             # Entry point
│   └── index.css            # Tailwind imports + dark mode variant
├── index.html
├── vite.config.js
├── postcss.config.js
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js v16 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/wordle-react.git

# Navigate into the project folder
cd wordle-react

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production-ready files will be output to the `dist/` folder.

---

## How to Play

1. Type a 5-letter word using the on-screen keyboard or your physical keyboard.
2. Press **Enter** to submit your guess.
3. Tiles change color to show how close your guess was:
   - 🟩 **Green** — correct letter, correct position
   - 🟨 **Yellow** — correct letter, wrong position
   - ⬜ **Gray** — letter not in the word
4. Use the hints to narrow down the word within 6 attempts.

### Settings

| Setting | Description |
|---|---|
| Dark Mode | Switches the UI between light and dark themes |
| Colorblind Mode | Changes green/yellow to blue/orange for accessibility |
| Hard Mode | Revealed hints must be reused in all subsequent guesses |

---

## Game Modes

### Normal Mode
Standard Wordle rules — use the color hints however you like across your 6 attempts.

### Hard Mode
Any correct (green/blue) letter must remain in the same position in all future guesses. Any present (yellow/orange) letter must be included somewhere in all future guesses. This prevents "fishing" guesses that ignore known hints.

---

## API Reference

This project uses the [Free Dictionary API](https://dictionaryapi.dev/) for guess validation.

- **Endpoint:** `GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}`
- **Returns:** `200 OK` if the word exists, `404` if not
- **No API key required**
- If the API is unreachable (network issue), the app fails open and accepts the guess rather than blocking gameplay.

---

## Customization

### Adding more answer words
Open `src/words.js` and add any 5-letter lowercase words to the `ANSWER_WORDS` array:

```js
export const ANSWER_WORDS = [
  "apple", "beach", "chair",
  // add more words here
]
```

### Changing color schemes
Open `src/utils.js` and edit the `getColorScheme` function to change the Tailwind color classes used for normal or colorblind mode.

---


## Acknowledgements

- Inspired by the original [Wordle](https://www.nytimes.com/games/wordle/index.html) by Josh Wardle
- Dictionary validation powered by [Free Dictionary API](https://dictionaryapi.dev/)
- Built with [React](https://react.dev/) and [Tailwind CSS](https://tailwindcss.com/)
