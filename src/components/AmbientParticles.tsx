import { useEffect, useRef } from 'react'
import { useSettings } from '../lib/settings'

/**
 * Dust drifting through a beam of desk-lamp light. Canvas 2D, capped DPR,
 * paused off-screen and when the tab is hidden; disabled on low-power devices,
 * reduced motion, and presentation mode.
 */
export function AmbientParticles({ count = 46 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { reduced, low, presenting } = useSettings()
  const off = reduced || low || presenting

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || off) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    let w = 0
    let h = 0
    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const motes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.00012,
      vy: -0.00004 - Math.random() * 0.0001,
      a: 0.15 + Math.random() * 0.45,
      phase: Math.random() * Math.PI * 2,
    }))

    let raf = 0
    let visible = true
    let last = performance.now()
    const draw = (now: number) => {
      raf = 0
      const dt = Math.min(now - last, 50)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const m of motes) {
        m.x += m.vx * dt
        m.y += m.vy * dt
        m.phase += dt * 0.0012
        if (m.y < -0.02) m.y = 1.02
        if (m.x < -0.02) m.x = 1.02
        if (m.x > 1.02) m.x = -0.02
        // Brighter inside the lamp's cone (upper-left of the desk).
        const light = Math.max(0, 1 - Math.hypot(m.x - 0.32, m.y - 0.3) * 1.4)
        const alpha = m.a * (0.35 + light) * (0.75 + Math.sin(m.phase) * 0.25)
        ctx.beginPath()
        ctx.fillStyle = `rgba(245, 226, 180, ${Math.min(alpha, 0.85)})`
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2)
        ctx.fill()
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(draw)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    })
    io.observe(canvas)
    const onVis = () => {
      if (!document.hidden && visible && !raf) {
        last = performance.now()
        raf = requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('resize', resize)
    }
  }, [off, count])

  if (off) return null
  return <canvas ref={canvasRef} className="particles" aria-hidden="true" />
}
