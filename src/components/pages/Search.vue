<script setup>
import { computed, ref } from "vue";
import { useStreamsStore } from "../../store/streams";
import StreamCard from "../stream/StreamCard.vue";

const query = ref("");
const streamsStore = useStreamsStore();

const results = computed(() => {
  if (!query.value) return streamsStore.streams;
  return streamsStore.streams.filter((stream) =>
    stream.title.toLowerCase().includes(query.value.toLowerCase()),
  );
});
</script>

<template>
  <section class="space-y-5">
    <div class="rounded-[28px] border border-white/5 bg-white/5 p-6">
      <input
        v-model="query"
        type="search"
        placeholder="Найти стрим, категорию или ник"
        class="w-full bg-transparent text-lg font-semibold text-white placeholder-white/40 focus:outline-none"
      />
    </div>
    <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      <StreamCard v-for="stream in results" :key="stream.id" :stream="stream" />
      <p v-if="!results.length" class="text-white/50">Ничего не найдено 😢</p>
    </div>
  </section>
</template>

