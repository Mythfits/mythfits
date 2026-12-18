<script setup>
defineProps({
  segments: { type: Array, required: true },
});
</script>

<template>
  <template v-for="(segment, index) in segments" :key="index">
    <span v-if="segment.accent" class="accent">{{ segment.text }}</span>
    <template v-else>{{ segment.text }}</template>
    <br v-if="segment.breakAfter" />
  </template>
</template>
