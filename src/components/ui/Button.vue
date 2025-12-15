<script setup>
import { computed } from "vue";

const props = defineProps({
  variant: {
    type: String,
    default: "primary",
  },
  loading: Boolean,
  block: Boolean,
  type: {
    type: String,
    default: "button",
  },
  ariaLabel: String,
});

const classes = computed(() => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-semibold transition duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
  const variants = {
    primary:
      "bg-brand text-surface-50 hover:bg-brand-light shadow-glow focus-visible:outline-brand-light",
    ghost:
      "bg-transparent border border-white/20 text-white hover:bg-white/5 focus-visible:outline-white/30",
    danger:
      "bg-accent-danger text-white hover:bg-red-400 focus-visible:outline-accent-danger",
  };
  return [
    base,
    variants[props.variant] || variants.primary,
    props.block ? "w-full" : "w-auto",
    props.loading ? "opacity-70 pointer-events-none" : "",
  ].join(" ");
});
</script>

<template>
  <button
    :type="props.type"
    :aria-label="props.ariaLabel"
    :class="classes"
    :disabled="props.loading"
  >
    <span
      v-if="props.loading"
      class="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
    />
    <slot />
  </button>
</template>

