<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content callstack-viz">
    <div class="viz-caption">调用栈 · 调用时入栈，返回时出栈（后进先出）</div>
    <div v-if="viz.returnValue !== null && viz.returnValue !== undefined" class="return-badge">
      返回值 {{ viz.returnValue }} 已交回调用者
    </div>
    <div class="stack">
      <div
        v-for="(frame, index) in [...viz.frames].reverse()"
        :key="index"
        class="stack-frame"
        :class="{ top: index === 0 }"
      >
        <div class="frame-head">
          <span class="frame-tag">{{ index === 0 ? '栈顶' : '暂停' }}</span>
          <strong>{{ frame.name }}</strong>
        </div>
        <div class="frame-vars">
          <span v-for="(value, key) in frame.vars" :key="key" class="frame-var">
            {{ key }} = <b>{{ value }}</b>
          </span>
        </div>
      </div>
    </div>
    <div class="viz-tip">形参是实参的拷贝：被调用函数不能直接修改主程序里的变量。</div>
  </div>
</template>
