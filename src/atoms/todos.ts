import { atom } from 'jotai'
import { atomWithStorage } from 'jotai/utils'

export interface TodoItem {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

const STORAGE_KEY = 'todolist-todos'

export const todosAtom = atomWithStorage<TodoItem[]>(STORAGE_KEY, [])

export const createTodoAtom = atom(
  null,
  (get, set, text: string) => {
    const todos = get(todosAtom)
    const newTodo: TodoItem = {
      id: `todo-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      text,
      completed: false,
      createdAt: Date.now(),
    }
    set(todosAtom, [...todos, newTodo])
    return newTodo.id
  }
)

export const toggleTodoAtom = atom(
  null,
  (get, set, id: string) => {
    const todos = get(todosAtom)
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
    set(todosAtom, updatedTodos)
  }
)

export const deleteTodoAtom = atom(
  null,
  (get, set, id: string) => {
    const todos = get(todosAtom)
    const filteredTodos = todos.filter((todo) => todo.id !== id)
    set(todosAtom, filteredTodos)
  }
)

export const updateTodoTextAtom = atom(
  null,
  (get, set, { id, text }: { id: string; text: string }) => {
    const todos = get(todosAtom)
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, text } : todo
    )
    set(todosAtom, updatedTodos)
  }
)

export const clearCompletedAtom = atom(
  null,
  (get, set) => {
    const todos = get(todosAtom)
    const activeTodos = todos.filter((todo) => !todo.completed)
    set(todosAtom, activeTodos)
  }
)
