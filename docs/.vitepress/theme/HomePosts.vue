<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { data } from './posts.data'
const props = defineProps<{ archive?: boolean }>()
const category = ref('全部')
const categories = computed(() => ['全部', ...new Set(data.map(p => p.category))])
const posts = computed(() => {
  const filtered = category.value === '全部' ? data : data.filter(p => p.category === category.value)
  return props.archive ? filtered : filtered.slice(0, 6)
})
</script>

<template>
  <section class="blog-posts" aria-label="技术文章">
    <div class="blog-posts-header">
      <h2>{{ archive ? '全部文章' : '最新笔记' }}</h2>
      <a v-if="!archive" :href="withBase('/archive.html')">查看归档 →</a>
    </div>
    <div class="blog-filters" aria-label="按专题筛选">
      <button v-for="item in categories" :key="item" type="button"
        :aria-pressed="category === item" @click="category = item">{{ item }}</button>
    </div>
    <p v-if="posts.length === 0">该分类暂时没有文章。</p>
    <div class="blog-grid">
      <a v-for="post in posts" :key="post.url" class="blog-post" :href="withBase(post.url)">
        <span class="blog-meta">{{ post.category }} <time :datetime="post.date">{{ post.date }}</time></span>
        <strong>{{ post.title }}</strong>
        <span class="blog-summary">{{ post.description }}</span>
        <span class="blog-read">阅读笔记 →</span>
      </a>
    </div>
  </section>
</template>
