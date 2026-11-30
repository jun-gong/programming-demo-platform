<script setup>
import { computed } from 'vue'

const props = defineProps({ viz: { type: Object, required: true } })
const maxValue = computed(() => Math.max(...props.viz.values, 1))

function barClass(index) {
  return {
    comparing: props.viz.comparing.includes(index),
    swapped: props.viz.swapped.includes(index),
    sorted: props.viz.sortedFrom >= 0 && index >= props.viz.sortedFrom
  }
}
function height(value) {
  return Math.max(8, (value / maxValue.value) * 100)
}
</script>

<template>
  <div class="viz-content sort-viz">
    <div class="viz-caption">
      柱状图 · 第 {{ viz.pass + 1 }} 趟
      <span v-if="viz.i !== null && viz.i !== undefined">，比较下标 {{ viz.i }} 与 {{ viz.i + 1 }}</span>
    </div>
    <div class="bars">
      <div v-for="(value, index) in viz.values" :key="index" class="bar-col" :class="barClass(index)">
        <div class="bar-value">{{ value }}</div>
        <div class="bar" :style="{ height: height(value) + '%' }"></div>
        <div class="bar-index">{{ index }}</div>
      </div>
    </div>
    <div class="array-legend">
      <span><i class="legend-box current"></i>正在比较</span>
      <span><i class="legend-box max"></i>本步交换</span>
      <span><i class="legend-box sorted"></i>已排好</span>
    </div>
    <div class="viz-tip">每趟把未排序区间的最大值"浮"到右端；已排好的部分不再参与比较。</div>
  </div>
</template>
