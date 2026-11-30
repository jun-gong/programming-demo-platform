<script setup>
defineProps({ viz: { type: Object, required: true } })

function nodeLabel(node) {
  return node.value !== undefined && node.value !== null
    ? `${node.label} → ${node.value}`
    : node.label
}
</script>

<template>
  <div class="viz-content recursion-viz">
    <div class="viz-caption">递归树 · 蓝色为当前层，橙色为等待返回的层，绿色为已返回</div>
    <svg class="recursion-svg" viewBox="0 0 420 340" role="img" aria-label="递归调用树">
      <g class="recursion-edges">
        <line
          v-for="i in viz.nodes.length - 1"
          :key="i"
          :x1="viz.nodes[i - 1].x + 50"
          :y1="viz.nodes[i - 1].y + 36"
          :x2="viz.nodes[i].x + 50"
          :y2="viz.nodes[i].y"
        />
      </g>
      <g
        v-for="node in viz.nodes"
        :key="node.id"
        class="recursion-node"
        :class="[node.state, { current: viz.active === node.id }]"
      >
        <rect :x="node.x" :y="node.y" width="100" height="36" rx="8" />
        <text :x="node.x + 50" :y="node.y + 23" text-anchor="middle">{{ nodeLabel(node) }}</text>
      </g>
    </svg>
    <div class="recursion-stack">
      <span class="stack-label">调用栈</span>
      <span v-for="(frame, i) in viz.stack" :key="i" class="stack-chip">{{ frame }}</span>
      <span v-if="viz.stack.length === 0" class="stack-label">（空）</span>
    </div>
    <div v-if="viz.result !== null && viz.result !== undefined" class="return-badge">
      最终结果：{{ viz.result }}
    </div>
    <div class="viz-tip">基线条件：n ≤ 1 直接返回 1；递归步骤：n × 阶乘(n-1)，规模逐层缩小。</div>
  </div>
</template>
