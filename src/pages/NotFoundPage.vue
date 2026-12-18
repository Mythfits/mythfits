<script setup>
import PageHero from "../components/PageHero.vue";
import { site } from "../content/site.js";

const page = site.pages.notFound;
</script>

<template>
  <PageHero :hero="page.hero" />
</template>
