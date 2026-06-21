import { useEffect } from 'react'

export default function HeroParticles() {
  useEffect(() => {
    const canvas = document.getElementById('hero-particles')
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const particles = Array.from({ length: 40 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight * 0.8,
      radius: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.4 + 0.2,
    }))

    function resize() {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((particle) => {
        particle.y -= particle.speed
        if (particle.y < -10) particle.y = canvas.height + 20
        ctx.beginPath()
        ctx.fillStyle = `rgba(0,212,255,${particle.alpha})`
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fill()
      })
      requestAnimationFrame(draw)
    }

    resize()
    window.addEventListener('resize', resize)
    draw()

    return () => window.removeEventListener('resize', resize)
  }, [])

  return <canvas id="hero-particles" className="pointer-events-none absolute inset-0 h-full w-full" />
}
