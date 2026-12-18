<script setup>
import ActionLinks from "./ActionLinks.vue";
import HeadingText from "./HeadingText.vue";

defineProps({
  hero: { type: Object, required: true },
});
</script>

<template>
  <section class="home-hero dark">
    <div class="shell home-hero-main">
      <div class="home-hero-copy">
        <p class="eyebrow">{{ hero.eyebrow }}</p>
        <h1><HeadingText :segments="hero.title" /></h1>
        <p v-for="(paragraph, index) in hero.paragraphs" :key="index" class="lede">{{ paragraph }}</p>
        <ActionLinks :actions="hero.actions" />
      </div>
      <div class="home-hero-art">
        <img
          :src="hero.image.src"
          :alt="hero.image.alt"
          :width="hero.image.width"
          :height="hero.image.height"
          fetchpriority="high"
          decoding="async"
        />
      </div>
    </div>
    <div class="shell home-hero-mission">
      <p>{{ hero.mission }}</p>
    </div>
  </section>
</template>
