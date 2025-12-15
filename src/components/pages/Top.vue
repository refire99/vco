<script setup>
import { ref, onMounted } from "vue";
import { useStreamsStore } from "../../store/streams";
import StreamCard from "../stream/StreamCard.vue";

const streamsStore = useStreamsStore();
const sort = ref("popular");

onMounted(() => {
  if (!streamsStore.streams.length) {
    streamsStore.fetchStreams();
  }
});
</script>

<template>
  <section class="space-y-6">
    <header class="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p class="text-sm text-brand">Глобальный рейтинг</p>
        <h1 class="text-3xl font-bold">Топ стримов</h1>
      </div>
      <select
        v-model="sort"
        class="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white"
      >
        <option value="popular">Самые популярные</option>
        <option value="new">Новые</option>
        <option value="category">По категориям</option>
      </select>
    </header>
    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <StreamCard v-for="stream in streamsStore.streams" :key="stream.id" :stream="stream" />
    </div>
  </section>
</template>

