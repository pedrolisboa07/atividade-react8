import { createContext, useState, useEffect } from 'react'

export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  )

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  function alternarTema() {
    setTheme((atual) => atual === 'dark' ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider value={{ theme, alternarTema }}>
      {children}
    </ThemeContext.Provider>
  )
}