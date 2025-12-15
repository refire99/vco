<script setup>
import { ref } from "vue";
import InputField from "../ui/InputField.vue";
import Button from "../ui/Button.vue";

const emit = defineEmits(["submit", "login"]);

const nickname = ref("");
const email = ref("");
const password = ref("");
const agreed = ref(false);
const errors = ref({});

const validate = () => {
  const current = {};
  if (nickname.value.length < 3) {
    current.nickname = "Минимум 3 символа";
  }
  if (!/^\S+@\S+\.\S+$/.test(email.value)) {
    current.email = "Введите корректный email";
  }
  if (password.value.length < 8) {
    current.password = "Минимум 8 символов";
  }
  if (!agreed.value) {
    current.agreed = "Необходимо согласие с правилами";
  }
  errors.value = current;
  return Object.keys(current).length === 0;
};

const handleSubmit = () => {
  if (!validate()) return;
  emit("submit", {
    nickname: nickname.value,
    email: email.value,
    password: password.value,
  });
};
</script>

<template>
  <form
    class="glass-panel w-full max-w-md space-y-5 px-8 py-10 text-left"
    @submit.prevent="handleSubmit"
  >
    <h2 class="text-2xl font-bold">Создать аккаунт</h2>
    <p class="text-sm text-white/60">Только один пароль, без повтора.</p>

    <InputField label="Никнейм" v-model="nickname" :error="errors.nickname" />
    <InputField label="Email" v-model="email" type="email" :error="errors.email" />
    <InputField
      label="Пароль"
      v-model="password"
      type="password"
      :error="errors.password"
    />
    <div class="flex items-start gap-3 text-sm">
      <input
        id="agreement"
        type="checkbox"
        class="mt-1 h-4 w-4 rounded border-white/30 bg-transparent text-brand focus:ring-brand"
        v-model="agreed"
      />
      <label for="agreement" class="text-white/70">
        Я согласен с правилами платформы и политикой конфиденциальности
      </label>
    </div>
    <p v-if="errors.agreed" class="text-xs text-accent-danger">{{ errors.agreed }}</p>

    <Button type="submit" class="w-full">Зарегистрироваться</Button>

    <p class="text-sm text-white/60">
      Уже есть аккаунт?
      <button
        type="button"
        class="text-brand hover:text-brand-light"
        @click="emit('login')"
      >
        Войти
      </button>
    </p>
  </form>
</template>

