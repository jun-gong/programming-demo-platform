<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content structcard-viz">
    <div class="viz-caption">记录 · {{ viz.typeName || '记录' }} · 用「记录名.字段名」访问</div>
    <div v-if="!viz.instances || viz.instances.length === 0" class="empty-hint">尚未创建记录变量</div>
    <div class="struct-cards">
      <div v-for="inst in viz.instances" :key="inst.label" class="struct-card">
        <div class="struct-card-head">
          <strong>{{ inst.label }}</strong>
          <span class="struct-type">: {{ viz.typeName || '记录' }}</span>
        </div>
        <div
          v-for="field in inst.fields"
          :key="field.name"
          class="struct-field"
          :class="{ changed: field.changed }"
        >
          <span class="field-name">{{ field.name }}</span>
          <span class="field-arrow">→</span>
          <span class="field-value">{{ field.value }}</span>
        </div>
      </div>
    </div>
    <div class="viz-tip">记录把不同类型的数据打包成一个整体；字段有名字，语义比下标更清晰。</div>
  </div>
</template>
