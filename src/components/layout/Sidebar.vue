<script setup>
  import { computed } from "vue";
  import { useRoute } from "vue-router";
  import Icon from "../ui/Icon.vue";
  import { useUserStore } from "../../store/user";
  
  const route = useRoute();
  const userStore = useUserStore();
  const navItems = [
    { to: "/home", label: "Главная", icon: "home" },
    { to: "/search", label: "Поиск", icon: "search" },
    { to: "/top", label: "Топ", icon: "star" },
    { to: "/start-stream", label: "Начать эфир", icon: "live" },
    { to: "/settings", label: "Профиль", icon: "settings" },
  ];
  
  const isActive = (path) => computed(() => route.path.startsWith(path));
  const profileLink = computed(() => {
    if (userStore.user?.nickname) {
      return `/u/${userStore.user.nickname}`;
    }
    return "/settings";
  });
  </script>
  
  <template>
    <!-- Desktop Sidebar (vertical, left) -->
    <nav
      class="glass-panel hidden lg:flex flex-col items-center p-3 shadow-xl w-fit h-fit sticky top-6 rounded-full"
      aria-label="Основная навигация"
    >
      <div class="space-y-1.5">
        <ul class="space-y-1.5 flex flex-col items-center">
          <li v-for="item in navItems" :key="item.to">
            <RouterLink
              :to="item.to"
              :class="[
                'group relative flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-200',
                item.to === '/start-stream' ? 'w-14 h-14' : 'w-12 h-12',
                isActive(item.to).value
                  ? 'bg-gradient-to-r from-brand/20 to-brand-light/10 text-brand-light shadow-lg shadow-brand/10'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              ]"
            >
              <Icon 
                :name="item.icon" 
                class="text-xl transition-transform duration-200"
                :class="isActive(item.to).value ? 'scale-110' : 'group-hover:scale-110'"
              />
            </RouterLink>
          </li>
        </ul>
      </div>
      <div class="mt-4 flex items-center justify-center">
        <RouterLink
          :to="profileLink"
          class="group relative flex items-center justify-center rounded-full w-12 h-12 transition-all duration-200"
        >
          <div class="relative h-12 w-12 flex-shrink-0 rounded-full bg-gradient-to-br from-brand via-brand-light to-brand-dark shadow-lg overflow-hidden">
            <span class="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-surface-100 bg-accent-success z-10" />
          </div>
        </RouterLink>
      </div>
    </nav>

    <!-- Mobile Sidebar (horizontal, bottom, fixed) -->
    <nav
      class="glass-panel fixed bottom-0 left-0 right-0 lg:hidden flex flex-row items-center justify-center gap-2 p-3 shadow-xl z-50 rounded-t-3xl"
      aria-label="Основная навигация"
    >
      <ul class="flex flex-row items-center gap-2">
        <li v-for="item in navItems" :key="item.to">
          <RouterLink
            :to="item.to"
            :class="[
              'group relative flex items-center justify-center rounded-full text-sm font-semibold transition-all duration-200',
              item.to === '/start-stream' ? 'w-14 h-14' : 'w-12 h-12',
              isActive(item.to).value
                ? 'bg-gradient-to-r from-brand/20 to-brand-light/10 text-brand-light shadow-lg shadow-brand/10'
                : 'text-white/70 hover:bg-white/5 hover:text-white'
            ]"
          >
            <Icon 
              :name="item.icon" 
              class="text-xl transition-transform duration-200"
              :class="isActive(item.to).value ? 'scale-110' : 'group-hover:scale-110'"
            />
          </RouterLink>
        </li>
      </ul>
      <div class="ml-2 flex items-center justify-center">
        <RouterLink
          :to="profileLink"
          class="group relative flex items-center justify-center rounded-full w-12 h-12 transition-all duration-200"
        >
          <div class="relative h-12 w-12 flex-shrink-0 rounded-full bg-gradient-to-br from-brand via-brand-light to-brand-dark shadow-lg overflow-hidden">
            <span class="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-full border-2 border-surface-100 bg-accent-success z-10" />
          </div>
        </RouterLink>
      </div>
    </nav>
  </template>
  

