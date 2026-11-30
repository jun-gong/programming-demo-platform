<script setup>
defineProps({
  stepIndex: { type: Number, required: true },
  total: { type: Number, required: true },
  playing: { type: Boolean, required: true },
  speed: { type: Number, required: true }
})
const emit = defineEmits(['next', 'prev', 'toggle', 'reset', 'goto', 'update:speed'])
const speeds = [0.5, 1, 2]
</script>

<template>
  <section class="panel controls">
    <div class="control-buttons">
      <button class="ctrl" title="重置 (R)" @click="emit('reset')">⟲</button>
      <button class="ctrl" title="上一步 (←)" :disabled="stepIndex === 0" @click="emit('prev')">◀</button>
      <button class="ctrl play" :title="playing ? '暂停 (空格)' : '播放 (空格)'" @click="emit('toggle')">
        {{ playing ? '❚❚' : '▶' }}
      </button>
      <button class="ctrl" title="下一步 (→)" :disabled="stepIndex === total - 1" @click="emit('next')">▶</button>
      <span class="control-label">播放速度</span>
      <button
        v-for="s in speeds"
        :key="s"
        class="speed"
        :class="{ active: speed === s }"
        @click="emit('update:speed', s)"
      >
        {{ s }}x
      </button>
    </div>
    <div class="timeline-wrap">
      <input
        class="timeline"
        type="range"
        min="0"
        :max="total - 1"
        :value="stepIndex"
        @input="emit('goto', $event.target.value)"
      />
      <div class="timeline-dots">
        <button
          v-for="i in total"
          :key="i"
          class="dot"
          :class="{ active: i - 1 === stepIndex, passed: i - 1 < stepIndex }"
          :title="'跳到第 ' + i + ' 步'"
          @click="emit('goto', i - 1)"
        ></button>
      </div>
    </div>
  </section>
</template>
