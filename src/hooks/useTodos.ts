import { useAtomValue, useSetAtom } from 'jotai'
import { useCallback } from 'react'
import {
  todosAtom,
  createTodoAtom,
  toggleTodoAtom,
  deleteTodoAtom,
  updateTodoTextAtom,
  clearCompletedAtom,

} from '@/atoms/todos'

export function useTodos() {
  const todos = useAtomValue(todosAtom)
  const createTodoSetter = useSetAtom(createTodoAtom)
  const toggleTodoSetter = useSetAtom(toggleTodoAtom)
  const deleteTodoSetter = useSetAtom(deleteTodoAtom)
  const updateTodoTextSetter = useSetAtom(updateTodoTextAtom)
  const clearCompletedSetter = useSetAtom(clearCompletedAtom)

  const createTodo = useCallback(
    (text: string) => {
      return createTodoSetter(text)
    },
    [createTodoSetter]
  )

  const toggleTodo = useCallback(
    (id: string) => {
      toggleTodoSetter(id)
    },
    [toggleTodoSetter]
  )

  const deleteTodo = useCallback(
    (id: string) => {
      deleteTodoSetter(id)
    },
    [deleteTodoSetter]
  )

  const updateTodoText = useCallback(
    (id: string, text: string) => {
      updateTodoTextSetter({ id, text })
    },
    [updateTodoTextSetter]
  )

  const clearCompleted = useCallback(() => {
    clearCompletedSetter()
  }, [clearCompletedSetter])

  return {
    todos,
    createTodo,
    toggleTodo,
    deleteTodo,
    updateTodoText,
    clearCompleted,
  }
}

export type { TodoItem } from '@/atoms/todos'
