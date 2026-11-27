import { createContentLoader } from 'vitepress'

export default createContentLoader('blog/*.md', {
  transform(raw) {
    return raw
      .filter(({ frontmatter }) => !frontmatter.draft) // hide posts marked draft: true
      .map(({ url, frontmatter }) => ({
        title: frontmatter.title,
        url,
        // Format the date to look like "Dec 16, 2025" or similar, or just return frontmatter date
        date: frontmatter.date,
        formattedDate: new Date(frontmatter.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        })
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date)) // Sort newest to oldest
  }
})
