<script setup>
import { useRouter, useRoute } from "vue-router";
import LoginForm from "../../../components/auth/LoginForm.vue";
import { useUserStore } from "../../../store/user";
import { useUIStore } from "../../../store/ui";

const router = useRouter();
const route = useRoute();
const userStore = useUserStore();
const ui = useUIStore();

const handleSubmit = async (payload) => {
  try {
    await userStore.login(payload.identifier, payload.password);
    ui.pushToast({ message: "С возвращением!", type: "success" });
    router.push(route.query.redirect ?? "/home");
  } catch (error) {
    ui.pushToast({
      message: error?.message ?? "Ошибка входа",
      type: "error",
    });
  }
};

const goRegister = () => router.push("/register");
const goReset = () => router.push("/reset-password");
</script>

<template>
  <LoginForm @submit="handleSubmit" @register="goRegister" @reset="goReset" />
</template>

