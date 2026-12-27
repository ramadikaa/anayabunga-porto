const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default {
  mounted(el, binding) {
    const value = binding.value || {}
    const variant = typeof value === 'string' ? value : value.variant || 'up'
    const delay = typeof value === 'object' && value.delay ? Number(value.delay) : 0

    el.classList.add('reveal-base', `reveal-${variant}`)
    if (delay > 0) {
      el.style.transitionDelay = `${delay}ms`
    }

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('reveal-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('reveal-visible')
            observer.unobserve(el)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -36px 0px'
      }
    )

    el._revealObserver = observer
    observer.observe(el)
  },
  beforeUnmount(el) {
    if (el._revealObserver) {
      el._revealObserver.disconnect()
      delete el._revealObserver
    }
  }
}
