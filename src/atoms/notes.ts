import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export interface Note {
  id: string
  title: string
  content: string
  lastModified: number
}

const STORAGE_KEY = 'notepad-notes'

// Atom for notes array with localStorage persistence
export const notesAtom = atomWithStorage<Note[]>(STORAGE_KEY, [])

// Derived atom for sorted notes (most recent first)
export const sortedNotesAtom = atom((get) => {
  const notes = get(notesAtom)
  return [...notes].sort((a, b) => b.lastModified - a.lastModified)
})

// Atom for creating a new note
export const createNoteAtom = atom(
  null,
  (get, set, { title = 'New Note', content = '' }: { title?: string; content?: string }) => {
    const notes = get(notesAtom)
    const newNote: Note = {
      id: `note-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      title,
      content,
      lastModified: Date.now(),
    }
    set(notesAtom, [newNote, ...notes])
    return newNote.id
  }
)

// Atom for updating a note
export const updateNoteAtom = atom(
  null,
  (get, set, { id, updates }: { id: string; updates: Partial<Pick<Note, 'title' | 'content'>> }) => {
    const notes = get(notesAtom)
    const updatedNotes = notes.map((note) =>
      note.id === id
        ? { ...note, ...updates, lastModified: Date.now() }
        : note
    )
    set(notesAtom, updatedNotes)
  }
)

// Atom for deleting a note
export const deleteNoteAtom = atom(
  null,
  (get, set, id: string) => {
    const notes = get(notesAtom)
    const filteredNotes = notes.filter((note) => note.id !== id)
    set(notesAtom, filteredNotes)
  }
)

// Atom for getting a single note by ID (read-only, returns a function)
export const getNoteAtom = atom((get) => {
  const notes = get(notesAtom)
  return (id: string) => notes.find((n) => n.id === id)
})

// Atom for clearing all notes
export const clearNotesAtom = atom(null, (_get, set) => {
  set(notesAtom, [])
})

