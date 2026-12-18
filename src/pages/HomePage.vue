<script setup>
import ActionLinks from "../components/ActionLinks.vue";
import CtaCallout from "../components/CtaCallout.vue";
import HeadingText from "../components/HeadingText.vue";
import HomeHero from "../components/HomeHero.vue";
import ProcessSteps from "../components/ProcessSteps.vue";
import ProductPreview from "../components/ProductPreview.vue";
import { site } from "../content/site.js";

const page = site.pages.home;
</script>

<template>
  <HomeHero :hero="page.hero" />

  <section class="section">
    <div class="shell">
      <div class="intro-grid">
        <div>
          <p class="eyebrow">{{ page.different.eyebrow }}</p>
          <h2><HeadingText :segments="page.different.title" /></h2>
        </div>
        <p>{{ page.different.text }}</p>
      </div>
      <ul class="pillars">
        <li v-for="pillar in page.different.pillars" :key="pillar.label" class="pillar">
          <p class="pillar-label">{{ pillar.label }}</p>
          <h3>{{ pillar.title }}</h3>
          <p>{{ pillar.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <section class="section dark">
    <div class="shell split">
      <div>
        <p class="eyebrow">{{ page.capabilities.eyebrow }}</p>
        <h2><HeadingText :segments="page.capabilities.title" /></h2>
        <p class="lede">{{ page.capabilities.lede }}</p>
        <ActionLinks :actions="[page.capabilities.action]" />
      </div>
      <ul class="capability-list">
        <li v-for="capability in site.capabilities" :key="capability.id" class="capability">
          <span class="capability-mark" aria-hidden="true">+</span>
          <div>
            <h3>{{ capability.title }}</h3>
            <p>{{ capability.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="shell">
      <div class="work-heading">
        <div>
          <p class="eyebrow">{{ page.work.eyebrow }}</p>
          <h2><HeadingText :segments="page.work.title" /></h2>
          <p>{{ page.work.text }}</p>
        </div>
        <ActionLinks :actions="[page.work.action]" />
      </div>
      <ul class="work-grid">
        <li v-for="product in site.products" :key="product.id">
          <a class="work-card" :href="`/work#${product.id}`">
            <ProductPreview :product="product" sizes="(min-width: 951px) 33vw, 100vw" />
            <div class="work-info">
              <p class="work-tag">{{ product.tag }}</p>
              <h3>{{ product.name }}</h3>
              <p>{{ product.tagline }}</p>
              <span class="text-link">{{ page.work.cardLink }}</span>
            </div>
          </a>
        </li>
      </ul>
    </div>
  </section>

  <section class="section dark">
    <div class="shell">
      <p class="eyebrow">{{ page.process.eyebrow }}</p>
      <h2>{{ page.process.title }}</h2>
      <p class="lede">{{ page.process.lede }}</p>
      <ProcessSteps :steps="site.process" />
    </div>
  </section>

  <section class="section section-cream">
    <div class="shell split split-center">
      <div>
        <p class="eyebrow">{{ page.founders.eyebrow }}</p>
        <h2><HeadingText :segments="page.founders.title" /></h2>
        <p class="lede">{{ page.founders.lede }}</p>
        <p class="follow">{{ page.founders.text }}</p>
        <ActionLinks :actions="[page.founders.action]" />
      </div>
      <ul class="founder-profiles">
        <li v-for="founder in site.founders" :key="founder.name" class="founder-profile">
          <h3>{{ founder.name }}</h3>
          <p>{{ founder.strengths }}</p>
        </li>
      </ul>
    </div>
  </section>

  <CtaCallout :callout="page.callout" />
</template>
