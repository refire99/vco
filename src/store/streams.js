import { defineStore } from "pinia";
import { computed, ref } from "vue";
import * as streamsService from "../services/streams";

export const useStreamsStore = defineStore("streams", () => {
  const streams = ref([]);
  const topStreamers = ref([]);
  const categories = ref([]);
  const cursor = ref(null);
  const isFetching = ref(false);
  const hasMore = ref(true);
  const featuredStream = ref(null);

  const loadInitialData = async () => {
    if (streams.value.length) return;
    await Promise.all([fetchStreams(), fetchTopStreamers(), fetchCategories()]);
  };

  const fetchStreams = async (filters) => {
    if (isFetching.value || !hasMore.value) return;
    isFetching.value = true;
    try {
      const response = await streamsService.fetchStreams({
        cursor: cursor.value ?? undefined,
        ...filters,
      });
      if (!cursor.value) {
        streams.value = response.items;
      } else {
        streams.value = [...streams.value, ...response.items];
      }
      cursor.value = response.nextCursor ?? null;
      hasMore.value = Boolean(response.nextCursor);
      featuredStream.value = response.items[0] ?? featuredStream.value;
    } finally {
      isFetching.value = false;
    }
  };

  const fetchTopStreamers = async () => {
    topStreamers.value = await streamsService.fetchTopStreamers();
  };

  const fetchCategories = async () => {
    categories.value = await streamsService.fetchCategories();
  };

  const refresh = async () => {
    cursor.value = null;
    hasMore.value = true;
    streams.value = [];
    await fetchStreams();
  };

  const selectFeatured = (streamId) => {
    const candidate = streams.value.find((stream) => stream.id === streamId);
    if (candidate) {
      featuredStream.value = candidate;
    }
  };

  const streamById = computed(() => {
    return (id) =>
      streams.value.find((stream) => stream.id === id) ?? null;
  });

  return {
    streams,
    topStreamers,
    categories,
    cursor,
    hasMore,
    isFetching,
    featuredStream,
    loadInitialData,
    fetchStreams,
    fetchTopStreamers,
    fetchCategories,
    refresh,
    selectFeatured,
    streamById,
  };
});

