<template><canvas ref="el" class="circuit" aria-hidden="true"></canvas></template>

<script setup>
// Circuit traces on a grid, with light pulses travelling along them.
import { ref, onMounted, onUnmounted } from 'vue'

const el = ref(null)
let raf = 0, visible = true, cleanup = () => {}

onMounted(() => {
  const c = el.value, x = c.getContext('2d'), CELL = 44
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let w = 0, h = 0, traces = []

  const build = () => {
    const r = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2)
    w = r.width; h = r.height; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0)
    traces = Array.from({ length: Math.round(w / 90) }, () => {
      let px = Math.round(Math.random() * w / CELL) * CELL, py = Math.round(Math.random() * h / CELL) * CELL
      const pts = [[px, py]]
      for (let i = 0; i < 5; i++) {
        const step = (Math.floor(Math.random() * 3) + 1) * CELL * (Math.random() < .5 ? -1 : 1)
        if (i % 2) py += step; else px += step
        pts.push([px, py])
      }
      const len = pts.slice(1).reduce((n, p, i) => n + Math.abs(p[0] - pts[i][0]) + Math.abs(p[1] - pts[i][1]), 0)
      return { pts, len, at: Math.random() * len, speed: .6 + Math.random() }
    })
  }
  const point = (t, d) => {
    for (let i = 1; i < t.pts.length; i++) {
      const [ax, ay] = t.pts[i - 1], [bx, by] = t.pts[i], l = Math.abs(bx - ax) + Math.abs(by - ay)
      if (d <= l) return [ax + (bx - ax) * d / l, ay + (by - ay) * d / l]
      d -= l
    }
    return t.pts.at(-1)
  }
  const draw = () => {
    const rgb = document.documentElement.classList.contains('dark') ? '110,168,255' : '40,80,200'
    x.clearRect(0, 0, w, h)
    for (const t of traces) {
      x.strokeStyle = `rgba(${rgb},.13)`; x.lineWidth = 1; x.beginPath()
      t.pts.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p)); x.stroke()
      x.fillStyle = `rgba(${rgb},.35)`
      for (const p of [t.pts[0], t.pts.at(-1)]) x.fillRect(p[0] - 2, p[1] - 2, 4, 4)
      for (let i = 0; i < 14; i++) {
        const [px, py] = point(t, (t.at - i * 4 + t.len) % t.len)
        x.fillStyle = `rgba(94,234,212,${.8 * (1 - i / 14)})`; x.fillRect(px - 1.5, py - 1.5, 3, 3)
      }
      if (!still) t.at = (t.at + t.speed) % t.len
    }
    if (!still && visible) raf = requestAnimationFrame(draw)
  }
  const onResize = () => { build(); cancelAnimationFrame(raf); draw() }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw() })
  build(); io.observe(c); draw()
  addEventListener('resize', onResize)
  cleanup = () => { io.disconnect(); removeEventListener('resize', onResize); cancelAnimationFrame(raf) }
})
onUnmounted(() => cleanup())
</script>
