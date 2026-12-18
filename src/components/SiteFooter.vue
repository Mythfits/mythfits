<script setup>
import { site } from "../content/site.js";
import BrandLink from "./BrandLink.vue";
</script>

<template>
  <footer class="site-footer dark">
    <div class="shell footer-row">
      <BrandLink />
      <p>{{ site.footer.text }}</p>
      <nav class="footer-links" aria-label="Footer">
        <a v-for="item in site.footer.links" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>
    </div>
  </footer>
</template>
