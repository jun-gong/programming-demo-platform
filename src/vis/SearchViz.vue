<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content search-viz">
    <div class="viz-caption">二分查找 · 前提：数组必须有序</div>
    <div class="target-chip">目标 target = {{ viz.target }}</div>
    <div class="search-status">{{ viz.status }}</div>
    <div class="search-cells">
      <div
        v-for="(value, index) in viz.values"
        :key="index"
        class="search-cell"
        :class="{
          eliminated: viz.eliminated.includes(index),
          mid: index === viz.mid,
          found: index === viz.found
        }"
      >
        <div class="pointer-row">
          <span v-if="index === viz.low" class="pointer low">low</span>
          <span v-if="index === viz.high" class="pointer high">high</span>
          <span v-if="index === viz.mid" class="pointer mid">mid</span>
        </div>
        <div class="search-value">{{ value }}</div>
        <div class="search-index">{{ index }}</div>
      </div>
    </div>
    <div class="viz-tip">比较 a[mid] 与 target：相等则命中；更小则丢掉左半侧；更大则丢掉右半侧。</div>
  </div>
</template>
