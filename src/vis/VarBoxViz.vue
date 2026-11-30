<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content varbox-viz">
    <div class="viz-caption">内存中的变量盒 · 每个变量有独立的存储空间</div>
    <div class="varbox-row">
      <div v-for="box in viz.boxes" :key="box.name" class="varbox" :class="{ changed: box.changed }">
        <div class="varbox-name">{{ box.name }}</div>
        <div class="varbox-value">{{ box.value }}</div>
        <div v-if="box.from" class="varbox-from">拷贝自 {{ box.from }}</div>
      </div>
      <div v-if="viz.boxes.length === 0" class="empty-hint">尚未创建变量</div>
    </div>
    <div class="viz-tip">提示：赋值 b ← a 复制的是值，修改 a 不会影响 b。</div>
  </div>
</template>
