<template>
  <div class="sparkle-layer fixed inset-0 pointer-events-none z-[150] overflow-hidden" aria-hidden="true">
    <span
      v-for="p in particles"
      :key="p.id"
      class="sparkle-particle"
      :style="{
        left: p.x + 'px',
        top: p.y + 'px',
        fontSize: p.size + 'px',
        color: p.color,
        '--drift-x': p.driftX + 'px',
        '--drift-y': p.driftY + 'px'
      }"
    >
      {{ p.symbol }}
    </span>
  </div>
</template>

<script>
const SYMBOLS = ['✦', '✿', '♥', '·', '✧']
const COLORS = ['#A63A50', '#E8AEB6', '#F4C8CE', '#C85C72']

export default {
  name: 'SparkleCursor',
  data() {
    return {
      particles: [],
      enabled: false
    }
  },
  created() {
    this.lastSpawn = 0
    this.nextId = 1
    this.timers = new Set()
  },
  mounted() {
    const canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (canHover && !reduced) {
      this.enabled = true
      window.addEventListener('pointermove', this.onMove, { passive: true })
    }
  },
  beforeUnmount() {
    window.removeEventListener('pointermove', this.onMove)
    this.timers.forEach((t) => clearTimeout(t))
    this.timers.clear()
  },
  methods: {
    onMove(event) {
      if (!this.enabled) return
      const now = performance.now()
      if (now - this.lastSpawn < 70) return
      this.lastSpawn = now

      const id = this.nextId++
      const particle = {
        id,
        x: event.clientX + (Math.random() * 14 - 7),
        y: event.clientY + (Math.random() * 14 - 7),
        size: Math.floor(Math.random() * 8) + 9,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        symbol: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
        driftX: Math.round(Math.random() * 28 - 14),
        driftY: Math.round(-16 - Math.random() * 20)
      }

      if (this.particles.length >= 14) {
        this.particles.shift()
      }
      this.particles.push(particle)

      const timer = setTimeout(() => {
        this.particles = this.particles.filter((p) => p.id !== id)
        this.timers.delete(timer)
      }, 750)
      this.timers.add(timer)
    }
  }
}
</script>

<style scoped>
.sparkle-particle {
  position: fixed;
  transform: translate(-50%, -50%) scale(0.9);
  animation: sparkleTrail 0.72s cubic-bezier(0.22, 1, 0.36, 1) forwards;
  will-change: transform, opacity;
  user-select: none;
}

@keyframes sparkleTrail {
  0% {
    opacity: 0.9;
    transform: translate(-50%, -50%) scale(0.7) rotate(0deg);
  }
  40% {
    opacity: 1;
    transform: translate(calc(-50% + var(--drift-x) * 0.4), calc(-50% + var(--drift-y) * 0.4)) scale(1.15) rotate(20deg);
  }
  100% {
    opacity: 0;
    transform: translate(calc(-50% + var(--drift-x)), calc(-50% + var(--drift-y))) scale(0.3) rotate(55deg);
  }
}

@media (prefers-reduced-motion: reduce), (hover: none) {
  .sparkle-layer {
    display: none;
  }
}
</style>
