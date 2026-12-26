import { useEffect, useRef, useState } from 'react'

/**
 * useReveal — attaches an IntersectionObserver to the returned ref and
 * flips `visible` to true the first time the element enters the viewport.
 * Used to drive the `.reveal` CSS class (opacity/translate transition).
 */
export default function useReveal(options = {}) {
  const { threshold = 0.08, rootMargin = '0px 0px -40px 0px', root = null } = options
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(node)
        }
      },
      { threshold, rootMargin, root }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin, root])

  return [ref, visible]
}
