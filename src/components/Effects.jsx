import { useEffect, useRef } from 'react'

// Barra de progresso de leitura + luz que segue o cursor.
export default function Effects() {
  const bar = useRef(null)
  const glow = useRef(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const max = document.documentElement.scrollHeight - innerHeight
        bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
      })
    }
    const onMove = (e) => {
      glow.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
      glow.current.style.opacity = 1
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    const fine = matchMedia('(pointer: fine)').matches
    if (fine) addEventListener('pointermove', onMove, { passive: true })
    return () => {
      removeEventListener('scroll', onScroll)
      removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="progress" ref={bar} aria-hidden="true" />
      <div className="spotlight" ref={glow} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
    </>
  )
}
