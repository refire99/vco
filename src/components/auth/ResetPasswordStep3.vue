<script setup>
import { ref } from "vue";
import InputField from "../ui/InputField.vue";
import Button from "../ui/Button.vue";

const emit = defineEmits(["submit"]);
const password = ref("");
const error = ref(null);

const handleSubmit = () => {
  if (password.value.length < 8) {
    error.value = "Минимум 8 символов";
    return;
  }
  error.value = null;
  emit("submit", password.value);
};
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <InputField
      label="Новый пароль"
      v-model="password"
      type="password"
      :error="error || undefined"
    />
    <Button type="submit" class="w-full">Сохранить пароль</Button>
  </form>
</template>

