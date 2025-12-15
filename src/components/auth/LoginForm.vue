<script setup>
import { ref } from "vue";
import InputField from "../ui/InputField.vue";
import Button from "../ui/Button.vue";

const emit = defineEmits(["submit", "reset", "register"]);

const identifier = ref("");
const password = ref("");
const error = ref(null);

const handleSubmit = () => {
  if (!identifier.value || !password.value) {
    error.value = "Введите логин и пароль";
    return;
  }
  error.value = null;
  emit("submit", { identifier: identifier.value, password: password.value });
};
</script>

<template>
  <form
    class="glass-panel w-full max-w-md space-y-5 px-8 py-10 text-left"
    @submit.prevent="handleSubmit"
  >
    <h2 class="text-2xl font-bold">Вход в Voooch.co</h2>
    <p class="text-sm text-white/60">Email или никнейм, затем пароль</p>

    <InputField
      label="Email или никнейм"
      v-model="identifier"
      placeholder="nick или mail@example.com"
    />
    <InputField label="Пароль" v-model="password" type="password" />

    <div class="flex flex-col gap-3 text-sm">
      <button
        type="button"
        class="text-left text-brand hover:text-brand-light"
        @click="emit('reset')"
      >
        Забыли пароль?
      </button>
      <div class="text-white/60">
        Нет аккаунта?
        <button
          type="button"
          class="text-brand hover:text-brand-light"
          @click="emit('register')"
        >
          Зарегистрироваться
        </button>
      </div>
    </div>

    <Button type="submit" class="w-full">Войти</Button>
    <p v-if="error" class="text-sm text-accent-danger">{{ error }}</p>
  </form>
</template>

