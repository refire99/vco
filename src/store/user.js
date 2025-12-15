import { defineStore } from "pinia";
import { computed, ref } from "vue";
import * as authService from "../services/auth";

export const useUserStore = defineStore("user", () => {
  const token = ref(localStorage.getItem("voooch_token"));
  const user = ref(null);
  const loading = ref(false);

  const isAuthenticated = computed(() => Boolean(token.value));

  const setSession = (newToken, profile) => {
    token.value = newToken;
    localStorage.setItem("voooch_token", newToken);
    user.value = profile;
  };

  const clearSession = () => {
    token.value = null;
    localStorage.removeItem("voooch_token");
    user.value = null;
  };

  const login = async (identifier, password) => {
    loading.value = true;
    try {
      const response = await authService.login({ identifier, password });
      setSession(response.token, response.user);
      return response.user;
    } finally {
      loading.value = false;
    }
  };

  const register = async (payload) => {
    loading.value = true;
    try {
      const response = await authService.register(payload);
      setSession(response.token, response.user);
      return response.user;
    } finally {
      loading.value = false;
    }
  };

  const logout = async () => {
    await authService.logout();
    clearSession();
  };

  const hydrate = async () => {
    if (!token.value || user.value) {
      return;
    }
    try {
      const profile = await authService.fetchProfile();
      user.value = profile;
    } catch (error) {
      console.warn("Failed to hydrate session", error);
      clearSession();
    }
  };

  return {
    token,
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    hydrate,
    clearSession,
  };
});

