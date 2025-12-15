<script setup>
import { ref } from "vue";
import InputField from "../ui/InputField.vue";
import Button from "../ui/Button.vue";

const emit = defineEmits(["submit"]);
const email = ref("");
const error = ref(null);

const handleSubmit = () => {
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    error.value = "Введите корректный email";
    return;
  }
  error.value = null;
  emit("submit", email.value);
};
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <InputField label="Email" v-model="email" type="email" :error="error || undefined" />
    <Button type="submit" class="w-full">Отправить код</Button>
  </form>
</template>

