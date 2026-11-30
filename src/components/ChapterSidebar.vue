<script setup>
defineProps({
  chapters: { type: Array, required: true },
  currentId: { type: String, required: true }
})
const emit = defineEmits(['select'])
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-caption">课程目录</div>
    <div v-for="chapter in chapters" :key="chapter.id" class="chapter">
      <div class="chapter-title">
        {{ chapter.title }}
        <span v-if="chapter.locked" class="lock">{{ chapter.note }}</span>
      </div>
      <template v-if="chapter.demos">
        <button
          v-for="d in chapter.demos"
          :key="d.id"
          class="demo-link"
          :class="{ active: d.id === currentId }"
          @click="emit('select', d.id)"
        >
          <span class="dot"></span>
          {{ d.title }}
        </button>
      </template>
      <div v-else class="placeholder">即将上线</div>
    </div>
    <div class="sidebar-foot">阶段 1 · 演示教学平台</div>
  </aside>
</template>
