<script setup>
// One item on the pinboard. Wide screens: placed at (x, y) px from the
// board's top-left. Narrow screens: items stack in a column instead.
const props = defineProps({
  x: { type: Number, default: 0 },
  y: { type: Number, default: 0 },
  width: { type: Number, default: null }, // px; leave empty to fit content
  rotate: { type: Number, default: 0 }, // degrees, e.g. -3
  note: { type: Boolean, default: false } // white paper card for text
})
</script>

<template>
  <div
    class="pin"
    :class="{ 'pin-note': note }"
    :style="{
      '--x': `${x}px`,
      '--y': `${y}px`,
      '--rotate': `${rotate}deg`,
      width: width ? `${width}px` : null
    }"
  >
    <slot />
  </div>
</template>
