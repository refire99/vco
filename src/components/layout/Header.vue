<script setup>
  import Icon from "../ui/Icon.vue";
  
  const emit = defineEmits(["search"]);
  
  const onInput = (event) => {
    emit("search", event.target.value);
  };
  </script>
  
  <template>
    <header
      class="flex items-center justify-between px-6 py-4"
    >
      <div class="flex items-center">
        <img
          src="/logo.svg"
          alt="Voooch.co"
          class="h-8"
        />
      </div>
      <div class="flex items-center gap-4">
        <button class="relative rounded-xl p-2.5 text-white/70 transition-all hover:bg-white/10 hover:text-white">
          <Icon name="bell" class="text-xl" />
          <span class="absolute right-1 top-1 inline-flex h-2.5 w-2.5 rounded-full bg-accent-danger shadow-lg shadow-accent-danger/50" />
        </button>
      </div>
    </header>
  </template>
  

