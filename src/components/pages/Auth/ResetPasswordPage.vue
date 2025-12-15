<script setup>
import { ref } from "vue";
import ResetPasswordStep1 from "../../../components/auth/ResetPasswordStep1.vue";
import ResetPasswordStep2 from "../../../components/auth/ResetPasswordStep2.vue";
import ResetPasswordStep3 from "../../../components/auth/ResetPasswordStep3.vue";
import * as auth from "../../../services/auth";
import { useRouter } from "vue-router";
import { useUIStore } from "../../../store/ui";

const router = useRouter();
const ui = useUIStore();
const step = ref(1);
const sessionId = ref(null);
const email = ref("");

const handleStep1 = async (value: string) => {
  email.value = value;
  const response = await auth.requestPasswordReset(value);
  sessionId.value = response.sessionId;
  ui.pushToast({
    message: `Код отправлен на ${email.value} (демо: ${response.code})`,
    type: "info",
  });
  step.value = 2;
};

const handleStep2 = async (code: string) => {
  if (!sessionId.value) return;
  await auth.verifyPasswordCode(sessionId.value, code);
  ui.pushToast({ message: "Код подтверждён", type: "success" });
  step.value = 3;
};

const handleStep3 = async (password: string) => {
  if (!sessionId.value) return;
  await auth.confirmPassword(sessionId.value, password);
  ui.pushToast({ message: "Пароль обновлён", type: "success" });
  router.push("/login");
};
</script>

<template>
  <section class="glass-panel w-full max-w-md space-y-6 px-8 py-10">
    <h2 class="text-2xl font-semibold">Восстановление пароля</h2>
    <p class="text-sm text-white/60">Шаг {{ step }} из 3</p>
    <transition name="fade-step" mode="out-in">
      <ResetPasswordStep1 v-if="step === 1" key="s1" @submit="handleStep1" />
      <ResetPasswordStep2
        v-else-if="step === 2"
        key="s2"
        @submit="handleStep2"
      @resend="() => auth.requestPasswordReset(email)"
      />
      <ResetPasswordStep3 v-else key="s3" @submit="handleStep3" />
    </transition>
  </section>
</template>

<style scoped>
.fade-step-enter-active,
.fade-step-leave-active {
  transition: opacity 0.28s ease, transform 0.28s ease;
}
.fade-step-enter-from,
.fade-step-leave-to {
  opacity: 0;
  transform: translateY(10px);
}
</style>

