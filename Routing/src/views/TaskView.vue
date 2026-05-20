<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const STORAGE_KEY = 'routing-todos'
const route = useRoute()
const todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
const todo = computed(() => todos.find(t => t.id === Number(route.params.id)) ?? null)
</script>

<template>
  <div>
    <div v-if="todo" class="task-card">
      <div class="task-meta">
        <span class="task-id">Задача #{{ todo.id }}</span>
        <span class="status-badge" :class="todo.completed ? 'done-badge' : 'pending-badge'">
          {{ todo.completed ? 'Выполнена' : 'В процессе' }}
        </span>
      </div>
      <h2 class="task-title">{{ todo.title }}</h2>
      <div class="task-actions">
        <RouterLink to="/" class="btn btn-back">← К списку</RouterLink>
        <RouterLink :to="`/task/${todo.id}/complete`" class="btn btn-toggle">
          {{ todo.completed ? 'Отменить выполнение' : 'Отметить выполненной' }}
        </RouterLink>
        <RouterLink :to="`/task/${todo.id}/delete`" class="btn btn-del">Удалить</RouterLink>
      </div>
    </div>

    <div v-else class="not-found">
      <p>Задача не найдена.</p>
      <RouterLink to="/" class="btn btn-back">← К списку</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.task-card {
  background: #fff;
  border: 1px solid #e0e7ff;
  border-radius: 14px;
  padding: 2rem;
  box-shadow: 0 2px 12px rgba(99, 102, 241, 0.08);
}
.task-meta {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.task-id { font-size: 0.8rem; color: #a78bfa; font-weight: 600; }
.status-badge {
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
}
.done-badge    { background: #dcfce7; color: #16a34a; }
.pending-badge { background: #ede9fe; color: #7c3aed; }

.task-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 1.75rem;
  line-height: 1.5;
}

.task-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; }
.btn {
  padding: 0.6rem 1.1rem;
  border-radius: 9px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background 0.15s, opacity 0.15s;
  display: inline-block;
  text-align: center;
}
.btn-back   { background: #f1f5f9; color: #475569; }
.btn-back:hover { background: #e2e8f0; }
.btn-toggle { background: #ede9fe; color: #6d28d9; }
.btn-toggle:hover { background: #ddd6fe; }
.btn-del    { background: #fee2e2; color: #dc2626; }
.btn-del:hover    { background: #fecaca; }

.not-found {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem;
  color: #94a3b8;
  text-align: center;
}
</style>
