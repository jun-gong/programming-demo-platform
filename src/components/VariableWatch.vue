<script setup>
import { computed } from 'vue'

const props = defineProps({
  vars: { type: Object, required: true },
  changedKeys: { type: Array, required: true },
  revision: { type: Number, required: true }
})

const entries = computed(() => Object.entries(props.vars))
function format(value) {
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}
</script>

<template>
  <div class="vars-body">
    <div v-if="entries.length === 0" class="empty-hint">暂无变量</div>
    <div
      v-for="([key, value], index) in entries"
      :key="key + '-' + (changedKeys.includes(key) ? revision : 'fixed')"
      class="var-row"
      :class="{ changed: changedKeys.includes(key) }"
      :style="{ animationDelay: index * 60 + 'ms' }"
    >
      <span class="var-name">{{ key }}</span>
      <span class="var-arrow">→</span>
      <span class="var-value">{{ format(value) }}</span>
    </div>
    <div class="vars-foot">共 {{ entries.length }} 个变量</div>
  </div>
</template>
