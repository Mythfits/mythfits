<script setup>
/**
 * Illustrated concept panels from the V2 design reference. They are drawings,
 * not screenshots, and each carries a visible "Interface concept" label.
 * Replace a panel with an approved screenshot by rendering an image for that product.
 */
defineProps({
  product: { type: Object, required: true },
});

const hearthNodes = [
  { label: "Tinker Town", left: "50%", top: "20%" },
  { label: "Nature", left: "76%", top: "32%" },
  { label: "Knowledge", left: "83%", top: "57%" },
  { label: "Movement", left: "70%", top: "82%" },
  { label: "The Kitchen", left: "34%", top: "82%" },
  { label: "Art & Craft", left: "17%", top: "57%" },
  { label: "Serenity", left: "24%", top: "32%" },
];
</script>

<template>
  <div class="preview" :class="`preview-${product.id}`" role="img" :aria-label="product.previewLabel">
    <small>Interface concept</small>

    <div v-if="product.id === 'pta'" class="mock-window mock-pta">
      <div class="mock-top"><i></i><i></i><i></i></div>
      <div class="pta-head"><b>YourPTA</b><span>Home &nbsp; Events &nbsp; Volunteer</span></div>
      <div class="pta-hero">
        <strong>More time for your community.</strong>
        <span>Connect. Support. Get involved.</span>
        <span class="mock-pill">Get involved</span>
      </div>
      <div class="pta-row">
        <div>Upcoming events</div>
        <div>Volunteer</div>
        <div>Stay connected</div>
      </div>
    </div>

    <div v-else-if="product.id === 'forge'" class="mock-window mock-forge">
      <div class="mock-top"><i></i><i></i><i></i></div>
      <div class="forge-title">THE FORGE &nbsp; / &nbsp; Operations</div>
      <div class="forge-body">
        <div class="forge-aside">
          <div>Overview</div>
          <div>Products</div>
          <div>Tasks</div>
          <div>Knowledge</div>
        </div>
        <div class="forge-main">
          <b>Product delivery</b>
          <div class="kanban">
            <div>To do<span>Define scope</span><span>Review priorities</span></div>
            <div>In progress<span>Build feature</span><span>Validate flow</span></div>
            <div>Verification<span>Review release</span></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="product.id === 'hearth'" class="mock-window mock-hearth">
      <span class="hearth-label">THE HEARTH</span>
      <div class="hearth-ring"></div>
      <div class="hearth-ember"></div>
      <span
        v-for="node in hearthNodes"
        :key="node.label"
        class="hearth-node"
        :style="{ left: node.left, top: node.top }"
      >
        {{ node.label }}
      </span>
    </div>
  </div>
</template>
