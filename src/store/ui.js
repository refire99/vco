import { defineStore } from "pinia";
import { ref } from "vue";

export const useUIStore = defineStore("ui", () => {
  const isSidebarCollapsed = ref(false);
  const chatDrawerOpen = ref(false);
  const modals = ref({});
  const toasts = ref([]);

  const toggleSidebar = () => {
    isSidebarCollapsed.value = !isSidebarCollapsed.value;
  };

  const openModal = (name) => {
    modals.value[name] = true;
  };

  const closeModal = (name) => {
    modals.value[name] = false;
  };

  const setChatDrawer = (state) => {
    chatDrawerOpen.value = state;
  };

  const pushToast = (toast) => {
    const next = { ...toast, id: crypto.randomUUID() };
    toasts.value.push(next);
    setTimeout(() => dismissToast(next.id), 4000);
  };

  const dismissToast = (id) => {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  };

  return {
    isSidebarCollapsed,
    chatDrawerOpen,
    modals,
    toasts,
    toggleSidebar,
    openModal,
    closeModal,
    setChatDrawer,
    pushToast,
    dismissToast,
  };
});

