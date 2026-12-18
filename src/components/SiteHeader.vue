<script setup>
import { onBeforeUnmount, onMounted, ref } from "vue";
import { site } from "../content/site.js";
import BrandLink from "./BrandLink.vue";

defineProps({
  current: { type: String, required: true },
});

const open = ref(false);
const menuToggle = ref(null);

function onKeydown(event) {
  if (event.key !== "Escape" || !open.value) return;
  open.value = false;
  menuToggle.value.focus();
}

onMounted(() => document.addEventListener("keydown", onKeydown));
onBeforeUnmount(() => document.removeEventListener("keydown", onKeydown));
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header dark">
    <div class="shell header-bar">
      <BrandLink />

      <button
        ref="menuToggle"
        class="menu-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="site-nav"
        @click="open = !open"
      >
        {{ open ? "Close" : "Menu" }}
      </button>

      <nav id="site-nav" class="site-nav" :class="{ open }" aria-label="Main navigation">
        <a
          v-for="item in site.nav"
          :key="item.href"
          :href="item.href"
          :class="{ button: item.cta }"
          :aria-current="item.href === current ? 'page' : undefined"
        >
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>
