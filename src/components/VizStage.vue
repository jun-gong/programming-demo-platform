<script setup>
import VarBoxViz from '../vis/VarBoxViz.vue'
import FlowchartViz from '../vis/FlowchartViz.vue'
import LoopViz from '../vis/LoopViz.vue'
import ArrayViz from '../vis/ArrayViz.vue'
import CallStackViz from '../vis/CallStackViz.vue'
import RecursionTreeViz from '../vis/RecursionTreeViz.vue'
import SortViz from '../vis/SortViz.vue'
import SearchViz from '../vis/SearchViz.vue'
import TraceViz from '../vis/TraceViz.vue'
import StructCardViz from '../vis/StructCardViz.vue'
import StructArrayViz from '../vis/StructArrayViz.vue'
import PointerViz from '../vis/PointerViz.vue'
import PointerArrayViz from '../vis/PointerArrayViz.vue'
import PointerParamViz from '../vis/PointerParamViz.vue'

defineProps({ viz: { type: Object, required: true } })

const components = {
  varbox: VarBoxViz,
  flowchart: FlowchartViz,
  loop: LoopViz,
  array: ArrayViz,
  callstack: CallStackViz,
  recursion: RecursionTreeViz,
  sort: SortViz,
  search: SearchViz,
  trace: TraceViz,
  structcard: StructCardViz,
  structarray: StructArrayViz,
  pointer: PointerViz,
  pointerarray: PointerArrayViz,
  pointerparam: PointerParamViz
}
</script>

<template>
  <div class="viz-body">
    <component :is="components[viz.type]" v-if="components[viz.type]" :viz="viz" />
    <div v-else class="empty-hint">暂无可视化组件：{{ viz.type }}</div>
  </div>
</template>
