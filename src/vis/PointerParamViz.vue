<script setup>
defineProps({ viz: { type: Object, required: true } })
</script>

<template>
  <div class="viz-content pointerparam-viz">
    <div class="viz-caption">{{ viz.title }} · 两种参数传递方式对照</div>
    <div class="ptr-main-vars">
      <div class="ptr-main-var"><span>x</span><strong>{{ viz.x }}</strong></div>
      <div class="ptr-main-var"><span>y</span><strong>{{ viz.y }}</strong></div>
    </div>

    <div v-if="viz.mode === 'value'" class="ptr-panel">
      <div class="ptr-panel-title">传值调用 · 形参是副本</div>
      <div class="ptr-panel-row">
        <span>a = {{ viz.local?.a }}</span>
        <span>b = {{ viz.local?.b }}</span>
      </div>
      <div class="ptr-panel-note">交换 a、b 只影响副本，x、y 不变</div>
    </div>

    <div v-if="viz.mode === 'address'" class="ptr-panel address">
      <div class="ptr-panel-title">传址调用 · 形参是指针</div>
      <div v-for="pointer in viz.pointers" :key="pointer.name" class="ptr-pointer">
        <strong>{{ pointer.name }}</strong>
        <span>→ &amp;{{ pointer.target }}（地址）</span>
      </div>
      <div class="ptr-panel-note">通过 *pa、*pb 可直接修改 x、y</div>
    </div>

    <div class="pointer-status">{{ viz.status }}</div>
    <div class="viz-tip">想在函数中修改调用者的变量，传地址；只想用它的值，传值更安全。</div>
  </div>
</template>
