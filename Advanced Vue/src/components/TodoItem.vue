<script setup>
defineProps({ todo: { type: Object, required: true } })
defineEmits(['toggle', 'delete'])
</script>

<template>
  <div class="item" :class="{ done: todo.completed }">
    <label class="check-wrap" :title="todo.completed ? 'Отметить невыполненным' : 'Отметить выполненным'">
      <input type="checkbox" :checked="todo.completed" @change="$emit('toggle', todo)" />
      <span class="checkmark" />
    </label>
    <span class="title">{{ todo.title }}</span>
    <button class="btn-del" @click="$emit('delete', todo)" title="Удалить задачу">
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polyline points="3 6 5 6 21 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M10 11v6M14 11v6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M9 6V4h6v2" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
  </div>
</template>

<style scoped>
.item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.9rem 1.25rem;
  border-bottom: 1px solid #ede9fe;
  transition: background 0.15s;
}
.item:last-child { border-bottom: none; }
.item:hover { background: #faf5ff; }
.item.done { background: #fdfcff; }

/* Custom checkbox */
.check-wrap {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  flex-shrink: 0;
}
.check-wrap input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #c4b5fd;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, border-color 0.15s;
  background: #fff;
}
.check-wrap input:checked + .checkmark {
  background: #7c3aed;
  border-color: #7c3aed;
}
.check-wrap input:checked + .checkmark::after {
  content: '';
  width: 5px;
  height: 9px;
  border: 2px solid #fff;
  border-top: none;
  border-left: none;
  transform: rotate(45deg) translate(-1px, -1px);
  display: block;
}

.title {
  flex: 1;
  font-size: 0.95rem;
  color: #1e293b;
  transition: color 0.2s;
  word-break: break-word;
}
.done .title {
  text-decoration: line-through;
  color: #a78bfa;
  opacity: 0.7;
}

.btn-del {
  color: #f87171;
  background: transparent;
  padding: 0.35rem;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.15s, color 0.15s;
  flex-shrink: 0;
  opacity: 0.5;
}
.item:hover .btn-del { opacity: 1; }
.btn-del:hover {
  background: #fee2e2;
  color: #dc2626;
}
</style>
