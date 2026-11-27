<script setup>
import { data as posts } from './posts.data.mjs'
</script>

# blog

Writing down my thoughts, learnings, and experiences.

<ul v-if="posts.length > 0">
  <li v-for="post in posts" :key="post.url">
    {{ post.formattedDate }} - <a :href="post.url">{{ post.title }}</a>
  </li>
</ul>
<p v-else>Nothing to see here yet...</p>
