import { defineStore } from 'pinia'
import { ref } from 'vue'

const STORAGE_KEY = 'pinia-todos'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'))

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
  }

  function addTodo(title) {
    const nextId = todos.value.length > 0
      ? Math.max(...todos.value.map(t => t.id)) + 1
      : 1
    todos.value.push({ id: nextId, title, completed: false })
    persist()
  }

  function deleteTodo(id) {
    todos.value = todos.value.filter(t => t.id !== id)
    persist()
  }

  function toggleTodo(id) {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      persist()
    }
  }

  function getTodo(id) {
    return todos.value.find(t => t.id === id) ?? null
  }

  return { todos, addTodo, deleteTodo, toggleTodo, getTodo }
})
