import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const move = (event) => setPosition({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', move)

    document.querySelectorAll('a, button').forEach((el) => {
      el.addEventListener('mouseenter', () => setHovered(true))
      el.addEventListener('mouseleave', () => setHovered(false))
    })

    return () => {
      window.removeEventListener('mousemove', move)
      document.querySelectorAll('a, button').forEach((el) => {
        el.removeEventListener('mouseenter', () => setHovered(true))
        el.removeEventListener('mouseleave', () => setHovered(false))
      })
    }
  }, [])

  return (
    <div
      className={`pointer-events-none fixed top-0 left-0 z-50 transition-transform duration-150 ${hovered ? 'scale-110' : 'scale-75'}`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    >
      <div className="h-10 w-10 rounded-full border border-slate-300/80 bg-white/80 shadow-sm" />
    </div>
  )
}
