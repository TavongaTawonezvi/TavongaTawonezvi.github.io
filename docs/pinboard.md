---
layout: pinboard
title: pinboard
boardHeight: 900 # px; raise this if you pin things further down the page
---

<Pin :x="40" :y="40" :width="260" :rotate="-2" note>A collection of interesting links, tools, and bookmarks I've found around the web.</Pin>

<Pin :x="40" :y="190" :rotate="1" note><a href="/">← back home</a></Pin>

<!--
How to pin things. x and y are pixels from the top-left of the board,
rotate is in degrees, width is in pixels. On phones everything stacks.

A note:
<Pin :x="400" :y="80" :width="220" :rotate="3" note>Some text, or a <a href="https://example.com">link</a>.</Pin>

An image (put the file in docs/public/pinboard/):
<Pin :x="700" :y="60" :rotate="-4"><img src="/pinboard/photo.jpg" width="280" alt="what it is"></Pin>

An embed (YouTube, Bandcamp, Spotify, etc.):
<Pin :x="400" :y="320"><iframe src="https://..." width="300" height="200" style="border:0"></iframe></Pin>
-->
