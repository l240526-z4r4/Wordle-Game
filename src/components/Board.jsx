import { evaluateGuess, getColorScheme } from "../utils"

export default function Board({ guesses, currentGuess, answer, maxGuesses, wordLength, colorblindMode }) {
  const colors = getColorScheme(colorblindMode)
  const emptyStyle = "bg-transparent border-gray-300 dark:border-gray-600 text-black dark:text-white"

  const rows = []

  for (let i = 0; i < guesses.length; i++) {
    const guess = guesses[i]
    const statuses = evaluateGuess(guess, answer)
    rows.push(
      <Row key={i} letters={guess.split("")} statuses={statuses} colors={colors} emptyStyle={emptyStyle} wordLength={wordLength} />
    )
  }

  if (guesses.length < maxGuesses) {
    const letters = currentGuess.split("")
    rows.push(
      <Row key="current" letters={letters} statuses={[]} colors={colors} emptyStyle={emptyStyle} wordLength={wordLength} />
    )
  }

  const remaining = maxGuesses - guesses.length - (guesses.length < maxGuesses ? 1 : 0)
  for (let i = 0; i < remaining; i++) {
    rows.push(<Row key={`empty-${i}`} letters={[]} statuses={[]} colors={colors} emptyStyle={emptyStyle} wordLength={wordLength} />)
  }

  return <div className="flex flex-col gap-1.5 items-center my-6">{rows}</div>
}

function Row({ letters, statuses, colors, emptyStyle, wordLength = 5 }) {
  const tiles = []
  for (let i = 0; i < wordLength; i++) {
    const letter = letters[i] || ""
    const status = statuses[i]
    const style = status ? colors[status] : emptyStyle
    tiles.push(
      <div
        key={i}
        className={`w-14 h-14 border-2 flex items-center justify-center text-2xl font-bold uppercase ${style}`}
      >
        {letter}
      </div>
    )
  }
  return <div className="flex gap-1.5">{tiles}</div>
}