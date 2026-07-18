import Header from './components/Header'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
import { useTheme } from './context/ThemeContext'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

export default function App() {
  const { theme } = useTheme()
  const [notes, setNotes] = useLocalStorage('notes', [])

  const addNote = ({ title, body }) => {
    const note = {
      id: crypto.randomUUID(),
      title,
      body,
      createdAt: Date.now(),
    }
    setNotes((prev) => [note, ...prev])
  }

  const updateNote = (id, changes) => {
    setNotes((prev) =>
      prev.map((note) => (note.id === id ? { ...note, ...changes } : note))
    )
  }

  const deleteNote = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id))
  }

  return (
    <div className={`app ${theme}`}>
      <Header />
      <main>
        <NoteForm onAdd={addNote} />
        <NoteList notes={notes} onUpdate={updateNote} onDelete={deleteNote} />
      </main>
    </div>
  )
}
