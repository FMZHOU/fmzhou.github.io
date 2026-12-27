import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import HomePosts from './HomePosts.vue'
import MermaidDiagram from './MermaidDiagram.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('HomePosts', HomePosts)
    app.component('MermaidDiagram', MermaidDiagram)
  }
} satisfies Theme
