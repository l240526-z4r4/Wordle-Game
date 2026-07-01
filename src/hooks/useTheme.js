import { useState, useEffect } from "react"

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light"
  })
  const [colorblindMode, setColorblindMode] = useState(() => {
    return localStorage.getItem("colorblindMode") === "true"
  })

  useEffect(() => {
    const root = document.documentElement
    if (theme === "dark") {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }
    localStorage.setItem("theme", theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem("colorblindMode", colorblindMode)
  }, [colorblindMode])

  function toggleTheme() {
    setTheme(prev => (prev === "light" ? "dark" : "light"))
  }

  function toggleColorblindMode() {
    setColorblindMode(prev => !prev)
    }
    const [hardMode, setHardMode] = useState(() => {
    return localStorage.getItem("hardMode") === "true"
    })

    useEffect(() => {
    localStorage.setItem("hardMode", hardMode)
    }, [hardMode])

    function toggleHardMode() {
    setHardMode(prev => !prev)
  }
  return { hardMode, toggleHardMode, theme, toggleTheme, colorblindMode, toggleColorblindMode }
}