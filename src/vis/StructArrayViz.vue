<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content structarray-viz">
    <div class="viz-caption">记录数组 · 每个元素是一条记录，用 学生表[i].字段 访问</div>
    <table class="struct-table">
      <thead>
        <tr>
          <th>下标</th>
          <th v-for="field in viz.fields" :key="field">{{ field }}</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(record, index) in viz.records"
          :key="index"
          :class="{ current: index === viz.currentIndex, best: index === viz.bestIndex }"
        >
          <td class="index-cell">[{{ index }}]</td>
          <td v-for="field in viz.fields" :key="field">{{ record[field] }}</td>
        </tr>
      </tbody>
    </table>
    <div class="struct-legend">
      <span><i class="legend-box current"></i>当前比较</span>
      <span><i class="legend-box max"></i>当前最优</span>
    </div>
    <div class="viz-tip">记录数组 = 数组 + 记录：既有下标的遍历能力，又有字段名的可读性。</div>
  </div>
</template>
