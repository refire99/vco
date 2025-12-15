<script setup>
import { formatViewers } from "../../utils/format";

defineProps({
  stream: Object,
});
</script>

<template>
  <RouterLink
    :to="`/watch/${stream.id}`"
    class="group flex flex-col gap-3 rounded-[28px] border border-white/5 bg-surface-100/80 p-3 transition hover:-translate-y-1 hover:bg-surface-200/60"
  >
  <div class="relative">
    <img
      :src="stream.thumbnailUrl"
      :alt="stream.title"
      class="h-48 w-full rounded-3xl object-cover"
      loading="lazy"
    />
    <button
      class="absolute inset-0 hidden items-center justify-center rounded-3xl bg-black/40 text-lg font-semibold text-white transition group-hover:flex"
    >
      Смотреть
    </button>
    <span
      class="absolute left-3 top-3 rounded-full bg-red-500/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white"
    >
      {{ stream.isLive ? "Live" : "VOD" }}
    </span>
  </div>
  <div class="space-y-1 text-sm">
    <p class="text-xs uppercase tracking-wide text-brand">{{ stream.category }}</p>
    <h3 class="text-base font-semibold">{{ stream.title }}</h3>
    <div class="flex items-center gap-2 text-white/60">
      <img
        :src="stream.streamer.avatarUrl"
        :alt="stream.streamer.nickname"
        class="h-8 w-8 rounded-full object-cover"
      />
      <span>{{ stream.streamer.nickname }}</span>
      <span class="ml-auto rounded-full bg-white/10 px-2 py-0.5 text-xs">
        {{ formatViewers(stream.viewers) }} зрителей
      </span>
    </div>
  </div>
  </RouterLink>
</template>

