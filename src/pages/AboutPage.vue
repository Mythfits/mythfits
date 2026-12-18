<script setup>
import CtaCallout from "../components/CtaCallout.vue";
import PageHero from "../components/PageHero.vue";
import ProcessSteps from "../components/ProcessSteps.vue";
import { site } from "../content/site.js";

const page = site.pages.about;
</script>

<template>
  <PageHero :hero="page.hero" />

  <section class="section">
    <div class="shell">
      <div class="intro-grid">
        <div>
          <p class="eyebrow">{{ page.people.eyebrow }}</p>
          <h2>{{ page.people.title }}</h2>
        </div>
        <p>{{ page.people.text }}</p>
      </div>
      <ul class="team-grid">
        <li v-for="founder in site.founders" :key="founder.name" class="person">
          <h3>{{ founder.name }}</h3>
          <p>{{ founder.about }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section dark">
    <div class="shell">
      <p class="eyebrow">{{ page.philosophy.eyebrow }}</p>
      <h2>{{ page.philosophy.title }}</h2>
      <p class="lede">{{ page.philosophy.lede }}</p>
      <ProcessSteps :steps="page.philosophy.values" :ordered="false" />
    </div>
  </section>

  <CtaCallout :callout="page.callout" />
</template>
