<script setup>
import CtaCallout from "../components/CtaCallout.vue";
import PageHero from "../components/PageHero.vue";
import ProductPreview from "../components/ProductPreview.vue";
import { site } from "../content/site.js";

const page = site.pages.work;
</script>

<template>
  <PageHero :hero="page.hero" />

  <section class="section">
    <div class="shell">
      <article v-for="product in site.products" :id="product.id" :key="product.id" class="work-detail">
        <ProductPreview :product="product" />
        <div>
          <p class="eyebrow">{{ product.tag }}</p>
          <h2>{{ product.name }}</h2>
          <p class="work-tagline">{{ product.tagline }}</p>
          <p>{{ product.summary }}</p>
          <p>
            <strong>{{ page.demonstratesLabel }}</strong>
            {{ product.demonstrates }}
          </p>
        </div>
      </article>
    </div>
  </section>

  <CtaCallout :callout="page.callout" />
</template>
