<script setup>

  const props = defineProps({
    activeSection: {
      type: String,
      default: "profile",
    },
  });
  
  const emit = defineEmits(["update:activeSection"]);
  
  const sections = [
    { id: "profile", label: "Профиль", icon: "settings" },
    { id: "streams", label: "Трансляции", icon: "live" },
    { id: "security", label: "Безопасность", icon: "settings" },
    { id: "notifications", label: "Уведомления", icon: "bell" },
    { id: "developer", label: "Разработчик", icon: "settings" },
  ];
  
  const setActive = (id) => {
    emit("update:activeSection", id);
  };
  </script>
  
  <template>
    <nav
      class="glass-panel flex flex-col p-4 shadow-xl w-fit h-fit sticky top-6"
      aria-label="Настройки"
    >
      <ul class="space-y-2">
        <li v-for="section in sections" :key="section.id">
          <button
            @click="setActive(section.id)"
            class="group relative flex items-center justify-center gap-3 rounded-full px-4 py-3 text-sm font-semibold transition-all duration-200 w-full"
            :class="
              props.activeSection === section.id
                ? 'bg-gradient-to-r from-brand/20 to-brand-light/10 text-brand-light shadow-lg shadow-brand/10'
                : 'text-white/70 hover:bg-white/5 hover:text-white'
            "
          >
            <span>{{ section.label }}</span>
          </button>
        </li>
      </ul>
    </nav>
  </template>
  
  