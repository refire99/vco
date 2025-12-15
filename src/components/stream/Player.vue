<script setup>
  import { onMounted, onUnmounted, ref, watch } from "vue";
  import Hls from "hls.js";
  import Icon from "../ui/Icon.vue";
  import { bindShortcuts } from "../../utils/keyboard";
  import { createClip } from "../../services/streams";
  import { useUIStore } from "../../store/ui";
  
  const props = defineProps({
    source: String,
    poster: String,
    streamId: String,
  });
  
  const videoRef = ref(null);
  const isPlaying = ref(false);
  const isMuted = ref(false);
  const volume = ref(0.7);
  const isFullscreen = ref(false);
  const showChatButton = ref(false);
  const ui = useUIStore();
  let hlsInstance = null;
  
  let cleanupShortcuts = null;
  
  const togglePlay = () => {
    if (!videoRef.value) return;
    if (videoRef.value.paused) {
      videoRef.value.play();
      isPlaying.value = true;
    } else {
      videoRef.value.pause();
      isPlaying.value = false;
    }
  };
  
  const toggleFullScreen = () => {
    if (!videoRef.value) return;
    if (!document.fullscreenElement) {
      videoRef.value.requestFullscreen();
      isFullscreen.value = true;
      showChatButton.value = true;
    } else {
      document.exitFullscreen();
      isFullscreen.value = false;
      showChatButton.value = false;
    }
  };
  
  const toggleMute = () => {
    if (!videoRef.value) return;
    videoRef.value.muted = !videoRef.value.muted;
    isMuted.value = videoRef.value.muted;
  };
  
  const adjustVolume = (value) => {
    if (!videoRef.value) return;
    const next = Math.min(Math.max(value, 0), 1);
    videoRef.value.volume = next;
    volume.value = next;
    isMuted.value = next === 0;
  };
  
  const requestClip = async () => {
    const clip = await createClip(props.streamId);
    ui.pushToast({ message: `Клип готов: ${clip.url}`, type: "success" });
  };
  
  const openChat = () => {
    ui.setChatDrawer(true);
  };
  
  onMounted(() => {
    if (videoRef.value) {
      if (Hls.isSupported()) {
        hlsInstance = new Hls();
        hlsInstance.loadSource(props.source);
        hlsInstance.attachMedia(videoRef.value);
      } else {
        videoRef.value.src = props.source;
      }
    }
    cleanupShortcuts = bindShortcuts(
      {
        Space: togglePlay,
        KeyF: toggleFullScreen,
        KeyM: toggleMute,
        ArrowRight: () => {
          if (!videoRef.value) return;
          videoRef.value.currentTime += 5;
        },
        ArrowLeft: () => {
          if (!videoRef.value) return;
          videoRef.value.currentTime -= 5;
        },
      },
      { stopWhenInputFocused: true },
    );
  
    document.addEventListener("fullscreenchange", () => {
      isFullscreen.value = !!document.fullscreenElement;
      showChatButton.value = !!document.fullscreenElement;
    });
  });
  
  onUnmounted(() => {
    cleanupShortcuts?.();
    hlsInstance?.destroy();
    hlsInstance = null;
    document.removeEventListener("fullscreenchange", () => {});
  });
  
  watch(
    () => props.source,
    (newSource) => {
      if (hlsInstance && videoRef.value) {
        hlsInstance.loadSource(newSource);
      } else if (videoRef.value) {
        videoRef.value.src = newSource;
        videoRef.value.load();
      }
    },
  );
  </script>
  
  <template>
    <div class="relative overflow-hidden rounded-[32px] border border-white/10 bg-black">
    <video
      ref="videoRef"
      class="aspect-video w-full rounded-[32px] bg-black"
      :poster="props.poster"
      playsinline
      @play="isPlaying = true"
      @pause="isPlaying = false"
    />
    <div
      class="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-4 py-4 text-sm"
    >
      <div class="flex items-center gap-3">
        <button
          class="rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
          aria-label="Play pause"
          @click="togglePlay"
        >
          {{ isPlaying ? "⏸" : "▶" }}
        </button>
        <div class="flex items-center gap-2">
          <button class="text-white" aria-label="Mute" @click="toggleMute">
            {{ isMuted ? "🔇" : "🔊" }}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            :value="volume"
            @input="adjustVolume(Number($event.target.value))"
          />
        </div>
      </div>
        <div class="flex items-center gap-2">
          <button
            class="rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Создать клип"
            @click="requestClip"
          >
            <Icon name="clip" :size="20" />
          </button>
          <button
            v-if="!isFullscreen"
            class="rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Показать чат"
            @click="ui.setChatDrawer(true)"
          >
            <Icon name="chat" :size="20" />
          </button>
          <button
            v-if="isFullscreen"
            class="rounded-full bg-brand px-4 py-2 text-white hover:bg-brand-light font-semibold"
            aria-label="Открыть чат"
            @click="openChat"
          >
            Открыть чат
          </button>
          <button
            class="rounded-full bg-white/10 p-3 text-white hover:bg-white/20"
            aria-label="Полноэкранный режим"
            @click="toggleFullScreen"
          >
            <Icon name="fullscreen" :size="20" />
          </button>
        </div>
      </div>
    </div>
  </template>
  
  