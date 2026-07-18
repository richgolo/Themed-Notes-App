import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'

export default function NoteItem({ note, onUpdate, onDelete }) {
  const { theme } = useTheme()
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(note.title)
  const [draftBody, setDraftBody] = useState(note.body)

  const startEdit = () => {
    setDraftTitle(note.title)
    setDraftBody(note.body)
    setIsEditing(true)
  }

  const saveEdit = () => {
    onUpdate(note.id, { title: draftTitle.trim(), body: draftBody.trim() })
    setIsEditing(false)
  }

  return (
    <li className={`note-item ${theme}`}>
      {isEditing ? (
        <>
          <input
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            aria-label="Edit title"
            autoFocus
          />
          <textarea
            value={draftBody}
            onChange={(e) => setDraftBody(e.target.value)}
            rows={3}
            aria-label="Edit body"
          />
          <div className="note-actions">
            <button onClick={saveEdit}>Save</button>
            <button onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <>
          <h3>{note.title || 'Untitled'}</h3>
          {note.body && <p>{note.body}</p>}
          <small>{new Date(note.createdAt).toLocaleString()}</small>
          <div className="note-actions">
            <button onClick={startEdit}>Edit</button>
            <button className="danger" onClick={() => onDelete(note.id)}>
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  )
}
