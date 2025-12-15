<script setup>
  import { reactive } from "vue";
  import { useUIStore } from "../../store/ui";
  
  const ui = useUIStore();
  const preferences = reactive({
    email: true,
    push: true,
    donations: true,
    subs: true,
    chat: false,
  });
  
  const toggle = (key) => {
    preferences[key] = !preferences[key];
    ui.pushToast({ message: `Обновили уведомления`, type: "info" });
  };
  
  const labels = {
    email: "Email-уведомления",
    push: "Push-уведомления",
    donations: "Уведомления о донатах",
    subs: "Уведомления о новых подписках",
    chat: "Уведомления о сообщениях в чате",
  };
  </script>
  
  <template>
    <section class="rounded-[28px] border border-white/5 bg-white/5 p-6 space-y-6">
      <header>
        <h3 class="text-lg font-semibold">Уведомления</h3>
        <p class="text-sm text-white/60">Управление уведомлениями</p>
      </header>
      
      <div class="space-y-4">
        <div
          v-for="(value, key) in preferences"
          :key="key"
          class="flex items-center justify-between rounded-2xl bg-black/20 px-4 py-3"
        >
          <span>{{ labels[key] }}</span>
          <label class="relative inline-flex cursor-pointer items-center">
            <input
              type="checkbox"
              class="peer sr-only"
              :checked="value"
              @change="toggle(key)"
            />
            <div
              class="h-6 w-11 rounded-full bg-white/20 after:absolute after:left-1 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:bg-brand peer-checked:after:translate-x-5"
            ></div>
          </label>
        </div>
      </div>
    </section>
  </template>
  
  