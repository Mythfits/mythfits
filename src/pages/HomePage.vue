<script setup>
import CtaCallout from "../components/CtaCallout.vue";
import HomeHero from "../components/HomeHero.vue";
import { site } from "../content/site.js";

const page = site.pages.home;
</script>

<template>
  <HomeHero :hero="page.hero" />
  <CtaCallout :callout="page.callout" />
</template>
