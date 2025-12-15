<script setup>
defineProps({
  streamers: Array,
});
</script>

<template>
  <section class="space-y-3">
  <header class="flex items-center justify-between">
    <h3 class="text-lg font-semibold">Топ стримеров</h3>
    <RouterLink class="text-sm text-brand hover:text-brand-light" to="/top">
      Показать все
    </RouterLink>
  </header>
  <div class="flex gap-4 overflow-x-auto pb-2">
    <article
      v-for="streamer in streamers"
      :key="streamer.id"
      class="min-w-[180px] rounded-3xl border border-white/5 bg-surface-200/70 p-4 shadow"
    >
      <div class="flex items-center gap-3">
        <img
          :src="streamer.avatarUrl"
          :alt="streamer.nickname"
          class="h-12 w-12 rounded-full object-cover"
          loading="lazy"
        />
        <div>
          <p class="font-semibold">{{ streamer.nickname }}</p>
          <p class="text-xs text-white/50">
            {{ streamer.followers.toLocaleString("ru-RU") }} подписчиков
          </p>
        </div>
      </div>
      <RouterLink
        :to="`/u/${streamer.nickname}`"
        class="mt-4 inline-flex items-center text-sm text-brand hover:text-brand-light"
      >
        Профиль →
      </RouterLink>
    </article>
  </div>
  </section>
</template>

