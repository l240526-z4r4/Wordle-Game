import { useEffect, useState } from "react"
import { useGame } from "./hooks/useGame"
import Board from "./components/Board"
import Keyboard from "./components/Keyboard"
import { useTheme } from "./hooks/useTheme"
import Settings from "./components/Settings"

export default function App() {
  const { theme, toggleTheme, colorblindMode, toggleColorblindMode, hardMode, toggleHardMode } = useTheme()
  const {
    answer, guesses, currentGuess, gameStatus, error, isChecking,
    resetGame, handleKeyPress, maxGuesses, wordLength
  } = useGame(hardMode)
  const [settingsOpen, setSettingsOpen] = useState(false)

  useEffect(() => {
    function onKeyDown(e) {
      const key = e.key.toLowerCase()
      if (key === "enter" || key === "backspace" || /^[a-z]$/.test(key)) {
        handleKeyPress(key)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [handleKeyPress])

  return (
    <div className="min-h-screen flex flex-col items-center p-6 bg-white dark:bg-gray-900 text-black dark:text-white transition-colors">
      <div className="w-full max-w-md flex justify-between items-center">
        <h1 className="text-3xl font-bold mt-4">Wordle</h1>
        <button
          onClick={() => setSettingsOpen(true)}
          className="mt-4 text-2xl"
          aria-label="Open settings"
        >
          ⚙️
        </button>
      </div>

      

      <Board
        guesses={guesses}
        currentGuess={currentGuess}
        answer={answer}
        maxGuesses={maxGuesses}
        wordLength={wordLength}
        colorblindMode={colorblindMode}
      />

      <div className="h-6">
        {isChecking && <p className="text-gray-400 text-sm">Checking word...</p>}
        {error && <p className="text-red-500">{error}</p>}
        {gameStatus === "won" && <p className="text-green-600 font-bold">You won! 🎉</p>}
        {gameStatus === "lost" && <p className="text-red-600 font-bold">You lost. The word was {answer.toUpperCase()}</p>}
      </div>

      <Keyboard guesses={guesses} answer={answer} onKeyPress={handleKeyPress} colorblindMode={colorblindMode} />

      {gameStatus !== "playing" && (
        <button className="mt-4 border px-4 py-2 rounded" onClick={resetGame}>
          New Game
        </button>
      )}

      <Settings
        theme={theme}
        toggleTheme={toggleTheme}
        colorblindMode={colorblindMode}
        toggleColorblindMode={toggleColorblindMode}
        hardMode={hardMode}
        toggleHardMode={toggleHardMode}
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  )
}