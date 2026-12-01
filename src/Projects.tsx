import { useRef, useState } from 'react'
import { Light } from './Glass'
import CardSwap, { Card } from './vendor/CardSwap'
import type { CardSwapHandle } from './vendor/CardSwap'

// Selected work as the React Bits Card Swap, in its "tower" preset: cards stack straight up, each one further
// back, and the front card is sent to the back on a timer, by dragging or flinging it, or with the arrows.
// The front project is described beside the stack.

export type Project = {
  id: string
  name: string
  kind: string
  summary: string
  caps: string[]
  role: string
  tech: string
  next?: string
  site: string
  phone?: string
  phoneHeight?: number
}

function Chevron({ flip }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M9 4l8 8-8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  )
}

export default function Projects({ items }: { items: Project[] }) {
  const [front, setFront] = useState(0)
  const stack = useRef<CardSwapHandle>(null)

  // The outer element is the one that scroll-reveals: its class is set by the page's script, so React
  // must never re-render it with a different className.
  return (
    <div data-reveal>
      <div className="swap">
        <div className="swap-stage">
          <CardSwap
            width={620}
            height={390}
            cardDistance={0}
            verticalDistance={56}
            depth={100}
            skewAmount={0}
            onChange={setFront}
            ref={stack}
          >
            {items.map((it) => (
              <Card key={it.id}>
                <div className="card-swap-item">
                  <div className="card-swap-head">
                    <span className="card-swap-icon">{it.name.charAt(0)}</span>
                    <span className="card-swap-title">{it.name}</span>
                  </div>
                  <div className="card-swap-media">
                    <img
                      className="case-shot"
                      src={it.site}
                      alt=""
                      width="1440"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                    {it.phone && (
                      <img
                        className="case-phone"
                        src={it.phone}
                        alt=""
                        width="528"
                        height={it.phoneHeight}
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </CardSwap>

          <div className="swap-controls">
            <button type="button" className="swap-btn" onClick={() => stack.current?.prev()} aria-label="Previous project">
              <Light />
              <Chevron flip />
            </button>
            <button type="button" className="swap-btn" onClick={() => stack.current?.next()} aria-label="Next project">
              <Light />
              <Chevron />
            </button>
            <span className="swap-count">
              {front + 1} of {items.length}
            </span>
          </div>
        </div>

        {/* Every project's description stays in the page; only the front one is shown. */}
        <div aria-live="polite">
          {items.map((it, i) => (
            <article key={it.id} className="swap-copy case-copy" id={`case-${it.id}`} hidden={i !== front}>
              <p className="case-kind">{it.kind}</p>
              <h3>{it.name}</h3>
              <p className="case-summary">{it.summary}</p>
              <ul className="case-caps">
                {it.caps.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <p className="case-role">{it.role}</p>
              <p className="case-tech">Built with {it.tech}</p>
              <a className="link" href={`#${it.id}`}>
                Full breakdown of {it.name}
              </a>
              {it.next && <p className="case-next">{it.next}</p>}
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
