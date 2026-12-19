import { lazy, Suspense, useEffect, useRef, useState } from 'react'

const Guestbook = lazy(() => import('./Guestbook'))

function DeferredGuestbook() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [shouldLoad, setShouldLoad] = useState(false)

  useEffect(() => {
    const container = containerRef.current

    if (!container) return

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true)
          observer.disconnect()
        }
      },
      {
        rootMargin: '800px 0px',
      },
    )

    observer.observe(container)

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={containerRef} style={{ minHeight: '680px' }}>
      {shouldLoad && (
        <Suspense
          fallback={<div style={{ minHeight: '680px' }} />}
        >
          <Guestbook />
        </Suspense>
      )}
    </div>
  )
}

export default DeferredGuestbook