<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const STORAGE_KEY = 'routing-todos'
const todos = ref([])

onMounted(() => {
  todos.value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
})
</script>

<template>
  <div>
    <div class="page-header">
      <h2 class="page-title">Все задачи</h2>
      <span v-if="todos.length" class="badge">{{ todos.length }}</span>
    </div>

    <div v-if="!todos.length" class="empty-state">
      <svg viewBox="0 0 48 48" fill="none" width="44" height="44">
        <rect x="8" y="10" width="32" height="32" rx="5" stroke="#c4b5fd" stroke-width="2"/>
        <path d="M16 20h16M16 27h10" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <p>Задач пока нет.</p>
      <RouterLink to="/add" class="btn-add-first">Добавить первую</RouterLink>
    </div>

    <div v-else class="todo-list">
      <div
        v-for="todo in todos"
        :key="todo.id"
        class="todo-item"
        :class="{ done: todo.completed }"
      >
        <span class="todo-id">#{{ todo.id }}</span>
        <RouterLink :to="`/task/${todo.id}`" class="todo-title">{{ todo.title }}</RouterLink>
        <span class="status-badge" :class="todo.completed ? 'done-badge' : 'pending-badge'">
          {{ todo.completed ? 'Готово' : 'В процессе' }}
        </span>
        <div class="actions">
          <RouterLink :to="`/task/${todo.id}/complete`" class="btn-icon btn-check" title="Изменить статус">
            <svg viewBox="0 0 20 20" fill="none" width="15" height="15">
              <path d="M4 10l4 4 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </RouterLink>
          <RouterLink :to="`/task/${todo.id}/delete`" class="btn-icon btn-del" title="Удалить">
            <svg viewBox="0 0 20 20" fill="none" width="14" height="14">
              <path d="M4 6h12M8 6V4h4v2M6 6l1 10h6l1-10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}
.page-title { font-size: 1.2rem; font-weight: 700; color: #1e1b4b; }
.badge {
  background: #ede9fe;
  color: #6d28d9;
  border-radius: 20px;
  padding: 0.15rem 0.6rem;
  font-size: 0.78rem;
  font-weight: 600;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 4rem 1rem;
  color: #94a3b8;
  text-align: center;
  font-size: 0.95rem;
}
.btn-add-first {
  padding: 0.55rem 1.25rem;
  background: #7c3aed;
  color: #fff;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background 0.2s;
}
.btn-add-first:hover { background: #6d28d9; }

.todo-list {
  background: #fff;
  border: 1px solid #e0e7ff;
  border-radius: 14px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(99, 102, 241, 0.08);
}
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid #ede9fe;
  transition: background 0.15s;
}
.todo-item:last-child { border-bottom: none; }
.todo-item:hover { background: #faf5ff; }

.todo-id {
  font-size: 0.75rem;
  color: #a78bfa;
  font-weight: 600;
  min-width: 2.2rem;
  flex-shrink: 0;
}
.todo-title {
  flex: 1;
  font-size: 0.93rem;
  color: #1e293b;
  word-break: break-word;
  transition: color 0.15s;
}
.todo-title:hover { color: #7c3aed; }
.todo-item.done .todo-title {
  text-decoration: line-through;
  color: #a78bfa;
  opacity: 0.75;
}

.status-badge {
  font-size: 0.72rem;
  font-weight: 600;
  padding: 0.18rem 0.55rem;
  border-radius: 20px;
  flex-shrink: 0;
}
.done-badge    { background: #dcfce7; color: #16a34a; }
.pending-badge { background: #ede9fe; color: #7c3aed; }

.actions { display: flex; gap: 0.3rem; flex-shrink: 0; }
.btn-icon {
  width: 29px;
  height: 29px;
  border-radius: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, color 0.15s;
}
.btn-check { color: #7c3aed; }
.btn-check:hover { background: #ede9fe; }
.btn-del   { color: #f87171; }
.btn-del:hover   { background: #fee2e2; color: #dc2626; }
</style>
