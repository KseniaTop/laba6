<script setup>
import { ref, computed } from 'vue'
import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'

const schema = yup.object({
  email: yup.string()
    .required()
    .email(),
  password: yup.string()
    .required()
    .min(8)
    .matches(/[0-9]/)
    .matches(/[a-z]/)
    .matches(/[A-Z]/)
    .matches(/[^a-zA-Z0-9]/),
})

const { meta } = useForm({ validationSchema: schema })
const { value: email, meta: emailMeta } = useField('email')
const { value: password, meta: passwordMeta } = useField('password')

const agreed = ref(false)
const submitted = ref(false)

const criteria = computed(() => [
  { label: 'Длина не менее 8',        met: (password.value?.length ?? 0) >= 8 },
  { label: 'Цифры',                   met: /[0-9]/.test(password.value ?? '') },
  { label: 'Буквы нижнего регистра',  met: /[a-z]/.test(password.value ?? '') },
  { label: 'Буквы верхнего регистра', met: /[A-Z]/.test(password.value ?? '') },
  { label: 'Спецсимволы',             met: /[^a-zA-Z0-9]/.test(password.value ?? '') },
])

const isValid = computed(() => meta.value.valid && agreed.value)

function fieldClass(m) {
  if (!m.dirty) return ''
  return m.valid ? 'valid' : 'invalid'
}

function criteriaClass(met) {
  if (!passwordMeta.dirty) return 'neutral'
  return met ? 'met' : 'unmet'
}

function onSubmit() {
  if (!isValid.value) return
  submitted.value = true
}
</script>

<template>
  <div class="page">
    <div class="card">
      <div class="card-header">
        <div class="logo">
          <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
            <path d="M20 7L9 18l-5-5" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h1>Регистрация</h1>
        <p class="subtitle">Создайте новый аккаунт</p>
      </div>

      <div v-if="submitted" class="success">
        <div class="success-icon">
          <svg viewBox="0 0 24 24" fill="none" width="32" height="32">
            <path d="M20 7L9 18l-5-5" stroke="#16a34a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <p class="success-msg">Регистрация прошла успешно!</p>
        <button class="btn-back" @click="submitted = false">Назад</button>
      </div>

      <form v-else @submit.prevent="onSubmit" novalidate>
        <div class="field">
          <label class="label">Email</label>
          <input
            v-model="email"
            type="email"
            class="input"
            :class="fieldClass(emailMeta)"
            placeholder="example@mail.com"
          />
        </div>

        <div class="field">
          <label class="label">Пароль</label>
          <input
            v-model="password"
            type="password"
            class="input"
            :class="fieldClass(passwordMeta)"
            placeholder="Введите пароль"
          />
          <ul class="criteria">
            <li
              v-for="c in criteria"
              :key="c.label"
              :class="['crit', criteriaClass(c.met)]"
            >
              <span class="dot" />
              {{ c.label }}
            </li>
          </ul>
        </div>

        <label class="agree">
          <input type="checkbox" v-model="agreed" />
          <span>I agree with license agreement</span>
        </label>

        <button type="submit" class="btn-submit" :disabled="!isValid">
          Зарегистрироваться
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
}

.card {
  width: min(460px, 100%);
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 8px 40px rgba(49, 46, 129, 0.14);
  border: 1px solid #ede9fe;
  overflow: hidden;
}

.card-header {
  background: linear-gradient(135deg, #1e1b4b 0%, #312e81 100%);
  padding: 2rem;
  text-align: center;
  color: #fff;
}

.logo {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
  border: 2px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1rem;
}

h1 { font-size: 1.4rem; font-weight: 700; margin-bottom: 0.2rem; }
.subtitle { font-size: 0.83rem; color: rgba(255, 255, 255, 0.6); }

form {
  padding: 1.75rem 2rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field { display: flex; flex-direction: column; gap: 0.4rem; }

.label {
  font-size: 0.78rem;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.input {
  padding: 0.7rem 1rem;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #1e293b;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
  background: #fafafa;
}
.input:focus {
  border-color: #7c3aed;
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.1);
  background: #fff;
}
.input.valid {
  border-color: #22c55e;
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.08);
}
.input.invalid {
  border-color: #ef4444;
  box-shadow: 0 0 0 2px rgba(239, 68, 68, 0.08);
}

.criteria {
  list-style: none;
  padding: 0.65rem 0.9rem;
  background: #faf5ff;
  border-radius: 8px;
  border: 1px solid #ede9fe;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.crit {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  font-weight: 500;
  transition: color 0.2s;
}

.dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  transition: background 0.2s;
}

.crit.neutral { color: #94a3b8; }
.crit.neutral .dot { background: #cbd5e1; }
.crit.met     { color: #16a34a; }
.crit.met .dot     { background: #22c55e; }
.crit.unmet   { color: #dc2626; }
.crit.unmet .dot   { background: #ef4444; }

.agree {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  font-size: 0.875rem;
  color: #475569;
  cursor: pointer;
}
.agree input {
  accent-color: #7c3aed;
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.btn-submit {
  padding: 0.8rem;
  background: #7c3aed;
  color: #fff;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  transition: background 0.2s, opacity 0.2s;
  letter-spacing: 0.01em;
}
.btn-submit:hover:not(:disabled) { background: #6d28d9; }
.btn-submit:disabled { opacity: 0.45; cursor: not-allowed; }

.success {
  padding: 3rem 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.9rem;
  text-align: center;
}
.success-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: #f0fdf4;
  border: 2px solid #bbf7d0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.success-msg { font-size: 1.05rem; font-weight: 600; color: #166534; }
.btn-back {
  margin-top: 0.5rem;
  padding: 0.55rem 1.4rem;
  background: transparent;
  border: 1.5px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.875rem;
  color: #64748b;
  transition: background 0.15s;
}
.btn-back:hover { background: #f8fafc; }
</style>
