<script setup>
defineProps({
  actions: { type: Array, required: true },
});
</script>

<template>
  <div class="actions">
    <a
      v-for="action in actions"
      :key="action.href"
      class="button"
      :class="{ 'button-secondary': action.secondary }"
      :href="action.href"
    >
      {{ action.label }}
    </a>
  </div>
</template>
