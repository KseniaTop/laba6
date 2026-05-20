<script setup>
import { onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'

const STORAGE_KEY = 'routing-todos'
const route = useRoute()

onMounted(() => {
  const todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
  const id = Number(route.params.id)
  const filtered = todos.filter(t => t.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
})
</script>

<template>
  <div class="action-view">
    <div class="action-card">
      <div class="action-icon icon-del">
        <svg viewBox="0 0 24 24" fill="none" width="28" height="28">
          <polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M10 11v6M14 11v6M9 6V4h6v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h2 class="action-msg">Task deleted</h2>
      <RouterLink to="/" class="btn-back">← К списку</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.action-view {
  display: flex;
  justify-content: center;
  padding-top: 2rem;
}
.action-card {
  background: #fff;
  border: 1px solid #e0e7ff;
  border-radius: 16px;
  padding: 2.5rem 2rem;
  text-align: center;
  box-shadow: 0 2px 12px rgba(99, 102, 241, 0.08);
  width: min(380px, 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.action-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}
.icon-del { background: #fef2f2; border: 2px solid #fca5a5; color: #dc2626; }
.action-msg { font-size: 1.15rem; font-weight: 700; color: #1e293b; }
.btn-back {
  margin-top: 0.5rem;
  padding: 0.6rem 1.4rem;
  background: #f1f5f9;
  color: #475569;
  border-radius: 9px;
  font-size: 0.875rem;
  font-weight: 600;
  transition: background 0.15s;
}
.btn-back:hover { background: #e2e8f0; }
</style>
