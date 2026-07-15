import { useEffect, useRef } from 'react'

export function useScrollProgress(containerRef) {
  const progress = useRef(0)

  useEffect(() => {
    function onScroll() {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const scrolled = -rect.top
      let p = total > 0 ? scrolled / total : 0
      p = Math.min(Math.max(p, 0), 1)
      progress.current = p
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [containerRef])

  return progress
}