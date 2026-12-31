export default defineNuxtPlugin((nuxtApp) => {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding) {
      if (prefersReduced) {
        el.classList.add('is-revealed')
        return
      }

      const opts =
        typeof binding.value === 'object' && binding.value !== null
          ? binding.value
          : typeof binding.value === 'number'
            ? { delay: binding.value }
            : {}

      const variant = opts.variant || 'up'
      const delay = opts.delay || 0

      el.classList.add('reveal-base', `reveal-${variant}`)
      if (delay) {
        el.style.transitionDelay = `${delay}ms`
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              el.classList.add('is-revealed')
              observer.unobserve(el)
            }
          }
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -36px 0px',
        },
      )

      observer.observe(el)
      ;(el as HTMLElement & { __revealObserver?: IntersectionObserver }).__revealObserver = observer
    },
    getSSRProps() {
      return {}
    },
    unmounted(el: HTMLElement) {
      const obs = (el as HTMLElement & { __revealObserver?: IntersectionObserver }).__revealObserver
      obs?.disconnect()
    },
  })
})
