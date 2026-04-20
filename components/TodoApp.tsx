'use client';

import { useState, useEffect, useCallback } from 'react';
import { Todo, FilterType } from '@/types';
import TodoInput from '@/components/TodoInput';
import TodoItem from '@/components/TodoItem';
import TodoFilter from '@/components/TodoFilter';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem('todos');
      if (stored) {
        const parsed = JSON.parse(stored) as Todo[];
        setTodos(parsed);
      }
    } catch {
      // ignore parse errors
    }
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos, isHydrated]);

  const addTodo = useCallback((text: string) => {
    const newTodo: Todo = {
      id: generateId(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }, []);

  const toggleTodo = useCallback((id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }, []);

  const deleteTodo = useCallback((id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }, []);

  const editTodo = useCallback((id: string, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText } : todo
      )
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  }, []);

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  if (!isHydrated) {
    return (
      <div className="mx-auto max-w-lg px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 rounded bg-gray-200" />
          <div className="h-12 rounded bg-gray-200" />
          <div className="space-y-2">
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
            <div className="h-12 rounded bg-gray-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          <span className="text-blue-600">✓</span> Todo App
        </h1>
        <p className="mt-1 text-sm text-gray-500">Stay organized, get things done</p>
      </div>

      <div className="space-y-6">
        <TodoInput onAdd={addTodo} />

        <div className="flex items-center justify-between">
          <TodoFilter currentFilter={filter} onFilterChange={setFilter} counts={counts} />
          {counts.completed > 0 && (
            <button
              onClick={clearCompleted}
              className="text-xs text-gray-400 transition-colors hover:text-red-500"
            >
              Clear completed
            </button>
          )}
        </div>

        {filteredTodos.length === 0 ? (
          <div className="rounded-lg border-2 border-dashed border-gray-200 py-12 text-center">
            <div className="text-4xl">📝</div>
            <p className="mt-2 text-sm text-gray-400">
              {filter === 'all'
                ? 'No todos yet. Add one above!'
                : filter === 'active'
                ? 'No active todos. Great job!'
                : 'No completed todos yet.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {filteredTodos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={editTodo}
              />
            ))}
          </ul>
        )}

        {todos.length > 0 && (
          <div className="text-center text-xs text-gray-400">
            {counts.active} item{counts.active !== 1 ? 's' : ''} remaining · Double-click to edit
          </div>
        )}
      </div>
    </div>
  );
}
