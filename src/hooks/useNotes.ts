import { useAtomValue, useSetAtom } from 'jotai'
import { useCallback } from 'react'
import {
  sortedNotesAtom,
  createNoteAtom,
  updateNoteAtom,
  deleteNoteAtom,
  getNoteAtom,
  clearNotesAtom,
  type Note,
} from '@/atoms/notes'

/**
 * Custom hook for managing notes with Jotai and localStorage
 * Provides type-safe note operations with automatic persistence
 */
export function useNotes() {
  // Get sorted notes (read-only)
  const notes = useAtomValue(sortedNotesAtom)
  
  // Get note getter function (always reads from latest atom state)
  const getNoteFn = useAtomValue(getNoteAtom)
  
  // Get setters for mutations
  const createNoteAtomSetter = useSetAtom(createNoteAtom)
  const updateNoteAtomSetter = useSetAtom(updateNoteAtom)
  const deleteNoteAtomSetter = useSetAtom(deleteNoteAtom)
  const clearNotesAtomSetter = useSetAtom(clearNotesAtom)

  // Wrap createNote to return the ID
  const createNote = useCallback(
    (title: string = 'New Note', content: string = '') => {
      return createNoteAtomSetter({ title, content })
    },
    [createNoteAtomSetter]
  )

  // Wrap getNoteFn for easier use (always reads from latest atom)
  const getNote = useCallback(
    (id: string): Note | undefined => {
      return getNoteFn(id)
    },
    [getNoteFn]
  )

  // Wrap updateNote
  const updateNote = useCallback(
    (id: string, updates: Partial<Pick<Note, 'title' | 'content'>>) => {
      updateNoteAtomSetter({ id, updates })
    },
    [updateNoteAtomSetter]
  )

  // Wrap deleteNote
  const deleteNote = useCallback(
    (id: string) => {
      deleteNoteAtomSetter(id)
    },
    [deleteNoteAtomSetter]
  )

  return {
    notes,
    createNote,
    updateNote,
    deleteNote,
    getNote,
    clearNotes: clearNotesAtomSetter,
  }
}

// Re-export Note type for convenience
export type { Note } from '@/atoms/notes'
