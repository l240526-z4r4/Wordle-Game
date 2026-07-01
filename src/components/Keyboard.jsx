import { evaluateGuess, getColorScheme } from "../utils"

const ROWS = [
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l"],
  ["enter", "z", "x", "c", "v", "b", "n", "m", "backspace"],
]

export default function Keyboard({ guesses, answer, onKeyPress, colorblindMode }) {
  const colors = getColorScheme(colorblindMode)
  const unusedStyle = "bg-gray-200 dark:bg-gray-600 text-black dark:text-white"
  const letterStatus = getLetterStatuses(guesses, answer)

  return (
    <div className="flex flex-col gap-1.5 items-center mt-4 w-full max-w-md">
      {ROWS.map((row, i) => (
        <div key={i} className="flex gap-1 justify-center w-full">
          {row.map(key => {
            const isSpecial = key === "enter" || key === "backspace"
            const status = letterStatus[key]
            const keyStyle = status
              ? (status === "correct" ? colors.correctKey : status === "present" ? colors.presentKey : colors.absentKey)
              : unusedStyle
            return (
              <button
                key={key}
                onClick={() => onKeyPress(key)}
                className={`
                  ${isSpecial ? "px-2 text-xs flex-[1.5]" : "flex-1"}
                  h-12 rounded font-bold uppercase flex items-center justify-center
                  ${keyStyle}
                `}
              >
                {key === "backspace" ? "⌫" : key}
              </button>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function getLetterStatuses(guesses, answer) {
  const statusPriority = { correct: 3, present: 2, absent: 1 }
  const result = {}

  guesses.forEach(guess => {
    const statuses = evaluateGuess(guess, answer)
    guess.split("").forEach((letter, i) => {
      const newStatus = statuses[i]
      const existing = result[letter]
      if (!existing || statusPriority[newStatus] > statusPriority[existing]) {
        result[letter] = newStatus
      }
    })
  })

  return result
}