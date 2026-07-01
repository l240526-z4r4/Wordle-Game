export function evaluateGuess(guess, answer) {
  const result = new Array(guess.length).fill("absent")
  const answerLetters = answer.split("")

  // First pass: mark correct letters, and remove them from the pool
  guess.split("").forEach((letter, i) => {
    if (letter === answer[i]) {
      result[i] = "correct"
      answerLetters[i] = null // consumed
    }
  })

  // Second pass: mark present letters (in answer, wrong position)
  guess.split("").forEach((letter, i) => {
    if (result[i] === "correct") return
    const indexInPool = answerLetters.indexOf(letter)
    if (indexInPool !== -1) {
      result[i] = "present"
      answerLetters[indexInPool] = null // consumed
    }
  })

  return result // e.g. ["correct", "absent", "present", "absent", "absent"]
}

export async function isValidWord(word) {
  try {
    const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
    return response.ok
  } catch (err) {
    console.error("Dictionary API error:", err)
    return true
  }
}

export function getColorScheme(colorblindMode) {
  if (colorblindMode) {
    return {
      correct: "bg-blue-600 border-blue-600 text-white",
      present: "bg-orange-500 border-orange-500 text-white",
      absent: "bg-gray-500 border-gray-500 text-white",
      correctKey: "bg-blue-600 text-white",
      presentKey: "bg-orange-500 text-white",
      absentKey: "bg-gray-500 text-white",
    }
  }
  return {
    correct: "bg-green-500 border-green-500 text-white",
    present: "bg-yellow-500 border-yellow-500 text-white",
    absent: "bg-gray-500 border-gray-500 text-white",
    correctKey: "bg-green-500 text-white",
    presentKey: "bg-yellow-500 text-white",
    absentKey: "bg-gray-500 text-white",
  }
}

export function checkHardMode(newGuess, previousGuesses, answer) {
  if (previousGuesses.length === 0) return null

  // Get the best known status for every position/letter across all previous guesses
  const requiredPositions = {} // index -> letter that must be there
  const requiredLetters = new Set() // letters that must appear somewhere

  previousGuesses.forEach(guess => {
    const statuses = evaluateGuess(guess, answer)
    guess.split("").forEach((letter, i) => {
      if (statuses[i] === "correct") {
        requiredPositions[i] = letter
      } else if (statuses[i] === "present") {
        requiredLetters.add(letter)
      }
    })
  })

  // Check required positions
  for (const [index, letter] of Object.entries(requiredPositions)) {
    if (newGuess[index] !== letter) {
      return `${letter.toUpperCase()} must be in position ${Number(index) + 1}`
    }
  }

  // Check required letters appear somewhere (don't double-flag if already required in a fixed position)
  for (const letter of requiredLetters) {
    if (!newGuess.includes(letter)) {
      return `Guess must contain ${letter.toUpperCase()}`
    }
  }

  return null
}