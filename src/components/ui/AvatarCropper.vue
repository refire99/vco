<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  modelValue: String,
});
const emit = defineEmits(["update:modelValue"]);

const localPreview = ref(props.modelValue);

watch(
  () => props.modelValue,
  (value) => {
    localPreview.value = value;
  },
);

const onFileChange = (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    localPreview.value = reader.result;
    emit("update:modelValue", localPreview.value);
  };
  reader.readAsDataURL(file);
};
</script>

<template>
  <div class="flex flex-col gap-3">
  <div
    class="relative h-32 w-32 overflow-hidden rounded-full border border-white/10 bg-surface-200"
  >
    <img
      v-if="localPreview"
      :src="localPreview"
      alt="Превью аватара"
      class="h-full w-full object-cover"
    />
    <div
      v-else
      class="flex h-full w-full items-center justify-center text-sm text-white/50"
    >
      Нет фото
    </div>
  </div>
  <label
    class="inline-flex cursor-pointer items-center gap-2 text-sm text-brand hover:text-brand-light"
  >
    <input type="file" accept="image/*" class="hidden" @change="onFileChange" />
    Загрузить новое фото
  </label>
  </div>
</template>

