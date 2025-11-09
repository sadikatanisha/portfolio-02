import React, { useState, useCallback } from 'react'
import { useTodos } from '@/hooks/useTodos'
import { Check, X, Plus, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export const TodoList: React.FC = () => {
  const { todos, createTodo, toggleTodo, deleteTodo, clearCompleted } = useTodos()
  const [newTodoText, setNewTodoText] = useState('')
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all')

  const handleAddTodo = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault()
      if (newTodoText.trim()) {
        createTodo(newTodoText.trim())
        setNewTodoText('')
      }
    },
    [newTodoText, createTodo]
  )

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="w-full h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border">
        <h1 className="text-2xl font-bold text-black mb-4">Todo List</h1>
        
        {/* Add Todo Form */}
        <form onSubmit={handleAddTodo} className="flex gap-2">
          <input
            type="text"
            value={newTodoText}
            onChange={(e) => setNewTodoText(e.target.value)}
            placeholder="What needs to be done?"
            className="flex-1 px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-400 text-white rounded-lg border border-black hover:bg-blue-500 transition-colors flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </form>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 px-6 py-3 border-b border-border bg-gray-50">
        <button
          onClick={() => setFilter('all')}
          className={cn(
            'px-4 py-1.5 rounded-md text-sm font-medium transition-colors',
            filter === 'all'
              ? 'bg-white text-blue-500 border'
              : 'text-gray-600 hover:text-gray-900'
          )}
        >
          All ({todos.length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={cn(
            'px-4 py-1.5 rounded-md text-sm font-medium transition-colors',
            filter === 'active'
              ? 'bg-white text-blue-500 border'
              : 'text-gray-600 hover:text-gray-900'
          )}
        >
          Active ({activeCount})
        </button>
        <button
          onClick={() => setFilter('completed')}
          className={cn(
            'px-4 py-1.5 rounded-md text-sm font-medium transition-colors',
            filter === 'completed'
              ? 'bg-white text-blue-500 border'
              : 'text-gray-600 hover:text-gray-900'
          )}
        >
          Completed ({completedCount})
        </button>
      </div>

      {/* Todo List */}
      <div className="flex-1 overflow-y-auto px-6 py-4">
        {filteredTodos.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            {filter === 'all' && 'No todos yet. Add one to get started!'}
            {filter === 'active' && 'No active todos. Great job!'}
            {filter === 'completed' && 'No completed todos yet.'}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredTodos.map((todo) => (
              <div
                key={todo.id}
                className={cn(
                  'flex items-center gap-3 p-3 rounded-lg border border-border bg-white hover:shadow-sm transition-shadow group',
                  todo.completed && 'bg-gray-50'
                )}
              >
                <button
                  onClick={() => toggleTodo(todo.id)}
                  className={cn(
                    'shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-colors',
                    todo.completed
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-green-500'
                  )}
                >
                  {todo.completed && <Check className="w-4 h-4 text-white" />}
                </button>
                
                <span
                  className={cn(
                    'flex-1 text-base',
                    todo.completed
                      ? 'line-through text-gray-500'
                      : 'text-gray-900'
                  )}
                >
                  {todo.text}
                </span>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="shrink-0 p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors opacity-0 group-hover:opacity-100"
                  aria-label="Delete todo"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      {completedCount > 0 && (
        <div className="px-6 py-3 border-t border-border flex items-center justify-between bg-gray-50">
          <span className="text-sm text-gray-600">
            {activeCount} {activeCount === 1 ? 'item' : 'items'} left
          </span>
          <button
            onClick={clearCompleted}
            className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear completed
          </button>
        </div>
      )}
    </div>
  )
}
