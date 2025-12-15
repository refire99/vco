<script setup>
const props = defineProps({
  open: Boolean,
  title: String,
});
const emit = defineEmits(["close"]);
</script>

<template>
  <transition name="fade">
    <div
      v-if="props.open"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
      @click.self="emit('close')"
    >
      <div class="glass-panel w-full max-w-lg p-6 shadow-2xl">
        <header class="mb-4 flex items-center justify-between">
          <h3 class="text-lg font-semibold">{{ props.title }}</h3>
          <button
            aria-label="Закрыть"
            class="text-white/70 transition hover:text-white"
            @click="emit('close')"
          >
            ✕
          </button>
        </header>
        <slot />
      </div>
    </div>
  </transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.24s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

