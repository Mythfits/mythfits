<script setup>
import CtaCallout from "../components/CtaCallout.vue";
import PageHero from "../components/PageHero.vue";
import ProcessSteps from "../components/ProcessSteps.vue";
import { site } from "../content/site.js";

const page = site.pages.capabilities;
</script>

<template>
  <PageHero :hero="page.hero" />

  <section class="section">
    <div class="shell">
      <article
        v-for="capability in site.capabilities"
        :id="capability.id"
        :key="capability.id"
        class="service-detail"
      >
        <div>
          <p class="eyebrow">{{ capability.eyebrow }}</p>
          <h2>{{ capability.title }}</h2>
          <p>{{ capability.text }}</p>
        </div>
        <div>
          <h3>{{ page.examplesTitle }}</h3>
          <ul>
            <li v-for="example in capability.examples" :key="example">{{ example }}</li>
          </ul>
        </div>
      </article>
    </div>
  </section>

  <section class="section dark">
    <div class="shell">
      <p class="eyebrow">{{ page.approach.eyebrow }}</p>
      <h2>{{ page.approach.title }}</h2>
      <p class="lede">{{ page.approach.lede }}</p>
      <ProcessSteps :steps="site.process" />
    </div>
  </section>

  <CtaCallout :callout="page.callout" />
</template>
