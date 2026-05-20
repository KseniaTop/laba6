<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'

const STORAGE_KEY = 'routing-todos'
const router = useRouter()
const title = ref('')

function addTodo() {
  const text = title.value.trim()
  if (!text) return
  const todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  const nextId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1
  todos.push({ id: nextId, title: text, completed: false })
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  router.push('/')
}
</script>

<template>
  <div class="add-view">
    <h2 class="page-title">Новая задача</h2>
    <div class="card">
      <form @submit.prevent="addTodo">
        <label class="label">Текст задачи</label>
        <input
          v-model="title"
          type="text"
          class="task-input"
          placeholder="Введите текст задачи…"
          maxlength="200"
          autofocus
        />
        <div class="form-actions">
          <RouterLink to="/" class="btn-cancel">Отмена</RouterLink>
          <button type="submit" class="btn-add" :disabled="!title.trim()">Добавить</button>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page-title { font-size: 1.2rem; font-weight: 700; color: #1e1b4b; margin-bottom: 1.25rem; }
.card {
  background: #fff;
  border: 1px solid #e0e7ff;
  border-radius: 14px;
  padding: 1.75rem;
  box-shadow: 0 2px 12px rgba(99, 102, 241, 0.08);
}
.label {
  display: block;
  font-size: 0.78rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 0.5rem;
}
.task-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1.5px solid #c7d2fe;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #1e293b;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #fafafa;
}
.task-input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
  background: #fff;
}
.form-actions {
  display: flex;
  gap: 0.75rem;
  margin-top: 1.25rem;
}
.btn-cancel {
  flex: 1;
  padding: 0.7rem;
  text-align: center;
  background: transparent;
  border: 1.5px solid #cbd5e1;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #64748b;
  transition: background 0.15s;
}
.btn-cancel:hover { background: #f8fafc; }
.btn-add {
  flex: 1;
  padding: 0.7rem;
  background: #7c3aed;
  color: #fff;
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 600;
  transition: background 0.2s, opacity 0.2s;
}
.btn-add:hover:not(:disabled) { background: #6d28d9; }
.btn-add:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
