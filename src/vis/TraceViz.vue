<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content trace-viz">
    <div class="viz-caption">真实执行 · 逐步生成的状态快照</div>
    <div class="trace-block">
      <div class="trace-title">输出控制台</div>
      <div class="console-box">
        <div v-for="(line, i) in viz.output" :key="i" class="console-line">
          <span class="console-prompt">›</span> {{ line }}
        </div>
        <div v-if="viz.output.length === 0" class="empty-hint">（暂无输出）</div>
      </div>
    </div>
    <div v-if="Object.keys(viz.arrays || {}).length > 0" class="trace-block">
      <div class="trace-title">数组</div>
      <div v-for="(values, name) in viz.arrays" :key="name" class="trace-array">
        <span class="trace-array-name">{{ name }}</span>
        <div class="trace-array-cells">
          <div v-for="(value, i) in values" :key="i" class="trace-array-cell">{{ value }}</div>
        </div>
      </div>
    </div>
    <div v-if="viz.records && viz.records.length > 0" class="trace-block">
      <div class="trace-title">记录变量（字段变化会闪烁）</div>
      <div class="trace-records">
        <div v-for="rec in viz.records" :key="rec.label" class="struct-card">
          <div class="struct-card-head">
            <strong>{{ rec.label }}</strong>
            <span class="struct-type">: {{ rec.typeName }}</span>
          </div>
          <div
            v-for="field in rec.fields"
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
    </div>
    <div class="trace-block">
      <div class="trace-title">执行轨迹（最近 8 步）</div>
      <div class="event-list">
        <div v-for="(event, i) in viz.events" :key="i" class="event-row" :class="{ latest: i === viz.events.length - 1 }">
          <span class="event-line">第 {{ event.line }} 行</span>
          <span>{{ event.text }}</span>
        </div>
        <div v-if="viz.events.length === 0" class="empty-hint">（尚未执行）</div>
      </div>
    </div>
  </div>
</template>
