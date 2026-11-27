<script setup>
import { computed } from 'vue'
import { useData } from 'vitepress'
import Sidenotes from './Sidenotes.vue'
const { site, page, frontmatter, isDark } = useData()
const isPost = computed(() => page.value.relativePath.startsWith('blog/'))
</script>

<template>
  <!-- Full-screen board, no sidebar (pages with "layout: pinboard") -->
  <main
    v-if="frontmatter.layout === 'pinboard'"
    class="pinboard"
    :style="frontmatter.boardHeight ? { '--board-height': `${frontmatter.boardHeight}px` } : null"
  >
    <Content />
  </main>
  <template v-else>
  <div class="theme-toggle-container">
    <button class="theme-toggle" @click="isDark = !isDark">
      {{ isDark ? 'light' : 'dark' }}
    </button>
  </div>
  <div class="site-wrapper">
    <aside class="sidebar">
      <div class="sidebar-top">
        <h1><a href="/">{{ site.title }}</a></h1>
        <nav>
          <a href="/">home</a>
          <a href="/about">about</a>
          <a href="/blog">blog</a>
          <a href="/projects">projects</a>
          <a href="/reading">reading</a>
          <a href="/pinboard">pinboard</a>
        </nav>
      </div>
      <div class="sidebar-bottom">
        <a class="dont-click" href="https://github.com/TavongaTawonezvi" target="_blank" rel="noopener">don't click</a>
      </div>
    </aside>
    <main v-if="isPost" class="content post">
      <div class="post-body">
        <Content />
        <Sidenotes />
      </div>
    </main>
    <main v-else class="content">
      <Content />
    </main>
  </div>
  </template>
</template>

<style>
/* Reset and base styles */
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  margin: 0;
  padding: 0;
  color: #222;
  background: #fff;
  transition: background-color 0.3s ease, color 0.3s ease;
}

html.dark body {
  background: #242424; /* Softer dark gray instead of deep black */
  color: #ededed;
}

.theme-toggle-container {
  position: absolute;
  top: 1rem;
  right: 2rem;
}

.theme-toggle {
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  color: #555;
  font-size: 0.9rem;
  padding: 0.5rem;
}

.theme-toggle:hover {
  color: #000;
  text-decoration: underline;
}

html.dark .theme-toggle {
  color: #aaa;
}

html.dark .theme-toggle:hover {
  color: #fff;
}

.site-wrapper {
  display: flex;
  margin: 0; /* Remove auto-centering to bring it to the left edge, and 0 top margin */
  padding: 1rem 2rem; /* Keep a minimal 1rem at the top, and 2rem left from the edge */
  gap: 4rem;
}

/* Sidebar (Left Nav) Styles */
.sidebar {
  width: 150px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: calc(100vh - 2rem);
  position: sticky;
  top: 1rem;
}

.dont-click {
  text-decoration: none;
  color: #888;
  font-size: 0.9rem;
}

.dont-click:hover {
  text-decoration: underline;
  color: #000;
}

.sidebar h1 {
  font-size: 1.25rem;
  margin-top: 0;
  margin-bottom: 2rem;
  font-weight: 600;
}

.sidebar h1 a {
  text-decoration: none;
  color: #000;
}

.sidebar nav {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.sidebar nav a {
  text-decoration: none;
  color: #555;
  font-size: 1rem;
}

.sidebar nav a:hover {
  text-decoration: underline;
  color: #000;
}

/* Content Styles */
.content {
  flex-grow: 1;
  max-width: 800px; /* Prevent text spanning forever horizontally on wide screens */
  line-height: 1.6;
}

.content h1, .content h2, .content h3 {
  color: #000;
  margin-top: 2rem;
}

.content h1:first-child {
  margin-top: 0;
}

.content a {
  color: #000;
  text-decoration: underline;
}

/* Table Styles for absolute minimalism */
.content table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 2rem;
  table-layout: fixed; /* Force all tables to use the exact same grid logic */
}

/* Force specific column widths to ensure alignment across different tables (years) */
.content td:nth-child(1) { width: 35%; }  /* Title Column */
.content td:nth-child(2) { width: 35%; }  /* Author Column */
.content td:nth-child(3) { width: 15%; }  /* Date Column */
.content td:nth-child(4) { width: 15%; }  /* Rating Column */

.content thead {
  display: none; /* Hide all table headers globally */
}

.content td {
  border: none; /* Remove table borders */
  padding: 0.5rem 1rem 0.5rem 0;
  vertical-align: top;
  word-wrap: break-word; /* Prevent text from breaking the fixed grid */
}

.content td:last-child {
  padding-right: 0;
}

/* Dark Mode Overrides */
html.dark .sidebar h1 a { color: #fff; }
html.dark .sidebar nav a { color: #aaa; }
html.dark .sidebar nav a:hover { color: #fff; }
html.dark .dont-click { color: #666; }
html.dark .dont-click:hover { color: #fff; }
html.dark .content h1, html.dark .content h2, html.dark .content h3 { color: #fff; }
html.dark .content a { color: #fff; }

/* Footnotes: reference numbers in the text */
.content .footnote-ref {
  font-size: 0.75em;
  line-height: 0;
}

.content .footnote-ref a {
  text-decoration: none;
  color: #555;
  padding: 0 0.1em;
  border-radius: 2px;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.content .footnote-ref.is-active a {
  background: #e6e6e6;
  color: #000;
  box-shadow: 0 0 0 1px #bbb;
}

/* Footnotes: list at the bottom of the post (used on narrow screens) */
.content .footnotes-sep {
  border: none;
  border-top: 1px solid #ddd;
  margin: 3rem 0 1.5rem;
}

.content .footnotes {
  font-size: 0.875rem;
  color: #555;
}

.content .footnotes-list {
  padding-left: 1.25rem;
}

.content .footnote-item {
  margin-bottom: 0.75rem;
  scroll-margin-top: 1rem;
}

.content .footnote-item p {
  margin: 0;
}

.content .footnote-item:target {
  background: #f2f2f2;
  border-radius: 2px;
}

.content .footnote-backref {
  text-decoration: none !important;
  margin-left: 0.25rem;
}

/* Blog posts: a centred reading column */
.content.post {
  max-width: none;
  display: flex;
  justify-content: center;
}

.post-body {
  position: relative;
  width: 100%;
  max-width: 640px;
}

/* Footnotes: margin notes (wide screens only) */
.sidenotes {
  display: none;
}

@media (min-width: 1100px) {
  .content.post {
    padding-right: 280px; /* room for the margin notes */
  }

  .content.post .footnotes-sep,
  .content.post .footnotes {
    display: none;
  }

  .sidenotes {
    display: block;
    position: absolute;
    top: 0;
    left: calc(100% + 2.5rem);
    width: 240px;
  }

  .sidenote {
    position: absolute;
    left: 0;
    right: 0;
    font-size: 0.85rem;
    line-height: 1.5;
    color: #666;
    padding-left: 0.75rem;
    border-left: 2px solid transparent;
    transition: border-color 0.15s ease, color 0.15s ease;
  }

  .sidenote.is-active {
    border-left-color: #999;
    color: #222;
  }

  .sidenote-num {
    font-weight: 600;
    margin-right: 0.3rem;
    float: left;
  }

  .sidenote-body p {
    margin: 0 0 0.5rem;
  }
}

html.dark .content .footnote-ref a { color: #aaa; }
html.dark .content .footnote-ref.is-active a { background: #3a3a3a; color: #fff; box-shadow: 0 0 0 1px #666; }
html.dark .content .footnotes-sep { border-top-color: #444; }
html.dark .content .footnotes { color: #aaa; }
html.dark .content .footnote-item:target { background: #333; }
html.dark .sidenote { color: #999; }
html.dark .sidenote.is-active { border-left-color: #888; color: #ededed; }

/* Pinboard: speckled board with items pinned at fixed positions */
.pinboard {
  position: relative;
  min-height: max(100vh, var(--board-height, 0px));
  font-family: ui-monospace, "SFMono-Regular", Menlo, Consolas, "Liberation Mono", monospace;
  color: #111;
  background-color: #575757;
  /* Generated noise texture, tiled */
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.35' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.6 -0.55'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  overflow-x: hidden;
}

.pin {
  position: absolute;
  left: var(--x);
  top: var(--y);
  transform: rotate(var(--rotate));
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
  max-width: calc(100vw - 2rem);
}

.pin img,
.pin iframe {
  display: block;
  max-width: 100%;
}

.pin-note {
  background: #fff;
  padding: 1rem;
  text-align: center;
  line-height: 1.5;
  font-size: 0.95rem;
}

.pin-note p {
  margin: 0;
}

.pin a {
  color: inherit;
}

/* Phones: stack the pins instead of overlapping them */
@media (max-width: 700px) {
  .pinboard > div > div {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
    padding: 2rem 1rem;
  }

  .pin {
    position: static;
  }
}

/* Mobile Responsiveness */
@media (max-width: 600px) {
  .site-wrapper {
    flex-direction: column;
    gap: 2rem;
    margin: 0; /* Removing the mobile margin as well to maintain consistency */
    padding: 1rem;
  }
  .sidebar {
    width: 100%;
    height: auto;
    position: relative;
    top: 0;
  }
  .sidebar-bottom {
    margin-top: 2rem;
  }
  .sidebar nav {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 1.5rem;
  }
}
</style>