<script setup>
import { computed } from 'vue'

const props = defineProps({ viz: { type: Object, required: true } })

const targetIndex = computed(() =>
  props.viz.cells.findIndex(cell => cell.address === props.viz.targetAddress)
)
const arrowPath = computed(() => {
  if (targetIndex.value === -1) return ''
  const fromY = 20 + (props.viz.cells.length - 1) * 80 + 26
  const toY = 20 + targetIndex.value * 80 + 26
  return `M 260 ${fromY} C 350 ${fromY}, 350 ${toY}, 260 ${toY}`
})
</script>

<template>
  <div class="viz-content pointer-viz">
    <div class="viz-caption">{{ viz.title }} · 箭头表示指针保存的地址指向谁</div>
    <svg class="pointer-svg" viewBox="0 0 460 230" role="img" aria-label="指针内存示意图">
      <defs>
        <marker id="pointer-arrowhead" markerWidth="9" markerHeight="9" refX="8" refY="3" orient="auto">
          <polygon points="0 0, 9 3, 0 6" fill="var(--accent)" />
        </marker>
      </defs>
      <path
        v-if="arrowPath"
        class="pointer-arrow"
        :d="arrowPath"
        marker-end="url(#pointer-arrowhead)"
      />
      <g
        v-for="(cell, index) in viz.cells"
        :key="cell.name"
        class="pointer-cell"
        :class="{ highlight: viz.highlight === cell.name, changed: cell.changed }"
      >
        <rect x="70" :y="20 + index * 80" width="190" height="52" rx="8" />
        <text class="pointer-addr" x="16" :y="52 + index * 80">{{ cell.address }}</text>
        <text class="pointer-name" x="86" :y="52 + index * 80">{{ cell.name }}</text>
        <text class="pointer-value" x="238" :y="52 + index * 80">{{ cell.value }}</text>
      </g>
    </svg>
    <div class="pointer-status">{{ viz.status }}</div>
    <div class="viz-tip">&amp; 取得变量的地址，* 取地址上存放的值；二者互逆。</div>
  </div>
</template>
