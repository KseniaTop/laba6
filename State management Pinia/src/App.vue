<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <div class="header-inner">
      <RouterLink to="/" class="brand">
        <div class="brand-icon">
          <svg viewBox="0 0 20 20" fill="none" width="16" height="16">
            <path d="M4 10l4 4 8-8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <span>ToDo + Pinia</span>
      </RouterLink>
      <nav class="nav">
        <RouterLink to="/" class="nav-link">Задачи</RouterLink>
        <RouterLink to="/add" class="nav-link">+ Добавить</RouterLink>
        <RouterLink to="/about" class="nav-link">О нас</RouterLink>
      </nav>
    </div>
  </header>
  <main class="app-main">
    <RouterView />
  </main>
</template>

<style scoped>
.app-header {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  color: #fff;
  padding: 0.75rem 2rem;
  box-shadow: 0 2px 12px rgba(49, 46, 129, 0.35);
}
.header-inner {
  max-width: 800px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 2rem;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  color: #fff;
  font-weight: 700;
  font-size: 1rem;
  flex-shrink: 0;
}
.brand-icon {
  width: 30px;
  height: 30px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.18);
  border: 1.5px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
}
.nav { display: flex; gap: 0.2rem; margin-left: auto; }
.nav-link {
  padding: 0.4rem 0.85rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  transition: background 0.15s, color 0.15s;
}
.nav-link:hover { background: rgba(255, 255, 255, 0.12); color: #fff; }
.nav-link.router-link-exact-active { background: rgba(255, 255, 255, 0.2); color: #fff; }
.app-main {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1.5rem;
}
</style>
