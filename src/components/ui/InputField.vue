<script setup>
const props = defineProps({
  label: String,
  modelValue: String,
  placeholder: String,
  type: {
    type: String,
    default: "text",
  },
  error: String,
  autocomplete: {
    type: String,
    default: "off",
  },
});

const emit = defineEmits(["update:modelValue", "blur"]);
</script>

<template>
  <label class="flex flex-col gap-2 text-sm font-medium text-white/80">
    {{ props.label }}
    <div
      class="relative rounded-2xl border border-white/10 bg-white/5 px-4 py-3 focus-within:border-brand focus-within:shadow-glow transition"
    >
      <input
        :type="props.type"
        class="w-full bg-transparent text-base text-white placeholder-white/40 focus:outline-none"
        :value="props.modelValue"
        :placeholder="props.placeholder"
        :autocomplete="props.autocomplete"
        @input="emit('update:modelValue', $event.target.value)"
        @blur="emit('blur')"
      />
    </div>
    <span v-if="props.error" class="text-xs text-accent-danger">{{ props.error }}</span>
  </label>
</template>

