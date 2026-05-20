<script setup>
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({ modelValue: { type: Boolean, required: true } })
const emit = defineEmits(['update:modelValue'])

function onKeydown(e) {
  if (e.key === 'Escape' && props.modelValue) emit('update:modelValue', false)
}
onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="popup-fade">
      <div
        v-if="modelValue"
        class="overlay"
        @click.self="emit('update:modelValue', false)"
      >
        <div class="box" role="dialog" aria-modal="true">
          <slot />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  background: rgba(30, 27, 75, 0.45);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.box {
  background: #fff;
  border-radius: 20px;
  padding: 2.25rem 2rem;
  width: min(420px, 100%);
  box-shadow: 0 24px 64px rgba(49, 46, 129, 0.2);
  border: 1px solid #ede9fe;
}
</style>

<style>
.popup-fade-enter-active,
.popup-fade-leave-active {
  transition: opacity 0.2s ease;
}
.popup-fade-enter-from,
.popup-fade-leave-to {
  opacity: 0;
}
</style>
