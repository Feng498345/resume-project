import { useEffect, useRef } from 'react'

// Canvas 粒子星空背景
export default function ParticleField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    class Particle {
      constructor() {
        this.reset()
        this.y = Math.random() * canvas.height
      }

      reset() {
        this.x = Math.random() * (canvas?.width || window.innerWidth)
        this.y = (canvas?.height || window.innerHeight) + 10
        this.size = Math.random() * 1.5 + 0.5
        this.speedY = -(Math.random() * 0.3 + 0.1)
        this.speedX = (Math.random() - 0.5) * 0.2
        this.opacity = Math.random() * 0.5 + 0.15
        this.twinkle = Math.random() * Math.PI * 2
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX
        this.twinkle += 0.02

        if (this.y < -10 || this.x < -10 || this.x > (canvas?.width || 1920) + 10) {
          this.reset()
          this.y = (canvas?.height || 1080) + 10
        }
      }

      draw(ctx) {
        const twinkleOpacity = this.opacity + Math.sin(this.twinkle) * 0.15
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(150, 200, 240, ${Math.max(0.05, twinkleOpacity)})`
        ctx.fill()

        // 微光晕
        if (this.size > 1.2) {
          ctx.beginPath()
          ctx.arc(this.x, this.y, this.size * 2.5, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0, 180, 216, ${Math.max(0, twinkleOpacity * 0.15)})`
          ctx.fill()
        }
      }
    }

    const init = () => {
      resize()
      const count = Math.min(Math.floor((canvas.width * canvas.height) / 8000), 180)
      particles = Array.from({ length: count }, () => new Particle())
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach((p) => {
        p.update()
        p.draw(ctx)
      })
      animationId = requestAnimationFrame(animate)
    }

    init()
    animate()
    window.addEventListener('resize', resize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      className="absolute inset-0 z-0"
      aria-hidden="true"
    />
  )
}
