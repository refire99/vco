<script setup>
import { reactive } from "vue";
import InputField from "../ui/InputField.vue";
import Button from "../ui/Button.vue";
import { useUIStore } from "../../store/ui";

const ui = useUIStore();
const form = reactive({
  title: "",
  category: "Just Chatting",
  privacy: "public",
  hashtags: "",
  scheduleDate: "",
  scheduleTime: "",
});

const submit = () => {
  ui.pushToast({ message: "Стрим запланирован", type: "success" });
};
</script>

<template>
  <section class="space-y-6">
    <header>
      <p class="text-sm text-brand">Подготовка</p>
      <h1 class="text-3xl font-bold">Начать трансляцию</h1>
    </header>
    <form
      class="grid gap-6 rounded-[32px] border border-white/5 bg-white/5 p-6 md:grid-cols-2"
      @submit.prevent="submit"
    >
      <InputField label="Название" v-model="form.title" placeholder="Название стрима" />
      <InputField label="Категория" v-model="form.category" placeholder="Just Chatting" />
      <label class="space-y-2 text-sm text-white/70">
        Приватность
        <select
          v-model="form.privacy"
          class="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white"
        >
          <option value="public">Публичный</option>
          <option value="unlisted">По ссылке</option>
          <option value="private">Приватный</option>
        </select>
      </label>
      <InputField label="Хештеги" v-model="form.hashtags" placeholder="#voooch #stream" />
      <InputField label="Дата" v-model="form.scheduleDate" type="date" />
      <InputField label="Время" v-model="form.scheduleTime" type="time" />
      <div class="md:col-span-2">
        <label class="block text-sm text-white/70">Превью</label>
        <div class="mt-2 flex h-40 items-center justify-center rounded-3xl border border-dashed border-white/20 text-white/50">
          Перетащите изображение или нажмите для загрузки
        </div>
      </div>
      <Button type="submit" class="md:col-span-2 w-full">Сохранить / Запланировать</Button>
    </form>
  </section>
</template>

