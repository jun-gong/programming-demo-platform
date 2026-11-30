<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { quizChapters, questions } from '../data/quiz.js'

const chapter = ref('all')
const index = ref(0)
const answers = reactive({})
const revealed = reactive({})
const fillValue = ref('')

const filtered = computed(() =>
  chapter.value === 'all' ? questions : questions.filter(q => q.chapter === chapter.value)
)
const current = computed(() => filtered.value[index.value] || null)
const correctCount = computed(() =>
  filtered.value.filter(q => revealed[q.id] && answers[q.id] === q.answer).length
)
const answeredCount = computed(() => filtered.value.filter(q => revealed[q.id]).length)

function chapterTitle(id) {
  return quizChapters.find(c => c.id === id)?.title || id
}
function typeLabel(type) {
  return { choice: '单选题', bool: '判断题', fill: '填空题' }[type] || type
}
function choose(option) {
  if (!current.value || revealed[current.value.id]) return
  answers[current.value.id] = option
  revealed[current.value.id] = true
  saveBest()
}
function submitFill() {
  if (!current.value || revealed[current.value.id]) return
  const value = fillValue.value.trim()
  if (!value) return
  answers[current.value.id] = value
  revealed[current.value.id] = true
  saveBest()
}
const bestScore = ref(0)
function refreshBest() {
  try {
    bestScore.value = Number(localStorage.getItem(`programming-demo-quiz-best-${chapter.value}`) || 0)
  } catch {
    bestScore.value = 0
  }
}
function saveBest() {
  const key = `programming-demo-quiz-best-${chapter.value}`
  const best = Number(localStorage.getItem(key) || 0)
  if (correctCount.value > best) {
    localStorage.setItem(key, String(correctCount.value))
    bestScore.value = correctCount.value
  }
}
refreshBest()
function goNext() {
  if (index.value < filtered.value.length - 1) index.value++
}
function goPrev() {
  if (index.value > 0) index.value--
}
function restart() {
  filtered.value.forEach(q => {
    delete answers[q.id]
    delete revealed[q.id]
  })
  index.value = 0
}
watch(chapter, () => { index.value = 0; refreshBest() })
watch(current, q => { fillValue.value = q ? (answers[q.id] || '') : '' }, { immediate: true })

function optionClass(option) {
  if (!current.value || !revealed[current.value.id]) return {}
  return {
    right: option === current.value.answer,
    wrong: option === answers[current.value.id] && option !== current.value.answer
  }
}
</script>

<template>
  <div class="quiz">
    <div class="lab-head">
      <span class="chapter-tag">练习自测</span>
      <h2>随堂练习：选择、判断与填空</h2>
      <p>作答后立即显示正误与解析，帮助巩固演示中的概念。</p>
    </div>

    <div class="quiz-tabs">
      <button
        class="speed"
        :class="{ active: chapter === 'all' }"
        @click="chapter = 'all'"
      >全部</button>
      <button
        v-for="c in quizChapters"
        :key="c.id"
        class="speed"
        :class="{ active: chapter === c.id }"
        @click="chapter = c.id"
      >{{ c.title }}</button>
    </div>

    <div class="quiz-layout">
      <section class="panel quiz-card">
        <template v-if="current">
          <div class="quiz-meta">
            <span>第 {{ index + 1 }} / {{ filtered.length }} 题</span>
            <span class="quiz-type">{{ typeLabel(current.type) }}</span>
            <span>{{ chapterTitle(current.chapter) }}</span>
          </div>
          <h3 class="quiz-question">{{ current.q }}</h3>

          <div v-if="current.type !== 'fill'" class="quiz-options">
            <button
              v-for="option in current.options"
              :key="option"
              class="quiz-option"
              :class="optionClass(option)"
              @click="choose(option)"
            >
              <span class="option-tag">{{ current.options.indexOf(option) + 1 }}</span>
              {{ option }}
            </button>
          </div>
          <div v-else class="quiz-fill">
            <input
              v-model="fillValue"
              class="fill-input"
              type="text"
              placeholder="输入答案后按回车或点击提交"
              :disabled="revealed[current.id]"
              @keyup.enter="submitFill()"
            />
            <button class="primary" :disabled="revealed[current.id]" @click="submitFill()">提交</button>
          </div>

          <div v-if="revealed[current.id]" class="quiz-feedback" :class="{ ok: answers[current.id] === current.answer }">
            <strong>{{ answers[current.id] === current.answer ? '✓ 回答正确' : '✕ 回答错误' }}</strong>
            <span v-if="answers[current.id] !== current.answer">正确答案：{{ current.answer }}</span>
            <p>{{ current.explain }}</p>
          </div>

          <div class="quiz-actions">
            <button class="ghost" :disabled="index === 0" @click="goPrev">上一题</button>
            <button class="primary" :disabled="index === filtered.length - 1" @click="goNext">下一题</button>
            <button class="ghost" @click="restart">重新练习</button>
          </div>
        </template>
        <div v-else class="empty-hint">该章节暂无题目。</div>
      </section>

      <aside class="panel quiz-summary">
        <div class="panel-title">学习进度</div>
        <div class="score-ring">
          <strong>{{ correctCount }}</strong>
          <span>/ {{ filtered.length }} 题正确</span>
        </div>
        <div class="summary-row"><span>已作答</span><b>{{ answeredCount }} 题</b></div>
        <div class="summary-row"><span>本章最佳</span><b>{{ bestScore }} 题</b></div>
        <div class="summary-hint">best 成绩保存在本机浏览器中，可随时回来继续练习。</div>
      </aside>
    </div>
  </div>
</template>
