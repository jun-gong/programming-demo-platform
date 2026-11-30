<script setup>
import { computed } from 'vue'

const props = defineProps({ viz: { type: Object, required: true } })

function address(index) {
  const base = parseInt(props.viz.baseAddress, 16)
  return '0x' + (base + index * 4).toString(16).toUpperCase()
}
</script>

<template>
  <div class="viz-content pointerarray-viz">
    <div class="viz-caption">{{ viz.title }} · 元素连续存放，地址依次 +4</div>
    <div class="ptr-array-cells">
      <div
        v-for="(value, index) in viz.values"
        :key="index"
        class="ptr-cell"
        :class="{ target: index === viz.targetIndex, current: index === viz.index }"
      >
        <div class="ptr-marker">{{ index === viz.index ? 'p' : '' }}</div>
        <div class="ptr-addr">{{ address(index) }}</div>
        <div class="ptr-value">{{ value }}</div>
        <div class="ptr-index">a[{{ index }}]</div>
      </div>
    </div>
    <div class="pointer-status">{{ viz.status }}</div>
    <div class="viz-tip">p + i ↔ &amp;a[i]，*(p + i) ↔ a[i]；指针移动按元素大小前进。</div>
  </div>
</template>
