<script setup>
import SiteFooter from "./components/SiteFooter.vue";
import SiteHeader from "./components/SiteHeader.vue";
import { matchRoute } from "./routes.js";

const props = defineProps({
  path: { type: String, required: true },
});

const route = matchRoute(props.path);
</script>

<template>
  <SiteHeader :current="route.path" />
  <main id="main" tabindex="-1">
    <component :is="route.component" />
  </main>
  <SiteFooter />
</template>
