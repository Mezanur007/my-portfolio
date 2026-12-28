// v-tilt: the element leans towards the mouse. Touch and reduced motion are left alone.
export const vTilt = {
  mounted(el) {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - y) * 8}deg`)
      el.style.setProperty('--ry', `${(x - 0.5) * 10}deg`)
      el.style.setProperty('--mx', `${x * 100}%`)
      el.style.setProperty('--my', `${y * 100}%`)
    })
    el.addEventListener('pointerleave', () => { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg') })
  },
}
