import { useEffect } from 'react'

// All of the page's motion that CSS can't do alone. Everything here is a progressive layer: the page
// is complete and readable without it, and none of it runs for people who prefer reduced motion.

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n))
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Throws a handful of confetti out of an element, used when the email address is copied. */
export function burst(from: HTMLElement) {
  if (reduced()) return
  const r = from.getBoundingClientRect()
  const ox = r.left + r.width / 2
  const oy = r.top + r.height / 2
  const colors = ['#f2b45a', '#d0c5ab', '#e8805a', '#a39a84', '#f7d9a0']
  for (let i = 0; i < 32; i++) {
    const size = 5 + Math.random() * 8
    const p = document.createElement('span')
    Object.assign(p.style, {
      position: 'fixed',
      left: `${ox}px`,
      top: `${oy}px`,
      width: `${size}px`,
      height: `${size * (Math.random() > 0.5 ? 1 : 0.4)}px`,
      background: colors[i % colors.length],
      borderRadius: Math.random() > 0.6 ? '50%' : '1px',
      zIndex: '120',
      pointerEvents: 'none',
    })
    document.body.append(p)
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.4
    const dist = 90 + Math.random() * 190
    const dx = Math.cos(angle) * dist
    const dy = Math.sin(angle) * dist
    const spin = Math.random() * 720 - 360
    p.animate(
      [
        { transform: 'translate(-50%, -50%) rotate(0deg)', opacity: 1 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) rotate(${spin / 2}deg)`, opacity: 1, offset: 0.55 },
        { transform: `translate(calc(-50% + ${dx * 1.15}px), calc(-50% + ${dy + 150}px)) rotate(${spin}deg)`, opacity: 0 },
      ],
      { duration: 1000 + Math.random() * 600, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' },
    ).onfinish = () => p.remove()
  }
}

export function useFx() {
  useEffect(() => {
    if (reduced()) return

    const root = document.documentElement
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const cleanups: Array<() => void> = []
    const listen = (
      target: EventTarget,
      type: string,
      fn: (e: Event) => void,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, fn, options)
      cleanups.push(() => target.removeEventListener(type, fn, options))
    }

    // Everything marked data-reveal waits hidden until it scrolls into view, then eases in,
    // siblings one after another.
    root.classList.add('fx')
    cleanups.push(() => root.classList.remove('fx'))
    // A picture behind a curtain (clip-path) counts as having no area, so the browser would never say
    // it had arrived; its parent is watched instead.
    const waiting = new Map<Element, HTMLElement[]>()
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          reveal.unobserve(e.target)
          for (const el of waiting.get(e.target) ?? []) {
            el.classList.add('in')
            // Once it has arrived the stagger delay must not slow its hover effects down.
            setTimeout(() => el.style.setProperty('--s', '0'), 1800)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -5% 0px' },
    )
    const placed = new Map<Element, number>()
    document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
      const parent = el.parentElement!
      const n = placed.get(parent) ?? 0
      placed.set(parent, n + 1)
      el.style.setProperty('--s', String(Math.min(n, 5)))
      const watched = el.dataset.reveal === 'clip' ? parent : el
      waiting.set(watched, [...(waiting.get(watched) ?? []), el])
      reveal.observe(watched)
    })
    cleanups.push(() => reveal.disconnect())

    // One animation loop drives the scroll bar, the tickers and the cursor.
    const bar = document.querySelector<HTMLElement>('.progress')
    const cursor = document.querySelector<HTMLElement>('.cursor')
    let docMax = 1
    const measure = () => {
      docMax = Math.max(1, root.scrollHeight - window.innerHeight)
    }
    measure()
    const resize = new ResizeObserver(measure)
    resize.observe(document.body)
    cleanups.push(() => resize.disconnect())

    const tickers = Array.from(document.querySelectorAll<HTMLElement>('[data-ticker]')).map((el) => {
      const track = el.firstElementChild as HTMLElement
      const t = { el, track, dir: Number(el.dataset.ticker) || 1, pos: 0, half: 0, visible: false }
      const size = new ResizeObserver(() => {
        const was = t.half
        t.half = track.scrollWidth / 2
        if (!was && t.dir < 0) t.pos = t.half
      })
      size.observe(track)
      const seen = new IntersectionObserver(([e]) => (t.visible = e.isIntersecting))
      seen.observe(el)
      cleanups.push(() => {
        size.disconnect()
        seen.disconnect()
      })
      return t
    })

    let mx = -100
    let my = -100
    let cx = mx
    let cy = my
    let lastY = window.scrollY
    let velocity = 0
    let last = performance.now()
    let raf = 0
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(48, now - last) / 16.667
      last = now

      const y = window.scrollY
      velocity = lerp(velocity, y - lastY, 0.12)
      lastY = y
      if (bar) bar.style.transform = `scaleX(${clamp(y / docMax, 0, 1)})`

      // The tickers drift on their own and surge when the page is scrolled.
      const surge = Math.min(Math.abs(velocity) * 0.6, 28)
      for (const t of tickers) {
        if (!t.visible || !t.half) continue
        t.pos = (((t.pos + t.dir * (1.1 + surge) * dt) % t.half) + t.half) % t.half
        t.track.style.transform = `translate3d(${-t.pos}px, 0, 0)`
      }

      if (cursor) {
        cx = lerp(cx, mx, 0.2)
        cy = lerp(cy, my, 0.2)
        cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`
      }
    }
    raf = requestAnimationFrame(frame)
    cleanups.push(() => cancelAnimationFrame(raf))

    if (fine) {
      const hero = document.querySelector<HTMLElement>('.hero')
      const magnets = Array.from(document.querySelectorAll<HTMLElement>('[data-magnetic]'))
      const pulled = new WeakMap<HTMLElement, { x: number; y: number }>()

      listen(document, 'pointermove', (e) => {
        const p = e as PointerEvent
        const target = p.target as Element
        mx = p.clientX
        my = p.clientY
        if (cursor) {
          cursor.classList.add('on')
          cursor.classList.toggle('hot', !!target.closest('a, button, summary, .card-swap-slot, .gallery, .lanyard-card'))
        }

        // Cards, buttons and photos all light up around the pointer.
        const spot = target.closest<HTMLElement>('[data-spot], [data-chroma], .btn')
        if (spot) {
          const r = spot.getBoundingClientRect()
          spot.style.setProperty('--mx', `${p.clientX - r.left}px`)
          spot.style.setProperty('--my', `${p.clientY - r.top}px`)
        }

        if (hero && window.scrollY < window.innerHeight) {
          hero.style.setProperty('--px', ((p.clientX / window.innerWidth - 0.5) * 2).toFixed(3))
          hero.style.setProperty('--py', ((p.clientY / window.innerHeight - 0.5) * 2).toFixed(3))
        }

        // Buttons lean towards the pointer when it comes close.
        for (const m of magnets) {
          const r = m.getBoundingClientRect()
          const was = pulled.get(m) ?? { x: 0, y: 0 }
          const dx = p.clientX - (r.left + r.width / 2 - was.x)
          const dy = p.clientY - (r.top + r.height / 2 - was.y)
          const near = Math.hypot(dx, dy) < Math.max(r.width, r.height) * 0.85
          const to = near ? { x: dx * 0.28, y: dy * 0.4 } : { x: 0, y: 0 }
          pulled.set(m, to)
          m.style.translate = `${to.x.toFixed(1)}px ${to.y.toFixed(1)}px`
        }
      })

      // Systems index: entries lean towards the pointer, the nearest most of all.
      const index = document.querySelector<HTMLElement>('.index')
      if (index) {
        const entries = Array.from(index.querySelectorAll<HTMLElement>('a'))
        listen(index, 'pointermove', (e) => {
          const y = (e as PointerEvent).clientY
          for (const a of entries) {
            const r = a.getBoundingClientRect()
            const near = clamp(1 - Math.abs(y - (r.top + r.height / 2)) / 110, 0, 1)
            a.style.setProperty('--near', near.toFixed(2))
          }
        })
        listen(index, 'pointerleave', () => entries.forEach((a) => a.style.setProperty('--near', '0')))
      }

      // Clicking a card sends a ripple out from the click.
      listen(document, 'click', (e) => {
        const ev = e as MouseEvent
        const card = (ev.target as Element).closest<HTMLElement>('[data-spot]')
        if (!card) return
        const r = card.getBoundingClientRect()
        const wave = document.createElement('span')
        Object.assign(wave.style, {
          position: 'absolute',
          left: `${ev.clientX - r.left}px`,
          top: `${ev.clientY - r.top}px`,
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: 'rgba(242, 180, 90, 0.28)',
          pointerEvents: 'none',
          zIndex: '-1',
        })
        card.append(wave)
        wave.animate(
          [
            { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
            { transform: 'translate(-50%, -50%) scale(26)', opacity: 0 },
          ],
          { duration: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
        ).onfinish = () => wave.remove()
      })

      listen(root, 'pointerleave', () => {
        cursor?.classList.remove('on')
        hero?.style.setProperty('--px', '0')
        hero?.style.setProperty('--py', '0')
        for (const m of magnets) m.style.translate = ''
      })

      // Letters shuffle into place when the pointer lands on a link.
      const letters = 'abcdefghijklmnopqrstuvwxyz'
      const timers = new WeakMap<Element, number>()
      listen(document, 'mouseover', (e) => {
        const ev = e as MouseEvent
        const el = (ev.target as Element).closest<HTMLElement>('[data-scramble]')
        if (!el || el.contains(ev.relatedTarget as Node | null)) return
        const node = el.firstChild
        if (!node || el.childNodes.length !== 1 || node.nodeType !== Node.TEXT_NODE) return
        const original = (el.dataset.text ??= node.nodeValue ?? '')
        window.clearInterval(timers.get(el))
        let step = 0
        const total = 14
        const id = window.setInterval(() => {
          step++
          node.nodeValue = Array.from(original, (c, i) =>
            c === ' ' || i < (step / total) * original.length ? c : letters[Math.floor(Math.random() * 26)],
          ).join('')
          if (step >= total) {
            window.clearInterval(id)
            node.nodeValue = original
          }
        }, 32)
        timers.set(el, id)
      })
    }

    return () => cleanups.forEach((fn) => fn())
  }, [])
}
