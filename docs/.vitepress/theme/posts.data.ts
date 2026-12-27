import { createContentLoader } from 'vitepress'

function formatDate(value: unknown): string {
  if (value instanceof Date && Number.isFinite(value.getTime())) {
    return value.toISOString().slice(0, 10)
  }
  if (typeof value === 'string') {
    const iso = value.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}/)
    if (iso) return iso[0]
    const parsed = new Date(value)
    if (Number.isFinite(parsed.getTime())) return parsed.toISOString().slice(0, 10)
  }
  return ''
}

export default createContentLoader('posts/**/*.md', {
  transform(raw) {
    return raw.map(({ url, frontmatter }) => ({
      url,
      title: String(frontmatter.title ?? ''),
      description: String(frontmatter.description ?? ''),
      category: String(frontmatter.category ?? '随笔'),
      date: formatDate(frontmatter.date)
    })).sort((a,b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title))
  }
})
