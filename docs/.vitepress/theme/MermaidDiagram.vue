<script setup lang="ts">
import { ref, onMounted, watch, onBeforeUnmount } from 'vue'
import { useData } from 'vitepress'
const props = defineProps<{ code: string }>()
const { isDark } = useData()
const rendered = ref('')
const error = ref(false)
let active = false
let sequence = 0
async function draw() {
  const request = ++sequence
  try {
    const { default: mermaid } = await import('mermaid')
    mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: isDark.value ? 'dark' : 'neutral' })
    const result = await mermaid.render('mermaid-' + crypto.randomUUID(), props.code)
    if (active && request === sequence) { rendered.value = result.svg; error.value = false }
  } catch {
    if (active && request === sequence) error.value = true
  }
}
onMounted(() => { active = true; draw() })
watch([isDark, () => props.code], () => { if (active) draw() })
onBeforeUnmount(() => { active = false; sequence++ })
</script>
<template>
  <figure class="mermaid-figure">
    <div v-if="rendered && !error" role="img" aria-label="Mermaid 技术流程图" v-html="rendered"></div>
    <template v-else>
      <p v-if="error">流程图无法渲染，以下是原始定义：</p>
      <pre>{{ code }}</pre>
    </template>
  </figure>
</template>
