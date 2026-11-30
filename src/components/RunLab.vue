<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { runProgram } from '../core/interpreter.js'
import PlayerControls from './PlayerControls.vue'
import VariableWatch from './VariableWatch.vue'
import NarrationBar from './NarrationBar.vue'
import VizStage from './VizStage.vue'

const examples = [
  {
    name: '累加求和',
    code: `n ← 5
sum ← 0
for i ← 1 to n
    sum ← sum + i
end
output sum`
  },
  {
    name: '数组求最大值',
    code: `a ← [3, 7, 2, 9, 5]
max ← a[0]
for i ← 1 to 4
    if a[i] > max then
        max ← a[i]
    end
end
output max`
  },
  {
    name: '二分查找',
    code: `a ← [2, 5, 8, 12, 16, 23, 31]
target ← 23
low ← 0
high ← len(a) - 1
while low <= high
    mid ← floor((low + high) / 2)
    if a[mid] == target then
        output mid
        high ← low - 1
    else
        if a[mid] < target then
            low ← mid + 1
        else
            high ← mid - 1
        end
    end
end`
  },
  {
    name: '记录基础',
    code: `记录 学生 { 姓名, 成绩 }
s ← 学生{姓名:"张三", 成绩:85}
output s.姓名
s.成绩 ← 92
output s.成绩`
  },
  {
    name: '记录数组',
    code: `记录 学生 { 姓名, 成绩 }
学生表 ← [学生{姓名:"张三", 成绩:85}, 学生{姓名:"李四", 成绩:92}, 学生{姓名:"王五", 成绩:78}]
最高分 ← 学生表[0].成绩
优胜者 ← 学生表[0].姓名
for i ← 1 to 2
    if 学生表[i].成绩 > 最高分 then
        最高分 ← 学生表[i].成绩
        优胜者 ← 学生表[i].姓名
    end
end
output 优胜者
output 最高分`
  },
  {
    name: 'break / continue',
    code: `sum ← 0
for i ← 1 to 10
    if i == 5 then
        break
    end
    if i == 2 then
        continue
    end
    sum ← sum + i
end
output sum`
  }
]

const code = ref(examples[0].code)
const steps = ref([])
const index = ref(0)
const playing = ref(false)
const speed = ref(1)
const error = ref('')
const hasRun = ref(false)

const emptyStep = {
  line: null,
  vars: {},
  viz: { type: 'trace', events: [], output: [], arrays: {} },
  narration: '点击「运行」后，解释器会把真实执行过程转换成逐步状态，在这里显示讲解。',
  log: ''
}
const step = computed(() => steps.value[index.value] || emptyStep)
const lines = computed(() => code.value.split(/\r?\n/))
const prevVars = computed(() => index.value > 0 ? steps.value[index.value - 1]?.vars || {} : {})
const changedKeys = computed(() => {
  const prev = prevVars.value
  const cur = step.value.vars || {}
  return Object.keys(cur).filter(k => prev[k] !== cur[k])
})

function loadExample(name) {
  const example = examples.find(e => e.name === name)
  if (!example) return
  code.value = example.code
  steps.value = []
  index.value = 0
  playing.value = false
  error.value = ''
  hasRun.value = false
}
function run() {
  playing.value = false
  const result = runProgram(code.value)
  steps.value = result.steps
  error.value = result.error
  index.value = 0
  hasRun.value = result.steps.length > 0
  playing.value = result.steps.length > 0 && !result.error
}
function next() {
  if (index.value < steps.value.length - 1) index.value++
  else playing.value = false
}
function prev() {
  if (index.value > 0) index.value--
}
function goto(value) {
  const i = Number(value)
  index.value = Math.max(0, Math.min(steps.value.length - 1, Number.isFinite(i) ? i : 0))
}
function togglePlay() {
  if (!hasRun.value) return
  if (index.value >= steps.value.length - 1 && !playing.value) index.value = 0
  playing.value = !playing.value
}
function reset() {
  playing.value = false
  index.value = 0
}

let timer = null
function clearTimer() {
  if (timer) { clearInterval(timer); timer = null }
}
watch([playing, speed], () => {
  clearTimer()
  if (playing.value) {
    timer = setInterval(() => {
      if (index.value >= steps.value.length - 1) {
        playing.value = false
        clearTimer()
        return
      }
      index.value++
    }, 1800 / speed.value)
  }
})
watch(code, () => { if (steps.value.length && hasRun.value) hasRun.value = false })

function onKey(event) {
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return
  if (event.key === 'ArrowRight') { event.preventDefault(); next() }
  else if (event.key === 'ArrowLeft') { event.preventDefault(); prev() }
  else if (event.key === ' ') { event.preventDefault(); togglePlay() }
  else if (event.key.toLowerCase() === 'r') { reset() }
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  clearTimer()
})
</script>

<template>
  <div class="lab">
    <div class="lab-head">
      <span class="chapter-tag">代码运行</span>
      <h2>伪代码解释器：写一段代码，看它一步步执行</h2>
      <p>解释器把真实执行过程转成与演示脚本相同格式的步骤，因此可复用同一套播放器与可视化组件。</p>
    </div>

    <div class="lab-grid">
      <section class="panel editor-panel">
        <div class="panel-title">
          伪代码编辑器
          <span class="panel-sub">受限语法</span>
        </div>
        <div class="example-bar">
          <button
            v-for="example in examples"
            :key="example.name"
            class="speed"
            :class="{ active: code === example.code }"
            @click="loadExample(example.name)"
          >{{ example.name }}</button>
        </div>
        <textarea v-model="code" class="code-editor" spellcheck="false" @input="playing = false"></textarea>
        <div class="syntax-help">
          <b>语法速查</b>
          <code>赋值 x ← 表达式 / a[i] ← 值</code>
          <code>输出 output 表达式</code>
          <code>分支 if 条件 then … else … end</code>
          <code>循环 for i ← 1 to n … end / while 条件 do … end</code>
          <code>数组 [1, 2, 3] · 内置 len / floor / abs</code>
          <code>记录 定义：记录 学生 { 姓名, 成绩 } · 学生{姓名:"张三", 成绩:85}</code>
          <code>成员访问 s.成绩 / a[i].成绩 · 修改 s.成绩 ← 92</code>
          <code>循环控制 break / 跳出、continue / 继续</code>
          <code>中英文关键字均可，如 若/则/否则/结束、当/时</code>
        </div>
        <div class="lab-actions">
          <button class="primary" @click="run">▶ 运行</button>
          <button class="ghost" @click="reset">重置播放</button>
          <span class="run-status">{{ hasRun ? `已生成 ${steps.length} 个步骤` : '尚未运行' }}</span>
        </div>
        <div v-if="error" class="error-box">✕ 执行出错：{{ error }}</div>
      </section>

      <div class="lab-right">
        <section class="panel">
          <div class="panel-title">
            代码
            <span class="panel-sub">当前行同步高亮</span>
          </div>
          <div class="code-lines run-code">
            <div
              v-for="(line, i) in lines"
              :key="i"
              class="code-line"
              :class="{ active: i === step.line }"
            >
              <span class="line-no">{{ i + 1 }}</span>
              <code>{{ line }}</code>
            </div>
          </div>
        </section>

        <section class="panel viz-panel">
          <div class="panel-title">
            执行过程可视化
            <span class="panel-sub">{{ step.viz.type }}</span>
          </div>
          <VizStage :viz="step.viz" />
        </section>

        <div class="lab-side">
          <section class="panel vars-panel">
            <div class="panel-title">变量监视 <span class="panel-sub">变化项闪烁</span></div>
            <VariableWatch :vars="step.vars || {}" :changed-keys="changedKeys" :revision="index" />
          </section>
          <section class="panel narration-panel">
            <div class="panel-title">讲解</div>
            <NarrationBar :text="step.narration" :log="step.log" />
          </section>
        </div>

        <PlayerControls
          :step-index="index"
          :total="Math.max(steps.length, 1)"
          :playing="playing"
          :speed="speed"
          @next="next"
          @prev="prev"
          @toggle="togglePlay"
          @reset="reset"
          @goto="goto"
          @update:speed="speed = Number($event)"
        />
      </div>
    </div>
  </div>
</template>
