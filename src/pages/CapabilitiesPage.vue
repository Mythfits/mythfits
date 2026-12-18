<script setup>
import CtaCallout from "../components/CtaCallout.vue";
import PageHero from "../components/PageHero.vue";
import { site } from "../content/site.js";

const page = site.pages.capabilities;
</script>

<template>
  <PageHero :hero="page.hero" />
  <CtaCallout :callout="page.callout" />
</template>
