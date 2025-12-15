<script setup>
  import { computed } from "vue";
  import { RouterView, useRoute } from "vue-router";
  import Sidebar from "./components/layout/Sidebar.vue";
  import Header from "./components/layout/Header.vue";
  import Footer from "./components/layout/Footer.vue";
  import { useUserStore } from "./store/user";
  
  const route = useRoute();
  const userStore = useUserStore();
  userStore.hydrate();
  
  const isAuthLayout = computed(() => route.meta.layout === "auth");
  </script>
  
  <template>
    <div class="min-h-screen bg-gradient-to-br from-surface-50 via-surface-100 to-surface-50 p-4 text-white">
      <div v-if="isAuthLayout" class="flex min-h-screen items-center justify-center">
        <transition
          name="slide-auth"
          mode="out-in"
          enter-active-class="transition duration-[360ms] ease-[cubic-bezier(.22,.9,.24,1)]"
          leave-active-class="transition duration-[360ms] ease-[cubic-bezier(.22,.9,.24,1)]"
          enter-from-class="translate-x-full opacity-0"
          leave-to-class="-translate-x-full opacity-0"
        >
          <RouterView />
        </transition>
      </div>
      <div v-else class="mx-auto max-w-[1600px] space-y-6 pb-20 lg:pb-6">
        <Header />
        <main class="grid gap-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] items-start justify-center">
          <Sidebar class="self-start" />
          <section class="min-w-0 space-y-6">
            <RouterView />
            <Footer />
          </section>
        </main>
      </div>
    </div>
  </template>
  
  <style scoped>
  .slide-auth-enter-active,
  .slide-auth-leave-active {
    transition-property: transform, opacity;
  }
  .slide-auth-enter-from,
  .slide-auth-leave-to {
    transform: translateX(40px);
    opacity: 0;
  }
  </style>
  

