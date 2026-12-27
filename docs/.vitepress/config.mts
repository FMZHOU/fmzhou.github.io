import { defineConfig } from 'vitepress'

const sections = [
  { text: 'Android Framework', link: '/topics/framework', items: [
    { text: '系统服务阅读路线', link: '/topics/framework' },
    { text: '应用启动：从请求到 ActivityThread', link: '/posts/framework/app-startup' }
  ]},
  { text: 'Binder IPC', link: '/topics/binder', items: [
    { text: 'Binder 阅读路线', link: '/topics/binder' },
    { text: '同步事务与线程阻塞', link: '/posts/binder/sync-transaction' }
  ]},
  { text: 'Input & Graphics', link: '/topics/input-graphics', items: [
    { text: '输入与图形阅读路线', link: '/topics/input-graphics' },
    { text: '从输入到应用窗口', link: '/posts/input/input-path' }
  ]},
  { text: 'Media Framework', link: '/topics/media', items: [
    { text: '媒体框架阅读路线', link: '/topics/media' }
  ]},
  { text: 'Performance', link: '/topics/performance', items: [
    { text: '性能优化阅读路线', link: '/topics/performance' }
  ]},
  { text: 'Kernel & Boot', link: '/topics/kernel', items: [
    { text: '内核与系统启动阅读路线', link: '/topics/kernel' }
  ]}
]
const htmlEscape = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

export default defineConfig({
  lang: 'zh-CN',
  title: "Fuming's Blog",
  description: 'Android Framework · Linux Kernel · 系统工程',
  base: '/',
  lastUpdated: true,
  cleanUrls: false,
  sitemap: { hostname: 'https://fmzhou.github.io' },
  head: [
    ['meta', { name: 'theme-color', content: '#0b766e' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }]
  ],
  markdown: {
    lineNumbers: true,
    config(md) {
      const original = md.renderer.rules.fence!
      md.renderer.rules.fence = (tokens, idx, options, env, self) => {
        if (tokens[idx].info.trim() === 'mermaid') {
          return '<MermaidDiagram :code="' + htmlEscape(JSON.stringify(tokens[idx].content)) + '" />'
        }
        return original(tokens, idx, options, env, self)
      }
    }
  },
  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: "Fuming's Blog",
    nav: [
      { text: '首页', link: '/' },
      { text: '知识库', items: sections.map(({text, link}) => ({text, link})) },
      { text: '文章归档', link: '/archive' },
      { text: '每周阅读', link: '/weekly' },
      { text: '关于', link: '/about' }
    ],
    sidebar: [
      { text: '知识库', items: [{ text: '所有文章', link: '/archive' }] },
      ...sections.map(({text, items}) => ({ text, items, collapsed: false })),
      { text: '其他', items: [{ text: '每周阅读', link: '/weekly' }, { text: '关于博客', link: '/about' }] }
    ],
    outline: { level: [2, 3], label: '本文目录' },
    search: { provider: 'local', options: {
      translations: {
        button: { buttonText: '搜索文章', buttonAriaLabel: '搜索文章' },
        modal: { noResultsText: '没有找到相关内容', resetButtonTitle: '清除搜索', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
      }
    }},
    socialLinks: [{ icon: 'github', link: 'https://github.com/FMZHOU/fmzhou.github.io' }],
    editLink: { pattern: 'https://github.com/FMZHOU/fmzhou.github.io/edit/main/docs/:path', text: '在 GitHub 上编辑此页' },
    lastUpdated: { text: '最后更新', formatOptions: { dateStyle: 'medium' } },
    docFooter: { prev: '上一篇', next: '下一篇' },
    aside: true,
    footer: { message: 'Built with VitePress · Hosted on GitHub Pages', copyright: "© 2026 Fuming's Blog" }
  }
})
