# Лабораторная работа 6 — Vue.js Advanced

## Содержание

- [Advanced Vue](#advanced-vue)
- [VeeValidate](#veevalidate)
- [Routing](#routing)
- [State Management: Pinia](#state-management-pinia)

---

## Advanced Vue

**Папка:** `Advanced Vue/`

Todo-приложение на Vue 3 Composition API с интеграцией REST API и компонентом `<Popup>`.

**Реализовано:**
- Создание, отмечание выполненными и удаление задач
- Хранение данных в `localStorage` (работает оффлайн)
- Синхронизация с `https://jsonplaceholder.typicode.com` — каждое действие отправляет запрос к API
- Компонент `<Popup>` на основе Vue `<Teleport>` — диалог подтверждения удаления

![Advanced Vue — Todo List](image-1.png)

**Запуск:**

```bash
cd "Advanced Vue"
npm install
npm run dev
```

---

## VeeValidate

**Папка:** `VeeValidate/`

Форма регистрации с валидацией через библиотеку `vee-validate` + `yup`.

**Реализовано:**
1. Поля **email** (корректный адрес) и **password** (мин. 8 символов) — кнопка неактивна при ошибках
2. Красная рамка на невалидном поле, зелёная — на корректном, без рамки — на пустом
3. Флажок **"I agree with license agreement"** — без него регистрация невозможна
4. Критерии пароля: длина ≥ 8, цифры, буквы нижнего регистра, верхнего регистра, спецсимволы
5. Список критериев рядом с полем пароля — каждый подсвечивается зелёным/красным в реальном времени

![VeeValidate — форма регистрации](image.png)

**Запуск:**

```bash
cd VeeValidate
npm install
npm run dev
```

Открыть: [http://localhost:5173](http://localhost:5173)

---

## Routing

**Папка:** `Routing/`

Todo-приложение с навигацией через Vue Router 4 и хранением в `localStorage`.

**Реализовано:**
1. Список задач — `/`
2. Форма добавления задачи — `/add` (ID присваивается последовательно: 1, 2, 3…)
3. Страница конкретной задачи — `/task/:id`
4. Удаление по URL — `/task/:id/delete` → сообщение "Task deleted"
5. Смена статуса по URL — `/task/:id/complete` → сообщение "Task status has been changed"
6. Страница «О нас» — `/about`

![Routing — Todo List с Vue Router](image-2.png)

**Запуск:**

```bash
cd Routing
npm install
npm run dev
```

Открыть: [http://localhost:5173](http://localhost:5173)

---

## State Management: Pinia

**Папка:** `State management Pinia/`

Модификация проекта Routing: весь стейт перенесён в **Pinia Store**, изменения проходят через **Pinia Actions**.

**Реализовано:**
- `useTodoStore` — хранит массив `todos` в Pinia State
- Actions: `addTodo`, `deleteTodo`, `toggleTodo`, `getTodo`
- Автоматическая синхронизация с `localStorage` внутри store
- Те же маршруты, что и в Routing

**Структура store (`src/stores/todoStore.js`):**

```js
defineStore('todos', () => {
  const todos = ref([...])   // State

  function addTodo(title) {} // Action
  function deleteTodo(id) {} // Action
  function toggleTodo(id) {} // Action
})
```

**Запуск:**

```bash
cd "State management Pinia"
npm install
npm run dev
```

Открыть: [http://localhost:5173](http://localhost:5173)
