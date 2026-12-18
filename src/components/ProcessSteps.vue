<script setup>
defineProps({
  steps: { type: Array, required: true },
  ordered: { type: Boolean, default: true },
});
</script>

<template>
  <component :is="ordered ? 'ol' : 'ul'" class="process-grid" :style="{ '--columns': steps.length }">
    <li v-for="step in steps" :key="step.title" class="process-step">
      <h3>{{ step.title }}</h3>
      <p>{{ step.text }}</p>
    </li>
  </component>
</template>
