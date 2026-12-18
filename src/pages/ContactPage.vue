<script setup>
import InquiryForm from "../components/InquiryForm.vue";
import PageHero from "../components/PageHero.vue";
import { site } from "../content/site.js";

const page = site.pages.contact;
</script>

<template>
  <PageHero :hero="page.hero" />
  <InquiryForm />
</template>
