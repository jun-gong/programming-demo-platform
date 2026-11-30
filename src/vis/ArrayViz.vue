<script setup>
defineProps({ viz: { type: Object, required: true } })

function address(index) {
  return '0x' + (0x1000 + index * 4).toString(16).toUpperCase()
}
function cellClass(index, viz) {
  return {
    max: index === viz.maxIndex,
    current: index === viz.currentIndex,
    checked: viz.maxIndex !== null && index < viz.maxIndex && index !== viz.currentIndex
  }
}
</script>

<template>
  <div class="viz-content array-viz">
    <div class="viz-caption">数组内存格 · 下标从 0 开始，元素连续存放</div>
    <div class="champion">
      <span>当前擂主 max</span>
      <strong>{{ viz.maxValue ?? '—' }}</strong>
      <span v-if="viz.maxIndex !== null" class="champion-index">a[{{ viz.maxIndex }}]</span>
    </div>
    <div class="array-cells">
      <div
        v-for="(value, index) in viz.values"
        :key="index"
        class="array-cell"
        :class="cellClass(index, viz)"
      >
        <div class="cell-index">{{ index }}</div>
        <div class="cell-value">{{ value }}</div>
        <div class="cell-address">{{ address(index) }}</div>
      </div>
    </div>
    <div class="array-legend">
      <span><i class="legend-box current"></i>当前比较元素</span>
      <span><i class="legend-box max"></i>当前最大值</span>
    </div>
    <div class="viz-tip">a[i] 的地址 = 首地址 + i × 元素大小，因此随机访问很快。</div>
  </div>
</template>
