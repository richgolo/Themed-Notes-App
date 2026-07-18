import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function NoteForm({ onAdd }) {
  const { theme } = useTheme()
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() && !body.trim()) return
    onAdd({ title: title.trim(), body: body.trim() })
    setTitle('')
    setBody('')
  }

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note title…"
        aria-label="Note title"
      />
      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder={`Write something (${theme} mode is on)…`}
        rows={3}
        aria-label="Note body"
      />
      <button type="submit">Add note</button>
    </form>
  )
}
