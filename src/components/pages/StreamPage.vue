<script setup>
import { onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import Player from "../stream/Player.vue";
import ChatDrawer from "../stream/ChatDrawer.vue";
import StreamTabs from "../stream/StreamTabs.vue";
import { fetchStreamDetail } from "../../services/streams";

const route = useRoute();
const stream = ref(null);

onMounted(async () => {
  stream.value = await fetchStreamDetail(route.params.streamId);
});
</script>

<template>
  <section v-if="stream" class="grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
    <div class="space-y-4">
      <Player
        :source="`https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8`"
        :poster="stream.thumbnailUrl"
        :stream-id="stream.id"
      />
      <StreamTabs />
    </div>
    <ChatDrawer
      :stream-id="stream.id"
      :stream-key="stream.streamKey || stream.id"
    />
  </section>
  <p v-else class="text-white/60">Загрузка стрима...</p>
</template>

