<script setup>
import { computed } from 'vue'

const props = defineProps({ viz: { type: Object, required: true } })

function diamondPoints(node) {
  const { cx, cy, rx, ry } = node
  return `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`
}
function nodeClass(id) {
  return { active: props.viz.active === id }
}
</script>

<template>
  <div class="viz-content flowchart-viz">
    <div class="viz-caption">流程图 · 高亮框表示当前执行到的节点</div>
    <svg class="flowchart-svg" viewBox="0 0 460 520" role="img" aria-label="分支结构流程图">
      <defs>
        <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="3" orient="auto">
          <polygon points="0 0, 8 3, 0 6" fill="currentColor" />
        </marker>
      </defs>

      <g class="flow-edge">
        <polyline
          v-for="(edge, index) in viz.edges"
          :key="index"
          :points="edge.points.map(p => p.join(',')).join(' ')"
          marker-end="url(#arrowhead)"
        />
        <text v-for="(edge, index) in viz.edges" :key="'l' + index" :x="edge.labelX" :y="edge.labelY">
          {{ edge.label }}
        </text>
      </g>

      <g v-for="node in viz.nodes" :key="node.id" :class="nodeClass(node.id)">
        <rect
          v-if="node.type === 'box'"
          class="flow-node"
          :x="node.x"
          :y="node.y"
          :width="node.w"
          :height="node.h"
          rx="6"
        />
        <polygon
          v-else
          class="flow-node"
          :points="diamondPoints(node)"
        />
        <text
          class="flow-label"
          :x="node.type === 'box' ? node.x + node.w / 2 : node.cx"
          :y="node.type === 'box' ? node.y + node.h / 2 + 5 : node.cy + 5"
          text-anchor="middle"
        >
          {{ node.label }}
        </text>
      </g>
    </svg>
  </div>
</template>
