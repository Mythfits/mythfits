<script setup>
/**
 * A product screenshot. `sizes` tells the browser how wide the image is drawn,
 * so the homepage cards load the small file and the Work page the large one.
 */
defineProps({
  product: { type: Object, required: true },
  sizes: { type: String, default: "(min-width: 951px) 50vw, 100vw" },
});
</script>

<template>
  <div class="preview">
    <img
      :src="product.screenshot.src"
      :srcset="product.screenshot.srcset"
      :sizes="sizes"
      :width="product.screenshot.width"
      :height="product.screenshot.height"
      :alt="product.screenshot.alt"
      loading="lazy"
      decoding="async"
    />
  </div>
</template>
