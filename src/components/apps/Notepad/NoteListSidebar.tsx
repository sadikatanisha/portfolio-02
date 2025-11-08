import React, { useState, useRef, useEffect } from 'react'
import { useNotes } from '../../../hooks/useNotes'
import { FilePlus, Pencil, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NoteListSidebarProps {
  activeNoteId: string | null
  onNoteSelect: (id: string) => void
  onNoteCreate: () => void
}

export const NoteListSidebar: React.FC<NoteListSidebarProps> = ({
  activeNoteId,
  onNoteSelect,
  onNoteCreate,
}) => {
  const { notes, updateNote, deleteNote } = useNotes()
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
  const [editingTitle, setEditingTitle] = useState('')
  const [hoveredNoteId, setHoveredNoteId] = useState<string | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Focus input when editing starts
  useEffect(() => {
    if (editingNoteId && inputRef.current) {
      inputRef.current.focus()
      inputRef.current.select()
    }
  }, [editingNoteId])

  const handleTitleBlur = (noteId: string) => {
    if (editingTitle.trim()) {
      updateNote(noteId, { title: editingTitle.trim() })
    }
    setEditingNoteId(null)
    setEditingTitle('')
  }

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      inputRef.current?.blur()
    } else if (e.key === 'Escape') {
      setEditingNoteId(null)
      setEditingTitle('')
    }
  }

  const handleEditClick = (e: React.MouseEvent, noteId: string, currentTitle: string) => {
    e.stopPropagation()
    setEditingNoteId(noteId)
    setEditingTitle(currentTitle)
  }

  const handleDeleteClick = (e: React.MouseEvent, noteId: string) => {
    e.stopPropagation()
    if (window.confirm('Are you sure you want to delete this note?')) {
      deleteNote(noteId)
      // If the deleted note was being edited, stop editing
      if (editingNoteId === noteId) {
        setEditingNoteId(null)
        setEditingTitle('')
      }
    }
  }

  return (
    <div className="w-64 h-full bg-white border-r border-border flex flex-col rounded-br-lg">
      {/* Header */}
      <div className="flex items-start justify-between px-6 pt-6 pb-4">
        <h2 className="text-2xl font-bold text-black">Notes</h2>
        <button
          onClick={onNoteCreate}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors mt-1"
          aria-label="Add new note"
        >
          <FilePlus className="w-5 h-5 text-gray-700" />
        </button>
      </div>
      
      {/* Notes List */}
      <div className="flex-1 overflow-y-auto px-2">
        {notes.length === 0 ? (
          <div className="px-4 py-8 text-sm text-gray-500 text-center">
            No notes yet. Create one to get started!
          </div>
        ) : (
          <div className="space-y-1 pb-2">
            {notes.map((note) => (
              <div
                key={note.id}
                onClick={() => onNoteSelect(note.id)}
                onMouseEnter={() => setHoveredNoteId(note.id)}
                onMouseLeave={() => setHoveredNoteId(null)}
                className={cn(
                  "px-4 py-3 rounded-lg cursor-pointer transition-colors relative group",
                  "hover:bg-gray-50",
                  activeNoteId === note.id && "bg-blue-100"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    {editingNoteId === note.id ? (
                      <input
                        ref={inputRef}
                        type="text"
                        value={editingTitle}
                        onChange={(e) => setEditingTitle(e.target.value)}
                        onBlur={() => handleTitleBlur(note.id)}
                        onKeyDown={handleTitleKeyDown}
                        className="font-semibold text-base text-black mb-1 w-full bg-transparent border-b-2 border-blue-500 outline-none"
                        onClick={(e) => e.stopPropagation()}
                      />
                    ) : (
                      <div className="font-semibold text-base text-black mb-1">
                        {note.title || 'Untitled Note'}
                      </div>
                    )}
                    <div className="text-xs text-gray-500">
                      {new Date(note.lastModified).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                  </div>
                  
                  {/* Action buttons - visible on hover or when active */}
                  {editingNoteId !== note.id && (hoveredNoteId === note.id || activeNoteId === note.id) && (
                    <div className="flex items-center gap-1 transition-opacity">
                      <button
                        onClick={(e) => handleEditClick(e, note.id, note.title)}
                        className="p-1.5 hover:bg-gray-200 rounded transition-colors"
                        aria-label="Edit note title"
                        title="Edit title"
                      >
                        <Pencil className="w-4 h-4 text-gray-600" />
                      </button>
                      <button
                        onClick={(e) => handleDeleteClick(e, note.id)}
                        className="p-1.5 hover:bg-red-100 hover:text-red-600 rounded transition-colors"
                        aria-label="Delete note"
                        title="Delete note"
                      >
                        <Trash2 className="w-4 h-4 text-gray-600" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

