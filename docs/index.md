<script setup>
import { data as posts } from './posts.data.mjs'

const latestPosts = posts.slice(0, 3)
</script>

## Welcome to my website \:)

On this site you can find a number of things: [blog posts](./blog), [about](./about), [projects](./projects), and more.

<div v-if="latestPosts.length > 0">
  <h2 id="latest-posts">latest posts</h2>
  <ul>
    <li v-for="post in latestPosts" :key="post.url">
      {{ post.formattedDate }} - <a :href="post.url">{{ post.title }}</a>
    </li>
  </ul>
</div>

