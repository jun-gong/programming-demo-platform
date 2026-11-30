<script setup>
defineProps({
  text: { type: String, required: true },
  log: { type: String, default: '' }
})
</script>

<template>
  <div class="narration-body">
    <div class="narration-quote">“</div>
    <p class="narration-text">{{ text }}</p>
    <div v-if="log" class="log-line">
      <span class="log-tag">执行记录</span>
      <code>{{ log }}</code>
    </div>
  </div>
</template>
