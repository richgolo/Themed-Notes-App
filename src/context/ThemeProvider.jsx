import { ThemeContext } from './ThemeContext'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  const toggleTheme = () =>
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
