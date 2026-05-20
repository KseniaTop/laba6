<template>
  <div>
    <h2 class="page-title">О нас</h2>
    <div class="about-card">
      <p>Приложение для управления задачами, созданное в рамках лабораторной работы по State Management с Pinia.</p>
      <p class="tech-title">Используемые технологии:</p>
      <ul class="tech-list">
        <li>Vue 3 (Composition API)</li>
        <li>Vue Router 4</li>
        <li>Pinia (State Management)</li>
        <li>LocalStorage (persistence)</li>
        <li>Vite</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.page-title { font-size: 1.2rem; font-weight: 700; color: #1e1b4b; margin-bottom: 1.25rem; }
.about-card {
  background: #fff; border: 1px solid #e0e7ff; border-radius: 14px;
  padding: 2rem; box-shadow: 0 2px 12px rgba(99, 102, 241, 0.08);
  display: flex; flex-direction: column; gap: 1rem;
  font-size: 0.95rem; color: #475569; line-height: 1.6;
}
.tech-title { font-weight: 600; color: #1e293b; }
.tech-list { list-style: none; display: flex; flex-direction: column; gap: 0.4rem; padding-left: 0.5rem; }
.tech-list li::before { content: '→ '; color: #7c3aed; font-weight: 700; }
</style>
