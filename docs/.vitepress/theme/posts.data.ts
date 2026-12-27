import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/**/*.md', {
  transform(raw) {
    return raw.map(({ url, frontmatter }) => ({
      url,
      title: String(frontmatter.title ?? ''),
      description: String(frontmatter.description ?? ''),
      category: String(frontmatter.category ?? '随笔'),
      date: String(frontmatter.date ?? '').slice(0, 10)
    })).sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  }
})
