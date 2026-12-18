<script setup>
import ActionLinks from "./ActionLinks.vue";
import HeadingText from "./HeadingText.vue";

defineProps({
  hero: { type: Object, required: true },
});
</script>

<template>
  <section class="page-hero dark">
    <div class="shell">
      <p class="eyebrow">{{ hero.eyebrow }}</p>
      <h1><HeadingText :segments="hero.title" /></h1>
      <p class="lede">{{ hero.lede }}</p>
      <ActionLinks v-if="hero.actions" :actions="hero.actions" />
    </div>
  </section>
</template>
