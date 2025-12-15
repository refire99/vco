<script setup>
defineProps({
  message: Object,
});
</script>

<template>
  <article
    class="rounded-2xl px-3 py-2 text-sm"
    :class="message.paid ? 'bg-brand/10 border border-brand/50' : 'bg-white/5'"
  >
    <header class="flex items-center gap-2 text-xs text-white/60">
      <img
        :src="message.avatarUrl"
        :alt="message.username"
        class="h-6 w-6 rounded-full object-cover"
        loading="lazy"
      />
      <span class="font-semibold text-white">{{ message.username }}</span>
      <span v-if="message.role !== 'viewer'" class="rounded-full bg-white/10 px-2 py-0.5">
        {{ message.role }}
      </span>
      <time :datetime="String(message.timestamp)" class="text-white/40">
        {{ new Date(message.timestamp).toLocaleTimeString() }}
      </time>
    </header>
    <p class="mt-1 text-white/80">
      {{ message.text }}
    </p>
  </article>
</template>

