<script setup>
import { ref } from "vue";

const tabs = [
  { id: "description", label: "Описание" },
  { id: "donations", label: "Донаты" },
  { id: "schedule", label: "Расписание" },
  { id: "clips", label: "Клипы" },
];

const active = ref(tabs[0]?.id ?? "description");
</script>

<template>
  <section class="rounded-[32px] border border-white/5 bg-surface-100/60 p-6">
  <div class="flex flex-wrap gap-3">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      class="rounded-full px-4 py-2 text-sm font-semibold transition"
      :class="
        active === tab.id
          ? 'bg-brand/20 text-brand'
          : 'bg-white/5 text-white/60 hover:bg-white/10'
      "
      @click="active = tab.id"
    >
      {{ tab.label }}
    </button>
  </div>

  <div class="mt-6 text-white/70">
    <p v-if="active === 'description'">
      Подробное описание трансляции, правила чата и полезные ссылки.
    </p>
    <p v-else-if="active === 'donations'">
      Лента последних донатов. Для демо отображается статично.
    </p>
    <p v-else-if="active === 'schedule'">
      Расписание: ежедневно в 19:00 по Москве. Используйте вкладку "Запланировать"
      в настройках, чтобы добавить новые слоты.
    </p>
    <div v-else class="grid gap-3 md:grid-cols-3">
      <div
        v-for="i in 3"
        :key="i"
        class="rounded-2xl border border-white/5 bg-white/5 p-4 text-sm"
      >
        Клип #{{ i }} — последние 30 секунд. <br />
        <button class="mt-2 text-brand">Смотреть</button>
      </div>
    </div>
  </div>
  </section>
</template>

