import { useEffect, useRef } from 'react'

// A badge on a band. The band is a chain of points under gravity (Verlet integration) with the badge
// hanging from its end; the badge can be grabbed, swung and thrown. It follows the look and feel of the
// React Bits Lanyard, without a 3D engine: the badge tilts in CSS 3D from how fast it is moving.

type Pt = { x: number; y: number; px: number; py: number }

const LINKS = 8 // band segments
const SEG = 34 // length of each, in px
const SWING = 120 // from the badge's hook to the point that sets which way it hangs
const GRAVITY = 0.55
const DAMPING = 0.992
const STEP = 1000 / 60

type Props = { photo: string; name: string; role: string; place: string }

export default function Lanyard({ photo, name, role, place }: Props) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const card = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const boxEl = box.current!
    const canvasEl = canvas.current!
    const cardEl = card.current!
    const ctx = canvasEl.getContext('2d')!
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#f2b45a'

    let w = 0
    let h = 0
    let ax = 0
    let dpr = 1
    let visible = false
    let woken = false
    let drag: { x: number; y: number; dx: number; dy: number } | null = null
    let tilt = 0
    let raf = 0
    let last = performance.now()
    let acc = 0
    const pts: Pt[] = []
    const hook = LINKS // index of the point the badge hangs from
    const swing = LINKS + 1 // index of the point below it

    const reset = () => {
      pts.length = 0
      for (let i = 0; i <= LINKS + 1; i++) {
        const y = i <= LINKS ? i * SEG : LINKS * SEG + SWING
        pts.push({ x: ax, y, px: ax, py: y })
      }
    }

    const measure = () => {
      const r = boxEl.getBoundingClientRect()
      const wasAx = ax
      w = r.width
      h = r.height
      ax = w * 0.16
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvasEl.width = Math.max(1, Math.round(w * dpr))
      canvasEl.height = Math.max(1, Math.round(h * dpr))
      if (!pts.length) reset()
      else {
        for (const p of pts) {
          p.x += ax - wasAx
          p.px += ax - wasAx
        }
      }
    }

    const link = (i: number, len: number) => {
      const a = pts[i]
      const b = pts[i + 1]
      const dx = b.x - a.x
      const dy = b.y - a.y
      const d = Math.hypot(dx, dy) || 1e-6
      const k = (d - len) / d
      if (i === 0) {
        b.x -= dx * k
        b.y -= dy * k
      } else {
        a.x += dx * k * 0.5
        a.y += dy * k * 0.5
        b.x -= dx * k * 0.5
        b.y -= dy * k * 0.5
      }
    }

    const step = () => {
      for (let i = 1; i < pts.length; i++) {
        const p = pts[i]
        const vx = (p.x - p.px) * DAMPING
        const vy = (p.y - p.py) * DAMPING
        p.px = p.x
        p.py = p.y
        p.x += vx
        p.y += vy + GRAVITY
      }
      // Held: the badge is pulled to the pointer, keeping the grip it was taken with.
      if (drag) {
        const b = pts[swing]
        b.x += (drag.x + drag.dx - b.x) * 0.45
        b.y += (drag.y + drag.dy - b.y) * 0.45
      }
      for (let it = 0; it < 12; it++) {
        pts[0].x = ax
        pts[0].y = 0
        for (let i = 0; i < LINKS; i++) link(i, SEG)
        link(hook, SWING)
      }
    }

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)

      // The band: a smoothed curve through the chain, with a darker edge and a stitched centre line.
      const path = () => {
        ctx.beginPath()
        ctx.moveTo(pts[0].x, pts[0].y)
        for (let i = 1; i < hook; i++) {
          const m = { x: (pts[i].x + pts[i + 1].x) / 2, y: (pts[i].y + pts[i + 1].y) / 2 }
          ctx.quadraticCurveTo(pts[i].x, pts[i].y, m.x, m.y)
        }
        ctx.lineTo(pts[hook].x, pts[hook].y)
      }
      ctx.lineJoin = 'round'
      ctx.lineCap = 'round'
      path()
      ctx.strokeStyle = '#a06a1c'
      ctx.lineWidth = 20
      ctx.stroke()
      path()
      ctx.strokeStyle = accent
      ctx.lineWidth = 16
      ctx.stroke()
      path()
      ctx.strokeStyle = 'rgba(17, 16, 13, 0.55)'
      ctx.lineWidth = 2
      ctx.setLineDash([3, 9])
      ctx.stroke()
      ctx.setLineDash([])
      // The ring the band hangs from.
      ctx.beginPath()
      ctx.arc(pts[0].x, 0, 9, 0, Math.PI * 2)
      ctx.fillStyle = '#d0c5ab'
      ctx.fill()

      const a = pts[hook]
      const b = pts[swing]
      const angle = Math.atan2(b.x - a.x, b.y - a.y)
      // The faster the badge moves sideways, the further it turns on its own axis, with a gentle idle sway.
      const speed = b.x - b.px
      const target = Math.max(-42, Math.min(42, -speed * 3.2)) + (drag ? 0 : Math.sin(now / 900) * 5)
      tilt += (target - tilt) * 0.15
      cardEl.style.transform = `translate(${a.x}px, ${a.y}px) perspective(900px) rotate(${-angle}rad) rotateY(${tilt}deg)`
      cardEl.style.setProperty('--tilt', tilt.toFixed(1))
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      acc = Math.min(acc + (now - last), 100)
      last = now
      if (!visible && !drag) return
      if (!w) return
      while (acc >= STEP) {
        step()
        acc -= STEP
      }
      draw(now)
    }

    measure()
    cardEl.style.left = '0'
    cardEl.style.marginLeft = `${-cardEl.offsetWidth / 2}px`
    boxEl.classList.add('live')

    if (reduced) {
      // No motion: let it settle once and draw it hanging.
      for (let i = 0; i < 400; i++) step()
      draw(0)
    } else {
      raf = requestAnimationFrame(frame)
    }

    const size = new ResizeObserver(() => {
      measure()
      if (reduced) draw(0)
    })
    size.observe(boxEl)

    // It is only simulated while on screen, and swings in the first time it arrives.
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !woken && !reduced) {
        woken = true
        // A push, not a jump: Verlet points carry their speed in the gap between x and px.
        pts[swing].px -= 5
        pts[hook].px -= 1.5
      }
    })
    seen.observe(boxEl)

    const local = (e: PointerEvent) => {
      const r = boxEl.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const down = (e: PointerEvent) => {
      if (reduced) return
      e.preventDefault()
      cardEl.setPointerCapture(e.pointerId)
      const p = local(e)
      const b = pts[swing]
      drag = { x: p.x, y: p.y, dx: b.x - p.x, dy: b.y - p.y }
      cardEl.classList.add('grabbing')
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      const p = local(e)
      drag.x = p.x
      drag.y = p.y
    }
    const up = () => {
      drag = null
      cardEl.classList.remove('grabbing')
    }
    cardEl.addEventListener('pointerdown', down)
    cardEl.addEventListener('pointermove', move)
    cardEl.addEventListener('pointerup', up)
    cardEl.addEventListener('pointercancel', up)

    return () => {
      cancelAnimationFrame(raf)
      size.disconnect()
      seen.disconnect()
      cardEl.removeEventListener('pointerdown', down)
      cardEl.removeEventListener('pointermove', move)
      cardEl.removeEventListener('pointerup', up)
      cardEl.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="lanyard" ref={box} aria-hidden="true">
      <canvas className="lanyard-band" ref={canvas} />
      <div className="lanyard-card" ref={card}>
        <span className="lanyard-clip" />
        <img src={photo} alt="" width="900" height="1350" draggable={false} />
        <div className="lanyard-info">
          <strong>{name}</strong>
          <span>{role}</span>
          <span>{place}</span>
        </div>
        <span className="lanyard-sheen" />
      </div>
    </div>
  )
}
