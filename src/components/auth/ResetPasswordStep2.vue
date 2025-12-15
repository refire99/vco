<script setup>
import { computed, onUnmounted, ref } from "vue";
import Button from "../ui/Button.vue";

const emit = defineEmits(["submit", "resend"]);

const digits = ref(Array(6).fill(""));
const timer = ref(60);

const code = computed(() => digits.value.join(""));
const interval = window.setInterval(() => {
  if (timer.value > 0) {
    timer.value -= 1;
  }
}, 1000);

const onInput = (index, event) => {
  const value = event.target.value.replace(/\D/g, "");
  digits.value[index] = value.slice(-1);
  if (value && index < 5) {
    document.querySelector(`#otp-${index + 1}`)?.focus();
  }
};

const handleSubmit = () => {
  if (code.value.length === 6) {
    emit("submit", code.value);
    clearInterval(interval);
  }
};

const handleResend = () => {
  timer.value = 60;
  emit("resend");
};

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<template>
  <form class="space-y-6" @submit.prevent="handleSubmit">
    <div class="flex justify-between gap-3">
      <input
        v-for="(_, index) in digits"
        :key="index"
        :id="`otp-${index}`"
        maxlength="1"
        class="h-12 w-12 rounded-2xl border border-white/10 bg-white/5 text-center text-xl text-white focus:border-brand focus:outline-none"
        v-model="digits[index]"
        @input="onInput(index, $event)"
      />
    </div>
    <Button type="submit" class="w-full" :disabled="code.length !== 6">
      Подтвердить код
    </Button>
    <button
      type="button"
      class="w-full text-sm text-brand disabled:text-white/40"
      :disabled="timer > 0"
      @click="handleResend"
    >
      Отправить код повторно {{ timer > 0 ? `через ${timer}s` : "" }}
    </button>
  </form>
</template>

