import React, {
  useCallback,
  useEffect,
  useRef,
  Component,
  ReactElement,
  useState,
} from 'react'
import { useNotes } from '../../../hooks/useNotes'
import { LexicalComposer } from '@lexical/react/LexicalComposer'
import { RichTextPlugin } from '@lexical/react/LexicalRichTextPlugin'
import { ContentEditable } from '@lexical/react/LexicalContentEditable'
import { HistoryPlugin } from '@lexical/react/LexicalHistoryPlugin'
import { OnChangePlugin } from '@lexical/react/LexicalOnChangePlugin'
import { ListPlugin } from '@lexical/react/LexicalListPlugin'
import { HeadingNode, QuoteNode } from '@lexical/rich-text'
import { TableCellNode, TableNode, TableRowNode } from '@lexical/table'
import { ListItemNode, ListNode } from '@lexical/list'
import { CodeHighlightNode, CodeNode } from '@lexical/code'
import { AutoLinkNode, LinkNode } from '@lexical/link'
import { EditorState } from 'lexical'
import { $getRoot } from 'lexical'
import { NoteListSidebar } from './NoteListSidebar'
import { RichTextToolbar } from './RichTextToolbar'
import { useDebouncedCallback } from 'use-debounce'
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

const editorTheme = {
  ltr: 'ltr',
  rtl: 'rtl',
  placeholder: 'editor-placeholder',
  paragraph: 'editor-paragraph',
  quote: 'editor-quote',
  heading: {
    h1: 'editor-heading-h1',
    h2: 'editor-heading-h2',
    h3: 'editor-heading-h3',
    h4: 'editor-heading-h4',
    h5: 'editor-heading-h5',
    h6: 'editor-heading-h6',
  },
  list: {
    nested: {
      listitem: 'editor-nested-listitem',
    },
    ol: 'editor-list-ol',
    ul: 'editor-list-ul',
    listitem: 'editor-listitem',
  },
  image: 'editor-image',
  link: 'editor-link',
  text: {
    bold: 'editor-text-bold',
    italic: 'editor-text-italic',
    underline: 'editor-text-underline',
    strikethrough: 'editor-text-strikethrough',
    underlineStrikethrough: 'editor-text-underlineStrikethrough',
    code: 'editor-text-code',
  },
  code: 'editor-code',
  codeHighlight: {
    atrule: 'editor-tokenAttr',
    attr: 'editor-tokenAttr',
    boolean: 'editor-tokenProperty',
    builtin: 'editor-tokenSelector',
    cdata: 'editor-tokenComment',
    char: 'editor-tokenSelector',
    class: 'editor-tokenFunction',
    'class-name': 'editor-tokenFunction',
    comment: 'editor-tokenComment',
    constant: 'editor-tokenProperty',
    deleted: 'editor-tokenProperty',
    doctype: 'editor-tokenComment',
    entity: 'editor-tokenOperator',
    function: 'editor-tokenFunction',
    important: 'editor-tokenVariable',
    inserted: 'editor-tokenSelector',
    keyword: 'editor-tokenAttr',
    namespace: 'editor-tokenVariable',
    number: 'editor-tokenProperty',
    operator: 'editor-tokenOperator',
    prolog: 'editor-tokenComment',
    property: 'editor-tokenProperty',
    punctuation: 'editor-tokenPunctuation',
    regex: 'editor-tokenVariable',
    selector: 'editor-tokenSelector',
    string: 'editor-tokenSelector',
    symbol: 'editor-tokenProperty',
    tag: 'editor-tokenProperty',
    url: 'editor-tokenOperator',
    variable: 'editor-tokenVariable',
  },
}

const editorNodes = [
  HeadingNode,
  ListNode,
  ListItemNode,
  QuoteNode,
  CodeNode,
  CodeHighlightNode,
  TableNode,
  TableCellNode,
  TableRowNode,
  AutoLinkNode,
  LinkNode,
]

function onError(error: Error) {
  console.error(error)
}

// Define the custom Error Boundary Class Component
class EditorErrorBoundary extends Component<
  { children: ReactElement; onError: (error: Error) => void },
  { error: Error | null }
> {
  state = { error: null }

  static getDerivedStateFromError(error: Error): { error: Error } {
    return { error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    this.props.onError(error)
    console.error('Uncaught error in editor:', error, errorInfo)
  }

  render(): React.ReactNode {
    if (this.state.error) {
      return <div>Editor Error! Please check console.</div>
    }
    return this.props.children
  }
}


export const Notepad: React.FC = () => {
  // Jotai-based note management with localStorage persistence
  const { notes, createNote, updateNote, getNote } = useNotes()
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  const isMounted = useRef<boolean>(false)
  const currentActiveNoteId = useRef<string | null>(null)
  const hasInitialized = useRef<boolean>(false) // Track if we've initialized on this mount
  
  // Get the active note
  const activeNote = activeNoteId ? getNote(activeNoteId) : null

  // Use a separate localStorage flag to track if app has been initialized before
  // This persists across refreshes, so we know if user has used the app
  const INIT_FLAG_KEY = 'notepad-initialized'
  
  // Initialize on mount - check localStorage flag synchronously
  useEffect(() => {
    isMounted.current = true
    
    if (hasInitialized.current || typeof window === 'undefined') return
    
    try {
      // Check if app has been initialized before (synchronously, before Jotai loads)
      const hasBeenInitialized = localStorage.getItem(INIT_FLAG_KEY) === 'true'
      
      // Also check if notes exist in localStorage (even if empty array)
      const notesStorageKey = 'notepad-notes'
      const storedNotes = localStorage.getItem(notesStorageKey)
      const hasNotesData = storedNotes !== null // Even if it's '[]', the key exists
      
      // Only auto-create note if:
      // 1. App has never been initialized (flag doesn't exist)
      // 2. AND notes data doesn't exist in localStorage (first time ever)
      if (!hasBeenInitialized && !hasNotesData) {
        // First time ever - create an initial note and set the flag
        const newNoteId = createNote('New Note', '')
        setActiveNoteId(newNoteId)
        localStorage.setItem(INIT_FLAG_KEY, 'true')
      }
      // If flag exists OR notes data exists, don't create (user has used app before)
      
      hasInitialized.current = true
    } catch (error) {
      console.error('Error during initialization:', error)
      hasInitialized.current = true
    }
    
    return () => {
      isMounted.current = false
    }
  }, [createNote]) // Include createNote in deps

  // Handle note selection when notes are loaded from Jotai/localStorage
  useEffect(() => {
    if (!hasInitialized.current) return // Wait for initial check
    
    if (notes.length > 0) {
      // Ensure initialization flag is set (in case notes exist but flag was cleared)
      try {
        if (localStorage.getItem(INIT_FLAG_KEY) !== 'true') {
          localStorage.setItem(INIT_FLAG_KEY, 'true')
        }
      } catch (error) {
        // Ignore localStorage errors
      }
      
      // Select first note if none is selected
      if (!activeNoteId) {
        setActiveNoteId(notes[0].id)
      } else if (!notes.some((n) => n.id === activeNoteId)) {
        setActiveNoteId(notes[0].id)
      }
    } else if (activeNoteId && notes.length === 0) {
      setActiveNoteId(null)
    }
  }, [notes, activeNoteId])

  useEffect(() => {
    currentActiveNoteId.current = activeNoteId
  }, [activeNoteId])

  const handleCreateNote = useCallback(() => {

    const newNoteId = createNote('New Note', '')
    setActiveNoteId(newNoteId)
  }, [createNote])

  // Handle note selection when notes change (but don't auto-create after initialization)
  useEffect(() => {
    if (!hasInitialized.current) return // Wait for initial check to complete

    // Handle active note selection when notes exist
    if (!activeNoteId && notes.length > 0) {
      setActiveNoteId(notes[0].id)
    } else if (
      activeNoteId &&
      !notes.some((n) => n.id === activeNoteId) &&
      notes.length > 0
    ) {
      // Current note was deleted, select the first available note
      setActiveNoteId(notes[0].id)
    } else if (activeNoteId && notes.length === 0) {

      setActiveNoteId(null)
    }
  }, [notes, activeNoteId])

  const handleNoteSelect = useCallback((id: string) => {
    setActiveNoteId(id)
  }, [])


  const debouncedSave = useDebouncedCallback(
    (noteIdToSave: string | null, newEditorState: EditorState) => {
      if (!noteIdToSave || !isMounted.current) {
        return
      }

      // Skip if note ID changed while debouncing
      if (currentActiveNoteId.current !== noteIdToSave) {
        return
      }

      try {
        // Serialize editor state - this captures the full editor state including formatting
        const stateJSON = newEditorState.toJSON()
        const stateString = JSON.stringify(stateJSON)
        
        // Verify we have a valid state with root
        if (!stateJSON || typeof stateJSON !== 'object' || !stateJSON.root) {
          console.error('Invalid editor state JSON - missing root:', stateJSON)
          return
        }
        
        // Get current note from Jotai atom (always latest)
        const noteAtChangeTime = getNote(noteIdToSave)
        
        if (!noteAtChangeTime) {
          console.warn('Note not found for saving:', noteIdToSave)
          return
        }

        const currentTitle = noteAtChangeTime.title || 'New Note'

        // Auto-update title only if it's still the default "New Note" or empty
        // This preserves manually edited titles
        let titleToSave = currentTitle
        let hasTextContent = false
        newEditorState.read(() => {
          const root = $getRoot()
          const text = root.getTextContent()
          hasTextContent = text.trim().length > 0
          if (hasTextContent && (currentTitle === 'New Note' || !currentTitle.trim())) {
            // Use first line or first 50 characters as title
            const firstLine = text.split('\n')[0].trim()
            titleToSave = firstLine || text.substring(0, 50).trim() || 'New Note'
          }
        })

        // Always save content - this is the key fix
        // Save to localStorage via Jotai (automatic persistence)
        const updates: { content: string; title?: string } = { content: stateString }
        if (titleToSave !== currentTitle) {
          updates.title = titleToSave
        }

        // Jotai automatically persists to localStorage
        updateNote(noteIdToSave, updates)
        
        console.log('✓ Note saved successfully:', {
          noteId: noteIdToSave,
          contentLength: stateString.length,
          title: titleToSave,
          rootChildren: stateJSON.root?.children?.length || 0,
        })
        
        // Verify the save by checking localStorage
        const savedNote = getNote(noteIdToSave)
        if (savedNote && savedNote.content === stateString) {
          console.log('✓ Verified: Content persisted to localStorage')
        } else {
          console.warn('⚠ Warning: Content might not have persisted correctly')
        }
      } catch (error) {
        console.error('❌ Error saving note:', error)
      }
    },
    500
  )

  const handleOnChange = useCallback(
    (newEditorState: EditorState) => {
      const capturedNoteId = currentActiveNoteId.current
      if (capturedNoteId) {
        debouncedSave(capturedNoteId, newEditorState)
      }
    },
    [debouncedSave]
  )

  const initialConfig = React.useMemo(() => ({
    namespace: `Notepad-${activeNoteId || 'new'}`,
    theme: editorTheme,
    onError,
    nodes: editorNodes,
    editorState:
      activeNote?.content && activeNote.content.trim() !== ''
        ? activeNote.content
        : undefined,
  }), [activeNoteId, activeNote?.content])

  const composerKey = activeNoteId || '__EMPTY__'

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev)
  }, [])

  return (
    <div className="w-full h-full flex relative border border-border rounded overflow-hidden bg-card">
      {isSidebarOpen && (
        <NoteListSidebar
          activeNoteId={activeNoteId}
          onNoteSelect={handleNoteSelect}
          onNoteCreate={handleCreateNote}
        />
      )}

      {/* Toggle button as a vertical divider */}
      <div
        onClick={toggleSidebar}
        className={cn(
          'group flex flex-col items-center justify-center h-full w-5',
          'border-l border-r border-border bg-muted/50 hover:bg-muted cursor-pointer',
          'transition-colors duration-200 select-none'
        )}
        title={isSidebarOpen ? 'Hide Sidebar' : 'Show Sidebar'}
      >
        <div className="flex flex-col h-16 justify-center items-center">
          {isSidebarOpen ? (
            <PanelLeftClose className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
          ) : (
            <PanelLeftOpen className="h-4 w-4 text-muted-foreground group-hover:text-foreground" />
          )}
        </div>
      </div>

      <div className="grow flex flex-col h-full">
        {activeNoteId && activeNote ? (
          <LexicalComposer initialConfig={initialConfig} key={composerKey}>
            <RichTextToolbar />

            <div className="grow relative bg-background overflow-y-auto">
              <RichTextPlugin
                contentEditable={
                  <ContentEditable className="w-full h-full min-h-[200px] p-4 outline-none resize-none editor-content-editable block" />
                }
                placeholder={
                  <div className="editor-placeholder absolute top-4 left-4 text-muted-foreground pointer-events-none select-none">
                    Start typing...
                  </div>
                }
                ErrorBoundary={EditorErrorBoundary}
              />
              <OnChangePlugin
                onChange={handleOnChange}
                ignoreHistoryMergeTagChange={true}
              />
              <HistoryPlugin />
              <ListPlugin />
            </div>

            <style>{`
              .editor-content-editable {
                caret-color: hsl(var(--foreground));
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI',
                  Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji',
                  'Segoe UI Emoji', 'Segoe UI Symbol';
                font-size: 16px;
                line-height: 1.6;
              }
              .editor-paragraph {
                margin-bottom: 8px;
              }
              .editor-list-ul {
                padding-inline-start: 25px;
                margin-block-start: 8px;
                margin-block-end: 8px;
                list-style-type: disc;
              }
              .editor-list-ol {
                padding-inline-start: 25px;
                margin-block-start: 8px;
                margin-block-end: 8px;
                list-style-type: decimal;
              }
              .editor-listitem {
                margin-left: 16px;
                margin-bottom: 4px;
              }
              .editor-nested-listitem {
                list-style-type: circle;
              }
              .editor-content-editable ul,
              .editor-content-editable ol {
                margin: 0;
                padding: 0;
                margin-block-start: 8px;
                margin-block-end: 8px;
                padding-inline-start: 25px;
              }
              .editor-text-bold {
                font-weight: bold;
              }
              .editor-text-italic {
                font-style: italic;
              }
              .editor-text-underline {
                text-decoration: underline;
              }
              .editor-text-strikethrough {
                text-decoration: line-through;
              }
              .editor-text-underlineStrikethrough {
                text-decoration: underline line-through;
              }
              .editor-link {
                color: hsl(var(--primary));
                text-decoration: underline;
                cursor: pointer;
              }
              .editor-heading-h1 {
                font-size: 2em;
                font-weight: bold;
                margin-bottom: 0.5em;
                margin-top: 0.5em;
              }
              .editor-heading-h2 {
                font-size: 1.5em;
                font-weight: bold;
                margin-bottom: 0.5em;
                margin-top: 0.5em;
              }
              .editor-heading-h3 {
                font-size: 1.17em;
                font-weight: bold;
                margin-bottom: 0.5em;
                margin-top: 0.5em;
              }
              .editor-quote {
                margin: 0 0 8px 20px;
                padding-left: 10px;
                border-left: 4px solid hsl(var(--border));
                color: hsl(var(--muted-foreground));
              }
              .editor-code {
                background-color: hsl(var(--muted));
                font-family: monospace;
                padding: 8px;
                border-radius: 4px;
                margin-bottom: 8px;
                overflow-x: auto;
              }
              .editor-text-code {
                background-color: hsl(var(--muted));
                font-family: monospace;
                padding: 0.1em 0.3em;
                border-radius: 3px;
              }
            `}</style>
          </LexicalComposer>
        ) : (
          <div className="grow flex items-center justify-center text-muted-foreground bg-muted/20">
            {notes.length > 0 ? (
              <p>Select a note to start editing.</p>
            ) : (
              <p>Create a new note to start editing.</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

