<script setup>
  import { onMounted, onUnmounted, ref } from "vue";
  import { useStreamsStore } from "../../store/streams";
  import StreamCard from "../stream/StreamCard.vue";
  import SkeletonCard from "../ui/SkeletonCard.vue";
  import { formatViewers } from "../../utils/format";
  
  const streamsStore = useStreamsStore();
  const observerTarget = ref(null);
  let observer = null;
  
  const initObserver = () => {
    if (observer) {
      observer.disconnect();
    }
    observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        streamsStore.fetchStreams();
      }
    });
    if (observerTarget.value) {
      observer.observe(observerTarget.value);
    }
  };
  
  onMounted(async () => {
    await streamsStore.loadInitialData();
    initObserver();
  });
  
  onUnmounted(() => {
    observer?.disconnect();
  });
  </script>
  
  <template>
    <div class="space-y-6">
    <section
      v-if="streamsStore.featuredStream"
      class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
    >
      <div class="rounded-[32px] border border-white/5 bg-surface-100/80 p-6">
        <img
          :src="streamsStore.featuredStream?.thumbnailUrl"
          :alt="streamsStore.featuredStream?.title"
          class="h-80 w-full rounded-[28px] object-cover"
        />
        <div class="mt-4 flex flex-wrap items-center gap-4">
          <div>
            <p class="text-sm uppercase text-brand">Сейчас в эфире</p>
            <h2 class="text-2xl font-bold">{{ streamsStore.featuredStream?.title }}</h2>
            <p class="text-white/60">
              {{ streamsStore.featuredStream?.streamer.nickname }} ·
              {{ formatViewers(streamsStore.featuredStream?.viewers ?? 0) }} зрителей
            </p>
          </div>
          <RouterLink
            class="ml-auto rounded-full bg-brand px-5 py-2 font-semibold text-surface-50 shadow-glow"
            :to="`/watch/${streamsStore.featuredStream?.id}`"
          >
            Смотреть
          </RouterLink>
        </div>
      </div>
      <div class="rounded-[32px] border border-white/5 bg-surface-100/80 p-6 space-y-4">
        <h3 class="text-lg font-semibold">Топ стримеров</h3>
        <div class="max-h-[400px] overflow-y-auto space-y-3">
          <div
            v-for="streamer in streamsStore.topStreamers"
            :key="streamer.id"
            class="rounded-2xl border border-white/5 bg-white/5 px-4 py-3 transition hover:bg-white/10"
          >
            <div class="flex items-center gap-3">
              <img
                :src="streamer.avatarUrl"
                :alt="streamer.nickname"
                class="h-10 w-10 rounded-full object-cover"
                loading="lazy"
              />
              <div class="flex-1">
                <p class="font-medium">{{ streamer.nickname }}</p>
                <p class="text-xs text-white/50">
                  {{ streamer.followers.toLocaleString("ru-RU") }} подписчиков
                </p>
              </div>
              <RouterLink
                :to="`/u/${streamer.nickname}`"
                class="text-sm text-brand hover:text-brand-light"
              >
                →
              </RouterLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  
    <section class="rounded-[32px] border border-white/5 bg-surface-100/80 p-6 space-y-4">
      <h3 class="text-lg font-semibold">Категории</h3>
      <div class="flex gap-4 overflow-x-auto pb-2">
        <button
          v-for="category in streamsStore.categories"
          :key="category.id"
          class="flex flex-col items-center min-w-[140px] rounded-2xl border border-white/5 bg-white/5 p-4 transition hover:bg-white/10"
          @click="streamsStore.refresh()"
        >
          <img
            :src="`https://images.unsplash.com/photo-1522120690017-81a2da06ab7d?auto=format&fit=crop&w=200&q=60&sig=${category.id}`"
            :alt="category.title"
            class="w-24 h-24 rounded-xl object-cover mb-3"
          />
          <p class="font-medium text-center">{{ category.title }}</p>
          <p class="text-xs text-white/50 mt-1">
            {{ formatViewers(category.viewers) }} зрителей
          </p>
        </button>
      </div>
    </section>
  
    <section class="space-y-4">
      <header class="flex items-center justify-between">
        
        <div class="flex gap-3 text-sm text-white/60">
          <button class="rounded-full bg-white/5 px-3 py-1">Популярные</button>
          <button class="rounded-full bg-white/5 px-3 py-1">Новые</button>
        </div>
      </header>
      <div class="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <StreamCard v-for="stream in streamsStore.streams" :key="stream.id" :stream="stream" />
        <SkeletonCard v-if="streamsStore.isFetching" />
      </div>
      <div ref="observerTarget" class="h-10 w-full"></div>
    </section>
    </div>
  </template>
  
  