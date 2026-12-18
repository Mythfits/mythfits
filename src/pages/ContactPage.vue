<script setup>
import IdeaForm from "../components/IdeaForm.vue";
import PageHero from "../components/PageHero.vue";
import { site } from "../content/site.js";

const page = site.pages.contact;
</script>

<template>
  <PageHero :hero="page.hero" />
  <IdeaForm />
</template>
