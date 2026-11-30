<script setup>
import { computed } from 'vue'

const props = defineProps({
  demo: { type: Object, required: true },
  language: { type: String, required: true }, // pseudo | c | python
  activeLine: { type: Number, default: null },
  skipped: { type: Array, default: () => [] }
})
const emit = defineEmits(['update:language'])

const tabs = computed(() => {
  const all = [
    { id: 'pseudo', label: '伪代码' },
    { id: 'c', label: 'C' },
    { id: 'python', label: 'Python' }
  ]
  // 指针是 C 层概念，Python 没有对应语法
  return props.demo.noPython ? all.filter(tab => tab.id !== 'python') : all
})
const tabNote = computed(() =>
  props.demo.noPython ? 'Python 无指针概念' : '伪代码为教学主线'
)

const lines = computed(() =>
  props.language === 'pseudo'
    ? props.demo.pseudocode
    : props.demo.languages[props.language] || props.demo.pseudocode
)

// 伪代码行号 -> 当前语言行号
const lineMap = computed(() =>
  props.language === 'pseudo' ? null : props.demo.lineMap?.[props.language]
)
const targetLine = computed(() => {
  if (props.activeLine === null || props.activeLine === undefined) return null
  if (!lineMap.value) return props.activeLine
  return lineMap.value[props.activeLine] ?? props.activeLine
})
// 被跳过的分支行也要映射到当前语言的对应行
const targetSkipped = computed(() =>
  lineMap.value ? props.skipped.map(i => lineMap.value[i] ?? i) : props.skipped
)
</script>

<template>
  <div class="code-wrap">
    <div class="tabbar">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="tab"
        :class="{ active: language === tab.id }"
        @click="emit('update:language', tab.id)"
      >
        {{ tab.label }}
      </button>
      <span class="tab-note">{{ tabNote }}</span>
    </div>
    <div class="code-lines">
      <div
        v-for="(line, index) in lines"
        :key="language + '-' + index"
        class="code-line"
        :class="{ active: index === targetLine, skipped: targetSkipped.includes(index) }"
      >
        <span class="line-no">{{ index + 1 }}</span>
        <code>{{ line }}</code>
      </div>
    </div>
  </div>
</template>
