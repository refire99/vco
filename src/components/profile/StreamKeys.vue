<script setup>
  import { ref } from "vue";
  import Button from "../ui/Button.vue";
  import { fetchStreamKey, regenerateStreamKey } from "../../services/streams";
  import { useUIStore } from "../../store/ui";
  
  const ui = useUIStore();
  const masked = ref("**************");
  const revealed = ref(false);
  const actualKey = ref(null);
  
  const loadKey = async () => {
    if (!actualKey.value) {
      const { key } = await fetchStreamKey();
      actualKey.value = key;
    }
    revealed.value = true;
  };
  
  const hideKey = () => {
    revealed.value = false;
  };
  
  const copyKey = async () => {
    if (!actualKey.value) {
      await loadKey();
    }
    if (actualKey.value) {
      await navigator.clipboard.writeText(actualKey.value);
      ui.pushToast({ message: "Ключ скопирован", type: "success" });
    }
  };
  
  const regenerate = async () => {
    if (!confirm("Генерация нового ключа отключит старый. Продолжить?")) return;
    const { key } = await regenerateStreamKey();
    actualKey.value = key;
    revealed.value = true;
    ui.pushToast({ message: "Новый ключ создан", type: "info" });
  };
  </script>
  
  <template>
    <section class="rounded-[28px] border border-white/5 bg-white/5 p-6 space-y-6">
      <header>
        <h3 class="text-lg font-semibold">Трансляции</h3>
        <p class="text-sm text-white/60">Управление трансляциями и донатами</p>
      </header>
      
      <div class="space-y-4">
        <div>
          <h4 class="text-md font-semibold mb-2">Донаты</h4>
          <p class="text-sm text-white/60 mb-4">Настройки донатов будут здесь</p>
        </div>
        
        <div>
          <h4 class="text-md font-semibold mb-2">Ключ трансляции</h4>
          <p class="text-sm text-white/60 mb-4">
            По умолчанию скрыт. После обновления страницы снова будет скрыт.
          </p>
          <div class="rounded-2xl bg-black/30 px-4 py-3 font-mono mb-3">
            <span>{{ revealed && actualKey ? actualKey : masked }}</span>
          </div>
          <div class="flex gap-2">
            <Button variant="ghost" @click="revealed ? hideKey() : loadKey()">
              {{ revealed ? "Скрыть" : "Показать" }}
            </Button>
            <Button variant="ghost" @click="copyKey">Копировать</Button>
            <Button variant="danger" @click="regenerate">Сгенерировать новый</Button>
          </div>
        </div>
      </div>
    </section>
  </template>
  
  