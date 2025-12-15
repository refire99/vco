<script setup>
  const props = defineProps({
    name: String,
    size: {
      type: Number,
      default: 20,
    },
  });
  
  const icons = {
    home: "M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-6H9v6H5a2 2 0 0 1-2-2Z",
    search:
      "M11 4a7 7 0 1 1-4.95 11.95l-3.1 3.1-1.4-1.41 3.1-3.1A7 7 0 0 1 11 4Z",
    live: "M4 12a8 8 0 0 1 16 0 8 8 0 0 1-16 0Zm6-4.5v9l6-4.5-6-4.5Z",
    star: "M12 2 15 9l7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7Z",
    bell: "M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Zm8-6V11a8 8 0 1 0-16 0v5L2 18v1h20v-1l-2-2Z",
    settings:
      "M19.14 12.94a1.94 1.94 0 0 0 0-1.88l2.03-1.58-2-3.46-2.45.42a6.25 6.25 0 0 0-1.63-.94L14.5 3h-5l-.59 2.5c-.6.24-1.16.57-1.68.95L4.8 5.99l-2 3.46 2.02 1.58a1.94 1.94 0 0 0 0 1.88L2.8 14.5l2 3.46 2.45-.42c.5.38 1.05.7 1.63.94L9.5 21h5l.59-2.5c.6-.24 1.16-.57 1.68-.95l2.45.42 2-3.46-2.03-1.57ZM12 15a3 3 0 1 1 .001-6.001A3 3 0 0 1 12 15Z",
    plus: "M19 11H13V5h-2v6H5v2h6v6h2v-6h6Z",
    clip: "M8.5 13.5l2.5 3 3.5-4.5 4.5 6H5m15 1V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2z",
    chat: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-4l-4 4z",
    fullscreen: "M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4",
  };
  </script>
  
  <template>
    <svg
      aria-hidden="true"
      :width="props.size"
      :height="props.size"
      class="text-current"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.6"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <path v-if="icons[props.name]" :d="icons[props.name]" />
      <slot v-else />
    </svg>
  </template>
  
  