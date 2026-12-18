<script setup>
import ActionLinks from "./ActionLinks.vue";

defineProps({
  callout: { type: Object, required: true },
});
</script>

<template>
  <section class="callout dark">
    <div class="shell">
      <h2>{{ callout.title }}</h2>
      <p>{{ callout.text }}</p>
      <ActionLinks :actions="[callout.action]" />
    </div>
  </section>
</template>
