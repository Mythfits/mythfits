<script setup>
import { site } from "../content/site.js";
</script>

<template>
  <a class="brand" href="/" :aria-label="`${site.name} home`">
    <img :src="site.mark.src" alt="" :width="site.mark.width" :height="site.mark.height" />
    <span class="wordmark">{{ site.wordmark[0] }}<span>{{ site.wordmark[1] }}</span></span>
  </a>
</template>
