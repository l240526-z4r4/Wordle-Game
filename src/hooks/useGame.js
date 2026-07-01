import { useState } from "react"
import { getRandomAnswer } from "../words"

import { isValidWord, checkHardMode } from "../utils"

const WORD_LENGTH = 5
const MAX_GUESSES = 6

export function useGame(hardMode) {
  const [answer, setAnswer] = useState(() => getRandomAnswer())
  const [guesses, setGuesses] = useState([])
  const [currentGuess, setCurrentGuess] = useState("")
  const [gameStatus, setGameStatus] = useState("playing")
  const [error, setError] = useState("")
  const [isChecking, setIsChecking] = useState(false)

  function addLetter(letter) {
    if (gameStatus !== "playing") return
    if (currentGuess.length >= WORD_LENGTH) return
    setCurrentGuess(prev => prev + letter)
    setError("")
  }

  function removeLetter() {
    if (gameStatus !== "playing") return
    setCurrentGuess(prev => prev.slice(0, -1))
    setError("")
  }
    async function submitGuess() {
        if (gameStatus !== "playing") return
        if (isChecking) return

        if (currentGuess.length !== WORD_LENGTH) {
            setError("Not enough letters")
            return
        }

        if (hardMode) {
            const hardModeError = checkHardMode(currentGuess, guesses, answer)
            if (hardModeError) {
            setError(hardModeError)
            return
            }
        }

        setIsChecking(true)
        const valid = await isValidWord(currentGuess)
        setIsChecking(false)

        if (!valid) {
            setError("Not a valid word")
            return
        }

        const newGuesses = [...guesses, currentGuess]
        setGuesses(newGuesses)
        setCurrentGuess("")

        if (currentGuess === answer) {
            setGameStatus("won")
        } else if (newGuesses.length >= MAX_GUESSES) {
            setGameStatus("lost")
        }
    }

  function resetGame() {
    setAnswer(getRandomAnswer())
    setGuesses([])
    setCurrentGuess("")
    setGameStatus("playing")
    setError("")
  }

  function handleKeyPress(key) {
    if (key === "enter") {
      submitGuess()
    } else if (key === "backspace") {
      removeLetter()
    } else if (/^[a-z]$/.test(key)) {
      addLetter(key)
    }
  }

  return {
    answer,
    guesses,
    currentGuess,
    gameStatus,
    error,
    isChecking,
    addLetter,
    removeLetter,
    submitGuess,
    resetGame,
    handleKeyPress,
    maxGuesses: MAX_GUESSES,
    wordLength: WORD_LENGTH,
  }
}