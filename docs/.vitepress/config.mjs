import { defineConfig } from 'vitepress'
import footnote from 'markdown-it-footnote'

export default defineConfig({
  title: "Tavonga Tawonezvi",
  description: "My personal site",
  cleanUrls: true,
  markdown: {
    config(md) {
      md.use(footnote)
      // Show footnote numbers as "1" instead of "[1]"
      md.renderer.rules.footnote_caption = (tokens, idx) => {
        const n = tokens[idx].meta.id + 1
        const sub = tokens[idx].meta.subId
        return sub > 0 ? `${n}:${sub}` : `${n}`
      }
    }
  }
})
