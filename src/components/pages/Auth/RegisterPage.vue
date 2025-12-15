<script setup>
import { useRouter } from "vue-router";
import RegisterForm from "../../../components/auth/RegisterForm.vue";
import { useUserStore } from "../../../store/user";
import { useUIStore } from "../../../store/ui";

const router = useRouter();
const userStore = useUserStore();
const ui = useUIStore();

const handleSubmit = async (payload) => {
  try {
    await userStore.register(payload);
    ui.pushToast({ message: "Проверьте почту для подтверждения", type: "info" });
    router.push("/home");
  } catch (error) {
    ui.pushToast({ message: error?.message, type: "error" });
  }
};

const goLogin = () => router.push("/login");
</script>

<template>
  <RegisterForm @submit="handleSubmit" @login="goLogin" />
</template>

