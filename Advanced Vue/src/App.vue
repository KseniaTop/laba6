<script setup>
import { ref, computed, onMounted } from 'vue'
import Popup from './components/Popup.vue'
import TodoItem from './components/TodoItem.vue'

const STORAGE_KEY = 'laba6-advanced-vue-todos'
const API = 'https://jsonplaceholder.typicode.com'
const USER_ID = 1

const todos = ref([])
const newTask = ref('')
const isAdding = ref(false)
const showConfirm = ref(false)
const pendingDelete = ref(null)

const total = computed(() => todos.value.length)
const doneCount = computed(() => todos.value.filter(t => t.completed).length)

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
}

onMounted(async () => {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    todos.value = JSON.parse(stored)
    return
  }
  try {
    const res = await fetch(`${API}/todos?userId=${USER_ID}&_limit=5`)
    if (!res.ok) throw new Error()
    const data = await res.json()
    todos.value = data.map(({ id, title, completed }) => ({ id, title, completed }))
    persist()
  } catch {
    // сеть недоступна — начинаем с пустого списка
  }
})

async function addTodo() {
  const title = newTask.value.trim()
  if (!title || isAdding.value) return
  isAdding.value = true
  try {
    const res = await fetch(`${API}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, completed: false, userId: USER_ID }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    todos.value.unshift({ id: Date.now(), title, completed: false })
    persist()
    newTask.value = ''
  } catch (e) {
    alert(`Не удалось добавить задачу: ${e.message}`)
  } finally {
    isAdding.value = false
  }
}

async function toggleTodo(todo) {
  // для локально созданных задач используем id=1 при обращении к fake API
  const apiId = todo.id <= 200 ? todo.id : 1
  try {
    const res = await fetch(`${API}/todos/${apiId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !todo.completed }),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    todo.completed = !todo.completed
    persist()
  } catch (e) {
    alert(`Не удалось обновить задачу: ${e.message}`)
  }
}

function askDelete(todo) {
  pendingDelete.value = todo
  showConfirm.value = true
}

async function confirmDelete() {
  const todo = pendingDelete.value
  showConfirm.value = false
  const apiId = todo.id <= 200 ? todo.id : 1
  try {
    const res = await fetch(`${API}/todos/${apiId}`, { method: 'DELETE' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    todos.value = todos.value.filter(t => t.id !== todo.id)
    persist()
  } catch (e) {
    alert(`Не удалось удалить задачу: ${e.message}`)
  } finally {
    pendingDelete.value = null
  }
}

function cancelDelete() {
  showConfirm.value = false
  pendingDelete.value = null
}
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <div class="header-logo">
        <svg viewBox="0 0 20 20" fill="none" width="18" height="18">
          <path d="M4 10l4 4 8-8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="header-text">
        <span class="header-title">ToDo List</span>
        <span class="header-sub">Управление задачами</span>
      </div>
      <span v-if="total" class="header-stats">
        {{ doneCount }}&thinsp;из&thinsp;{{ total }}
      </span>
    </div>
  </header>

  <main class="app-main">
    <label class="form-label">Новая задача</label>
    <div class="add-form">
      <input
        v-model="newTask"
        class="task-input"
        type="text"
        placeholder="Введите текст задачи…"
        maxlength="200"
        :disabled="isAdding"
        @keydown.enter="addTodo"
      />
      <button
        class="btn-add"
        @click="addTodo"
        :disabled="isAdding || !newTask.trim()"
      >
        {{ isAdding ? '…' : '+ Добавить' }}
      </button>
    </div>

    <div class="todo-list" v-if="todos.length">
      <div class="list-progress">
        <div class="list-progress-fill" :style="{ width: total ? (doneCount / total * 100) + '%' : '0%' }" />
      </div>
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="toggleTodo"
        @delete="askDelete"
      />
    </div>
    <div v-else class="empty-state">
      <svg viewBox="0 0 48 48" fill="none" width="48" height="48" class="empty-icon">
        <rect x="8" y="10" width="32" height="32" rx="5" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M16 20h16M16 27h10" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <p>Задач пока нет. Добавьте первую!</p>
    </div>
  </main>

  <Popup v-model="showConfirm">
    <div class="confirm-icon">
      <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
        <path d="M12 9v4M12 17h.01" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      </svg>
    </div>
    <h2 class="confirm-title">Удалить задачу?</h2>
    <p class="confirm-sub">Это действие нельзя отменить.</p>
    <div class="confirm-btns">
      <button class="btn-cancel" @click="cancelDelete">Отмена</button>
      <button class="btn-confirm" @click="confirmDelete">Удалить</button>
    </div>
  </Popup>
</template>

<style scoped>
/* ─── Header ─────────────────────────────────────────────────────────────── */
.app-header {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  color: #fff;
  padding: 1rem 2rem;
  box-shadow: 0 2px 12px rgba(49, 46, 129, 0.35);
}
.header-inner {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
.header-logo {
  width: 2.1rem;
  height: 2.1rem;
  background: rgba(255,255,255,0.18);
  border: 1.5px solid rgba(255,255,255,0.3);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.header-text {
  display: flex;
  flex-direction: column;
  gap: 0.05rem;
}
.header-title {
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.2;
}
.header-sub {
  font-size: 0.72rem;
  color: rgba(255,255,255,0.55);
  letter-spacing: 0.02em;
}
.header-stats {
  margin-left: auto;
  font-size: 0.8rem;
  background: rgba(255,255,255,0.15);
  border: 1px solid rgba(255,255,255,0.2);
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  color: #e0e7ff;
  font-weight: 500;
}

/* ─── Main ───────────────────────────────────────────────────────────────── */
.app-main {
  max-width: 720px;
  margin: 2.5rem auto;
  padding: 0 1.5rem;
}

/* ─── Add form ───────────────────────────────────────────────────────────── */
.form-label {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.5rem;
}
.add-form {
  display: flex;
  gap: 0;
  margin-bottom: 2rem;
  background: #fff;
  border: 1.5px solid #c7d2fe;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 1px 4px rgba(99,102,241,0.08);
  transition: border-color 0.2s, box-shadow 0.2s;
}
.add-form:focus-within {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124,58,237,0.12);
}
.task-input {
  flex: 1;
  padding: 0.75rem 1.1rem;
  border: none;
  font-size: 0.95rem;
  color: #1e293b;
  background: transparent;
  outline: none;
}
.task-input::placeholder { color: #a5b4fc; }
.task-input:disabled { opacity: 0.6; }
.btn-add {
  padding: 0.75rem 1.4rem;
  background: #7c3aed;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 600;
  border-left: 1.5px solid #c7d2fe;
  transition: background 0.2s, opacity 0.2s;
  white-space: nowrap;
  letter-spacing: 0.01em;
}
.btn-add:hover:not(:disabled) { background: #6d28d9; }
.btn-add:disabled { opacity: 0.45; cursor: not-allowed; }

/* ─── List ───────────────────────────────────────────────────────────────── */
.todo-list {
  background: #fff;
  border: 1px solid #e0e7ff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(99,102,241,0.08);
}
.list-progress {
  height: 3px;
  background: #e0e7ff;
}
.list-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #7c3aed, #a78bfa);
  transition: width 0.4s ease;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 3.5rem 1rem;
  color: #94a3b8;
  font-size: 0.95rem;
}
.empty-icon { opacity: 0.5; }

/* ─── Confirm popup content ──────────────────────────────────────────────── */
.confirm-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #fef2f2;
  border: 2px solid #fca5a5;
  color: #dc2626;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.25rem;
}
.confirm-title {
  font-size: 1.35rem;
  font-weight: 700;
  text-align: center;
  color: #1e293b;
  margin-bottom: 0.4rem;
}
.confirm-sub {
  text-align: center;
  color: #64748b;
  margin-bottom: 1.75rem;
  font-size: 0.9rem;
}
.confirm-btns {
  display: flex;
  gap: 0.75rem;
}
.btn-cancel {
  flex: 1;
  padding: 0.7rem;
  background: transparent;
  color: #64748b;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.2s, border-color 0.2s;
}
.btn-cancel:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}
.btn-confirm {
  flex: 1;
  padding: 0.7rem;
  background: #dc2626;
  color: #fff;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.2s;
}
.btn-confirm:hover { background: #b91c1c; }
</style>
