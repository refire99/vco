<script setup>
  import { onMounted, onUnmounted, ref, watch, nextTick } from "vue";
  import { useUserStore } from "../../store/user";
  import { connectToChat } from "../../services/websocket";
  import Button from "../ui/Button.vue";
  import ChatMessage from "./ChatMessage.vue";
  
  const props = defineProps({
    streamId: String,
    streamKey: String,
    fullscreen: Boolean,
  });
  
  const messages = ref([]);
  const messageInput = ref("");
  const paidMode = ref(false);
  const socket = ref(null);
  const connectionError = ref(null);
  const scroller = ref(null);
  const autoScroll = ref(true);
  const userStore = useUserStore();
  const connecting = ref(false);
  
  const sendMessage = (paid = false) => {
    if (!messageInput.value.trim()) return;
    const payload = {
      userId: userStore.user?.id ?? "guest",
      username: userStore.user?.nickname ?? "Гость",
      avatarUrl:
        userStore.user?.avatarUrl ??
        `https://api.dicebear.com/7.x/thumbs/svg?seed=${Math.random()}`,
      text: messageInput.value,
      paid,
      role: userStore.user?.isStreamer ? "owner" : "viewer",
    };
    socket.value?.send(payload);
    messageInput.value = "";
  };
  
  const handlePaid = () => {
    paidMode.value = true;
    setTimeout(() => {
      sendMessage(true);
      paidMode.value = false;
    }, 800);
  };
  
  const ensureAutoScroll = () => {
    if (!autoScroll.value || !scroller.value) return;
    nextTick(() => {
      scroller.value?.scrollTo({
        top: scroller.value.scrollHeight,
      });
    });
  };
  
  const connect = () => {
    if (connecting.value) return;
    connecting.value = true;
    connectionError.value = null;
    socket.value?.close();
    messages.value = [];

    try {
      const effectiveKey = props.streamKey || props.streamId;
      socket.value = connectToChat(effectiveKey);
      const listener = (event) => {
        messages.value = [...messages.value, event.data];
      };
      socket.value.addEventListener("message", listener);
      watch(
        () => messages.value.length,
        () => ensureAutoScroll(),
      );
      onUnmounted(() => {
        socket.value?.removeEventListener("message", listener);
        socket.value?.close();
      });
    } catch (error) {
      connectionError.value = error?.message ?? "Не удалось подключиться к чату";
    } finally {
      connecting.value = false;
    }
  };

  onMounted(connect);
  watch(
    () => [props.streamId, props.streamKey],
    () => connect(),
  );
  
  const onScroll = () => {
    if (!scroller.value) return;
    const { scrollTop, scrollHeight, clientHeight } = scroller.value;
    autoScroll.value = scrollTop + clientHeight >= scrollHeight - 20;
  };
  </script>
  
  <template>
    <aside
      class="flex h-full flex-col rounded-[32px] border border-white/5 bg-surface-100/70"
      :aria-label="`Чат стрима ${props.streamId}`"
    >
    <header class="flex items-center justify-between border-b border-white/5 px-4 py-3 text-sm">
      <span class="font-semibold">Чат</span>
      <span class="text-white/50">{{ messages.length }}</span>
    </header>
    <div v-if="connectionError" class="p-4 text-sm text-red-300">
      {{ connectionError }}
    </div>
    <div
      v-else
      ref="scroller"
      class="flex-1 space-y-2 overflow-y-auto overflow-x-hidden p-4 min-h-0"
      @scroll.passive="onScroll"
    >
      <ChatMessage v-for="message in messages" :key="message.id" :message="message" />
    </div>
    <div
      v-if="!autoScroll"
      class="mx-auto mb-2 w-fit rounded-full bg-white/10 px-4 py-1 text-xs text-white/80"
    >
      Прокрутите вниз
    </div>
    <footer class="space-y-3 border-t border-white/5 p-4">
      <textarea
        v-model="messageInput"
        rows="2"
        class="w-full resize-none rounded-2xl border border-white/10 bg-white/5 p-3 text-sm text-white placeholder-white/50 focus:border-brand focus:outline-none"
        placeholder="Напишите сообщение"
        @keydown.enter.prevent="sendMessage(false)"
        @keydown.shift.enter.stop
      ></textarea>
      <div class="flex items-center gap-3">
        <Button class="flex-1" @click="sendMessage(false)">Отправить</Button>
        <Button variant="ghost" class="flex-1" :loading="paidMode" @click="handlePaid">
          Платное выделение
        </Button>
      </div>
    </footer>
    </aside>
  </template>
  
  