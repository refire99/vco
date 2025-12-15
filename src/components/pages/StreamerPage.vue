<script setup>
  import { onMounted, ref, watch } from "vue";
  import { useRoute } from "vue-router";
  import { fetchStreamerProfile } from "../../services/streams";
  import StreamCard from "../stream/StreamCard.vue";
  import { useUIStore } from "../../store/ui";
  import Button from "../ui/Button.vue";
  
  const route = useRoute();
  const ui = useUIStore();
  const loading = ref(true);
  const currentTab = ref("live");
  const profile = ref(null);
  const showDonateModal = ref(false);
  const donateAmount = ref("");
  const donateMessage = ref("");
  
  const loadProfile = async () => {
    loading.value = true;
    profile.value = await fetchStreamerProfile(route.params.nickname);
    loading.value = false;
  };
  
  const shareProfile = () => {
    if (navigator.share) {
      navigator.share({
        title: profile.value?.streamer.nickname,
        text: `Профиль стримера ${profile.value?.streamer.nickname}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      ui.pushToast({ message: "Ссылка скопирована", type: "success" });
    }
  };
  
  const sendDonate = () => {
    if (!donateAmount.value || parseFloat(donateAmount.value) <= 0) {
      ui.pushToast({ message: "Введите корректную сумму", type: "error" });
      return;
    }
    ui.pushToast({ message: `Донат на сумму ${donateAmount.value} отправлен!`, type: "success" });
    showDonateModal.value = false;
    donateAmount.value = "";
    donateMessage.value = "";
  };
  
  onMounted(loadProfile);
  watch(
    () => route.params.nickname,
    () => loadProfile(),
  );
  </script>
  
  <template>
    <section v-if="profile" class="space-y-6">
      <header
        class="flex flex-wrap items-center gap-6 rounded-[32px] border border-white/5 bg-white/5 p-6"
      >
        <img
          :src="profile.streamer.avatarUrl"
          :alt="profile.streamer.nickname"
          class="h-24 w-24 rounded-full object-cover"
        />
        <div>
          <h1 class="text-3xl font-bold">{{ profile.streamer.nickname }}</h1>
          <p class="text-white/60">
            {{ profile.streamer.followers.toLocaleString("ru-RU") }} подписчиков
          </p>
        </div>
        <div class="ml-auto flex items-center gap-3">
          <button class="rounded-full bg-brand px-5 py-2 font-semibold text-surface-50">
            Подписаться
          </button>
          <button class="rounded-full bg-white/10 px-5 py-2 font-semibold text-white hover:bg-white/20" @click="showDonateModal = true">
            Донат
          </button>
          <button class="rounded-full bg-white/10 px-5 py-2 font-semibold text-white hover:bg-white/20" @click="shareProfile">
            Поделиться
          </button>
        </div>
      </header>
      <nav class="flex gap-4 text-sm">
        <button
          v-for="tab in [{ id: 'live', label: 'live' }, { id: 'upcoming', label: 'Запланированные' }, { id: 'history', label: 'История' }]"
          :key="tab.id"
          class="rounded-full px-4 py-2 font-semibold transition"
          :class="currentTab === tab.id ? 'bg-brand/20 text-brand' : 'bg-white/5 text-white/60'"
          @click="currentTab = tab.id"
        >
          {{ tab.label }}
        </button>
      </nav>
      <div v-if="currentTab === 'live'">
        <StreamCard v-if="profile.live" :stream="profile.live" />
        <p v-else class="text-white/60">Сейчас стрим не идёт</p>
      </div>
      <div v-else-if="currentTab === 'upcoming'">
        <div class="rounded-[32px] border border-white/5 bg-white/5 p-6">
          <div class="flex items-center gap-4">
            <img
              :src="profile.streamer.avatarUrl"
              :alt="profile.streamer.nickname"
              class="h-20 w-20 rounded-full object-cover"
            />
            <div class="flex-1">
              <h3 class="text-xl font-bold">Запланированный стрим</h3>
              <p class="text-white/60 mt-1">Завтра в 19:00 по Москве</p>
              <p class="text-sm text-white/50 mt-2">Игровой стрим по Dota 2</p>
            </div>
            <button class="rounded-full bg-brand/20 px-4 py-2 text-sm font-semibold text-brand">
              Напомнить
            </button>
          </div>
        </div>
      </div>
      <div v-else class="space-y-3">
        <div class="flex gap-4 overflow-x-auto rounded-[28px] border border-white/5 p-4">
          <StreamCard
            v-for="stream in profile.history"
            :key="stream.id"
            :stream="stream"
            class="min-w-[280px]"
          />
        </div>
      </div>
    </section>
    <p v-else-if="loading" class="text-center text-white/60">Загрузка...</p>
  
    <!-- Donate Modal -->
    <div
      v-if="showDonateModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      @click.self="showDonateModal = false"
    >
      <div class="rounded-[32px] border border-white/10 bg-surface-100 p-6 max-w-md w-full">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-xl font-bold">Отправить донат</h3>
          <button
            @click="showDonateModal = false"
            class="rounded-full p-2 hover:bg-white/10 text-white/60 hover:text-white"
          >
            ✕
          </button>
        </div>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-semibold mb-2">Сумма</label>
            <input
              v-model="donateAmount"
              type="number"
              min="1"
              step="0.01"
              placeholder="100"
              class="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/50 focus:border-brand focus:outline-none"
            />
          </div>
          <div>
            <label class="block text-sm font-semibold mb-2">Сообщение (необязательно)</label>
            <textarea
              v-model="donateMessage"
              rows="3"
              placeholder="Ваше сообщение..."
              class="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/50 focus:border-brand focus:outline-none resize-none"
            ></textarea>
          </div>
          <div class="flex gap-3">
            <Button class="flex-1" @click="sendDonate">Отправить</Button>
            <Button variant="ghost" @click="showDonateModal = false">Отмена</Button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  