<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { chapters, allDemos } from './data/demos/index.js'
import ChapterSidebar from './components/ChapterSidebar.vue'
import CodePanel from './components/CodePanel.vue'
import VariableWatch from './components/VariableWatch.vue'
import NarrationBar from './components/NarrationBar.vue'
import PlayerControls from './components/PlayerControls.vue'
import VizStage from './components/VizStage.vue'
import RunLab from './components/RunLab.vue'
import PracticeQuiz from './components/PracticeQuiz.vue'

// ---- 顶层视图 ----
const view = ref('teach') // teach | run | practice
const views = [
  { id: 'teach', label: '演示教学' },
  { id: 'run', label: '代码运行' },
  { id: 'practice', label: '练习自测' }
]

// ---- 播放器状态 ----
const currentId = ref(allDemos[0].id)
const demo = computed(() => allDemos.find(d => d.id === currentId.value) || allDemos[0])
const steps = computed(() => demo.value.steps)
const stepIndex = ref(0)
const step = computed(() => steps.value[stepIndex.value] || steps.value[0])
const playing = ref(false)
const speed = ref(1)
const language = ref('pseudo')
const theme = ref('light')
const sidebarOpen = ref(true)

// 与上一步比较，找出发生变化的变量（用于闪烁提示）
const prevVars = computed(() =>
  stepIndex.value > 0 ? steps.value[stepIndex.value - 1].vars || {} : {}
)
const changedKeys = computed(() => {
  const prev = prevVars.value
  const cur = step.value.vars || {}
  return Object.keys(cur).filter(k => prev[k] !== cur[k])
})

// ---- 自动播放 ----
let timer = null
function clearTimer() {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}
function setupTimer() {
  clearTimer()
  if (playing.value) {
    timer = setInterval(() => {
      if (stepIndex.value >= steps.value.length - 1) {
        playing.value = false
        clearTimer()
        return
      }
      stepIndex.value++
    }, 1800 / speed.value)
  }
}
watch([playing, speed, demo], setupTimer)

// ---- 控制动作 ----
function selectDemo(id) {
  currentId.value = id
  stepIndex.value = 0
  playing.value = false
  language.value = 'pseudo'
}
function next() {
  if (stepIndex.value < steps.value.length - 1) stepIndex.value++
  else playing.value = false
}
function prev() {
  if (stepIndex.value > 0) stepIndex.value--
}
function goto(index) {
  const i = Number(index)
  stepIndex.value = Math.max(0, Math.min(steps.value.length - 1, Number.isFinite(i) ? i : 0))
}
function togglePlay() {
  if (stepIndex.value >= steps.value.length - 1 && !playing.value) stepIndex.value = 0
  playing.value = !playing.value
}
function reset() {
  playing.value = false
  stepIndex.value = 0
}
function setSpeed(value) {
  speed.value = Number(value)
}
function toggleTheme() {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
}

// ---- 键盘快捷键 ----
function onKey(event) {
  if (view.value !== 'teach') return
  if (event.target instanceof HTMLInputElement) return
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    next()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    prev()
  } else if (event.key === ' ') {
    event.preventDefault()
    togglePlay()
  } else if (event.key.toLowerCase() === 'r') {
    reset()
  }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  clearTimer()
})
</script>

<template>
  <div class="app" :data-theme="theme">
    <header class="topbar">
      <div class="brand">
        <span class="brand-mark">∑</span>
        <div>
          <h1>程序设计基础 · 演示教学平台</h1>
          <p>伪代码主线 · 逐步可视化 · 课堂演示</p>
        </div>
      </div>
      <nav class="view-nav">
        <button
          v-for="item in views"
          :key="item.id"
          class="view-tab"
          :class="{ active: view === item.id }"
          @click="view = item.id"
        >{{ item.label }}</button>
      </nav>
      <div class="topbar-actions">
        <span class="kbd-hint">← → 单步 · 空格 播放 · R 重置</span>
        <button class="ghost" @click="sidebarOpen = !sidebarOpen">
          {{ sidebarOpen ? '隐藏目录' : '显示目录' }}
        </button>
        <button class="ghost" @click="toggleTheme">
          {{ theme === 'light' ? '深色' : '浅色' }}模式
        </button>
      </div>
    </header>

    <div v-if="view === 'teach'" class="workspace">
      <ChapterSidebar
        v-if="sidebarOpen"
        :chapters="chapters"
        :current-id="currentId"
        @select="selectDemo"
      />

      <main class="main">
        <div class="demo-head">
          <div>
            <span class="chapter-tag">{{ demo.chapter }}</span>
            <h2>{{ demo.title }}</h2>
            <div class="concepts">
              <span v-for="c in demo.concepts" :key="c">{{ c }}</span>
            </div>
          </div>
          <div class="step-badge">步骤 {{ stepIndex + 1 }} / {{ steps.length }}</div>
        </div>

        <div class="stage-grid">
          <section class="panel code-panel">
            <div class="panel-title">
              代码
              <span class="panel-sub">当前行同步高亮</span>
            </div>
            <CodePanel
              :demo="demo"
              :language="language"
              :active-line="step.line"
              :skipped="step.skipped || []"
              @update:language="language = $event"
            />
          </section>

          <section class="panel viz-panel">
            <div class="panel-title">
              执行过程可视化
              <span class="panel-sub">{{ step.viz.type }}</span>
            </div>
            <VizStage :viz="step.viz" />
          </section>

          <aside class="side-stack">
            <section class="panel vars-panel">
              <div class="panel-title">
                变量监视
                <span class="panel-sub">变化项闪烁</span>
              </div>
              <VariableWatch
                :vars="step.vars || {}"
                :changed-keys="changedKeys"
                :revision="stepIndex"
              />
            </section>
            <section class="panel narration-panel">
              <div class="panel-title">讲解</div>
              <NarrationBar :text="step.narration" :log="step.log" />
            </section>
          </aside>
        </div>

        <PlayerControls
          :step-index="stepIndex"
          :total="steps.length"
          :playing="playing"
          :speed="speed"
          @next="next"
          @prev="prev"
          @toggle="togglePlay"
          @reset="reset"
          @goto="goto"
          @update:speed="setSpeed"
        />
      </main>
    </div>

    <RunLab v-else-if="view === 'run'" />
    <PracticeQuiz v-else />
  </div>
</template>
