<script setup>
// Turns markdown footnotes ([^1]) into margin notes on wide screens.
// On narrow screens this renders nothing visible and the normal footnote
// list at the bottom of the post is used instead.
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { onContentUpdated } from 'vitepress'

// Must match the breakpoint in Layout.vue
const WIDE = '(min-width: 1100px)'

const root = ref(null)
const noteEls = ref([])
const notes = ref([])
const active = ref(null)

let container = null
let resizeObserver = null
let mq = null

function isWide() {
  return mq ? mq.matches : false
}

function collect() {
  if (!container) return
  const seen = new Set()
  const list = []
  container.querySelectorAll('.footnote-ref a').forEach((a) => {
    const id = decodeURIComponent(a.hash.slice(1))
    if (seen.has(id)) return
    const item = document.getElementById(id)
    if (!item) return
    seen.add(id)
    const clone = item.cloneNode(true)
    clone.querySelectorAll('.footnote-backref').forEach((el) => el.remove())
    list.push({ id, label: a.textContent, html: clone.innerHTML, anchor: a })
  })
  notes.value = list
  nextTick(layout)
}

// Place each note level with the paragraph containing its reference,
// pushing it down if it would overlap the note above.
function layout() {
  if (!root.value || !isWide()) return
  const base = root.value.getBoundingClientRect().top
  let prevBottom = -Infinity
  notes.value.forEach((note, i) => {
    const el = noteEls.value[i]
    if (!el) return
    const block = note.anchor.closest('p, li, blockquote, td, h2, h3, h4') || note.anchor
    const top = Math.max(block.getBoundingClientRect().top - base, prevBottom + 16)
    el.style.top = `${top}px`
    prevBottom = top + el.offsetHeight
  })
}

function refIdFrom(target) {
  const a = target.closest?.('.footnote-ref a')
  return a ? decodeURIComponent(a.hash.slice(1)) : null
}

function onOver(e) {
  const id = refIdFrom(e.target)
  if (id) active.value = id
}

function onOut(e) {
  if (refIdFrom(e.target)) active.value = null
}

function onClick(e) {
  // On wide screens the note is already beside the text, so don't jump.
  if (isWide() && refIdFrom(e.target)) e.preventDefault()
}

// Highlight the reference number(s) for the active note
watch(active, (id) => {
  if (!container) return
  container.querySelectorAll('.footnote-ref').forEach((sup) => {
    const a = sup.querySelector('a')
    sup.classList.toggle('is-active', !!id && decodeURIComponent(a.hash.slice(1)) === id)
  })
})

onContentUpdated(collect)

onMounted(() => {
  container = root.value.parentElement
  mq = window.matchMedia(WIDE)
  mq.addEventListener('change', layout)
  container.addEventListener('mouseover', onOver)
  container.addEventListener('mouseout', onOut)
  container.addEventListener('click', onClick)
  resizeObserver = new ResizeObserver(() => layout())
  resizeObserver.observe(container)
  document.fonts?.ready.then(layout)
  collect()
})

onBeforeUnmount(() => {
  mq?.removeEventListener('change', layout)
  container?.removeEventListener('mouseover', onOver)
  container?.removeEventListener('mouseout', onOut)
  container?.removeEventListener('click', onClick)
  resizeObserver?.disconnect()
})
</script>

<template>
  <div ref="root" class="sidenotes">
    <div
      v-for="(note, i) in notes"
      :key="note.id"
      :ref="(el) => (noteEls[i] = el)"
      class="sidenote"
      :class="{ 'is-active': active === note.id }"
      @mouseenter="active = note.id"
      @mouseleave="active = null"
    >
      <span class="sidenote-num">{{ note.label }}.</span>
      <div class="sidenote-body" v-html="note.html" />
    </div>
  </div>
</template>
