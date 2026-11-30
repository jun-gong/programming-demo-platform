<script setup>
import { computed } from 'vue'

const props = defineProps({ viz: { type: Object, required: true } })
const progress = computed(() => {
  const i = props.viz.i
  if (!i) return 0
  return Math.min(100, (Math.min(i, props.viz.n) / props.viz.n) * 100)
})
</script>

<template>
  <div class="viz-content loop-viz">
    <div class="viz-caption">循环迭代 · 每轮把循环变量累加进 sum</div>
    <div v-if="viz.warning" class="loop-warning" :class="{ danger: viz.danger }">
      ⚠ {{ viz.warning }}
    </div>
    <div class="loop-stats">
      <div class="stat"><span>n（目标）</span><strong>{{ viz.n }}</strong></div>
      <div class="stat"><span>i（当前）</span><strong>{{ viz.i ?? '—' }}</strong></div>
      <div class="stat highlight"><span>sum（累加和）</span><strong>{{ viz.sum ?? '—' }}</strong></div>
    </div>
    <div class="progress-track"><div class="progress-fill" :style="{ width: progress + '%' }"></div></div>
    <div class="loop-table-wrap">
      <table class="loop-table">
        <thead>
          <tr><th>轮次</th><th>循环变量</th><th>累加前</th><th>累加后</th></tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in viz.rows" :key="index" :class="{ latest: index === viz.rows.length - 1 }">
            <td>{{ index + 1 }}</td>
            <td>{{ row.i }}</td>
            <td>{{ row.before }}</td>
            <td>{{ row.after }}</td>
          </tr>
          <tr v-if="viz.rows.length === 0"><td colspan="4" class="empty-hint">等待循环开始…</td></tr>
        </tbody>
      </table>
    </div>
    <div class="viz-tip">不变量：每轮结束后，sum 等于 1 到当前 i 的和。</div>
  </div>
</template>
