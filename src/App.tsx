import { Fragment, useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { burst, useFx } from './fx'
import Gallery from './Gallery'
import { Light } from './Glass'
import Lanyard from './Lanyard'
import NavDock from './NavDock'
import Projects from './Projects'
import bench from './assets/photos/bench.webp'
import denimFront from './assets/photos/denim-front.webp'
import denimSide from './assets/photos/denim-side.webp'
import forestRoad from './assets/photos/forest-road.webp'
import forestWalk from './assets/photos/forest-walk.webp'
import heroCutout from './assets/photos/hero-cutout.webp'
import night from './assets/photos/night.webp'
import palmFront from './assets/photos/palm-front.webp'
import palmSide from './assets/photos/palm-side.webp'
import picklebookSchedule from './assets/photos/picklebook-app-schedule.webp'
import picklebookSite from './assets/photos/picklebook-site.webp'
import posibliSite from './assets/photos/posibli-site.webp'
import synapsegoHome from './assets/photos/synapsego-app-home.webp'
import synapsegoSite from './assets/photos/synapsego-site.webp'
import turtleneck from './assets/photos/turtleneck.webp'
import vistaySite from './assets/photos/vistay-site.webp'
import walkway from './assets/photos/walkway.webp'
import yuaskmeSite from './assets/photos/yuaskme-site.webp'
import {
  approach,
  areas,
  curiosity,
  ecosystem,
  exploring,
  families,
  featured,
  person,
  shipped,
  systemCount,
  tools,
} from './content'
import type { System } from './content'

const allSystems = families.flatMap((f) => f.systems)
const byId = (id: string) => allSystems.find((s) => s.id === id)!

// Each case study shows the product's real website, with a phone screen from the app where there is one.
const shots: Record<string, { site: string; phone?: string; phoneHeight?: number }> = {
  posibli: { site: posibliSite },
  vistay: { site: vistaySite },
  yuaskme: { site: yuaskmeSite },
  picklebook: { site: picklebookSite, phone: picklebookSchedule, phoneHeight: 1066 },
  synapsego: { site: synapsegoSite, phone: synapsegoHome, phoneHeight: 1091 },
}

// The photos in the About carousel, and the ones around the contact section.
const strip = [
  { src: forestWalk, title: 'Forest walk', alt: 'Eleandre Sales walking along a forest path' },
  { src: palmSide, title: 'Palm road', alt: 'Eleandre Sales on a palm-lined road, seen from the side' },
  { src: bench, title: 'Bench', alt: 'Eleandre Sales sitting on a bench' },
  { src: denimSide, title: 'Denim', alt: 'Eleandre Sales in a denim jacket, seen from the side' },
  { src: forestRoad, title: 'Forest road', alt: 'Eleandre Sales standing on a road through a forest' },
  { src: turtleneck, title: 'Turtleneck', alt: 'Eleandre Sales in a turtleneck' },
  { src: walkway, title: 'Walkway', alt: 'Eleandre Sales on a covered walkway' },
  { src: palmFront, title: 'Palm road, front', alt: 'Eleandre Sales on a palm-lined road, facing the camera' },
]
// The top-left corner belongs to the lanyard badge.
const scattered = [palmSide, bench, forestWalk]

const external = { target: '_blank', rel: 'noopener noreferrer' }

// Oversized words, one span per letter so each can rise and sink on its own.
function Word({ text, delay = 0 }: { text: string; delay?: number }) {
  return (
    <>
      {Array.from(text).map((ch, i) => (
        <span key={i} className="ch" style={{ '--i': i, '--d': `${delay + i * 45}ms` } as CSSProperties}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </>
  )
}

// A heading split into words, so each can rise out of a blur one after another once scrolled into view.
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="w" style={{ '--w': i } as CSSProperties}>
            {word}
          </span>
        </Fragment>
      ))}
    </>
  )
}

// An odometer: each digit is a strip of 0 to 9 twice over that rolls round to its number once scrolled into view.
function Counter({ value }: { value: number }) {
  return (
    <>
      <span className="sr-only">{value}</span>
      <span className="counter" aria-hidden="true">
        {String(value)
          .split('')
          .map((d, i) => (
            <span key={i} className="digit" style={{ '--d': Number(d), '--i': i } as CSSProperties}>
              <span className="digit-strip">
                {Array.from({ length: 20 }, (_, n) => (
                  <span key={n}>{n % 10}</span>
                ))}
              </span>
            </span>
          ))}
      </span>
    </>
  )
}

// A photo in black and white; a circle of its colour follows the pointer across it.
function Chroma({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <div className="chroma" data-chroma data-reveal="clip">
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
      <img className="chroma-color" src={src} alt="" aria-hidden="true" width={w} height={h} loading="lazy" decoding="async" />
    </div>
  )
}

// Two rows of glass chips, each a name, that drift past in opposite directions and surge when the page is scrolled.
function Ticker({ words, dir }: { words: string[]; dir: 1 | -1 }) {
  return (
    <div className="ticker" aria-hidden="true" data-ticker={dir}>
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <span key={copy}>
            {words.map((w, i) => (
              <span key={`${w}-${i}`} className="ticker-chip">
                {w}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  )
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 6v80M14 52l36 36 36-36" fill="none" stroke="currentColor" strokeWidth="11" />
    </svg>
  )
}

export default function App() {
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle')
  const [section, setSection] = useState('')
  const [system, setSystem] = useState('')

  useFx()

  // The big words sink back into their lines as their block scrolls away.
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-sink]'))
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      for (const b of blocks) {
        const r = b.getBoundingClientRect()
        const past = reduced.matches ? 0 : Math.min(1, Math.max(0, -r.top / (r.height || vh)))
        b.style.setProperty('--sink', String(Math.round(past * 1000) / 10))
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  // Which section, and which system in the archive, is crossing the middle of the screen.
  useEffect(() => {
    const watch = (selector: string, set: (id: string) => void) => {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) set(e.target.id)
        },
        { rootMargin: '-45% 0px -55% 0px' },
      )
      document.querySelectorAll(selector).forEach((el) => io.observe(el))
      return io
    }
    const a = watch('main > section, main > header, body footer', setSection)
    const b = watch('.system', setSystem)
    return () => {
      a.disconnect()
      b.disconnect()
    }
  }, [])

  // A link to a system opens its details before the browser scrolls to it, including on page load.
  useEffect(() => {
    const open = (id: string) => {
      const el = id ? document.getElementById(id) : null
      if (el instanceof HTMLDetailsElement) el.open = true
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a[href^="#"]')
      if (a) open(a.getAttribute('href')!.slice(1))
    }
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) {
      open(id)
      // Fonts and the opening panel change the page height for a moment after load, so land on
      // the system once they have settled, and again when the panel has finished opening.
      const land = () => document.getElementById(id)?.scrollIntoView({ behavior: 'instant', block: 'start' })
      const loaded = new Promise((done) =>
        document.readyState === 'complete' ? done(null) : window.addEventListener('load', done, { once: true }),
      )
      Promise.all([document.fonts.ready, loaded]).then(() => {
        land()
        setTimeout(land, 550)
      })
    }
    const onHash = () => open(decodeURIComponent(window.location.hash.slice(1)))
    document.addEventListener('click', onClick)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  const copyEmail = async (button: HTMLElement) => {
    try {
      await navigator.clipboard.writeText(person.email)
      setCopy('copied')
      burst(button)
    } catch {
      setCopy('failed')
    }
    setTimeout(() => setCopy('idle'), 3000)
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="progress" aria-hidden="true" />
      <div className="cursor" aria-hidden="true" />

      <NavDock section={section} />

      <main id="main">
        {/* Hero */}
        <header className="hero" id="top" data-sink>
          <img
            className="hero-photo"
            src={heroCutout}
            alt="Eleandre Sales in a black suit and round sunglasses, adjusting his tie"
            width="1080"
            height="1935"
            fetchPriority="high"
          />

          <a href="#top" className="logo" aria-label={`${person.name}, back to top`}>
            <span>{person.first}</span>
            <span>{person.last}</span>
          </a>
          <p className="hero-place">{person.location}</p>

          <h1 className="sr-only">
            {person.name}, software developer. {person.intro}
          </h1>
          <div className="hero-words" aria-hidden="true">
            <span className="line line-1">
              <Word text="Software" />
              <span className="amp">
                <Word text="&" delay={360} />
              </span>
            </span>
            <span className="line line-2">
              <Word text="Business" delay={180} />
            </span>
            <span className="line line-3">
              <Word text="Systems" delay={320} />
              <span className="ch hero-arrow" style={{ '--i': 7, '--d': '700ms' } as CSSProperties}>
                <Arrow />
              </span>
            </span>
          </div>

          <div className="hero-bottom">
            <p className="hero-intro">
              I’m {person.first}, a software developer in the Philippines. {person.intro}
            </p>
            <div className="actions">
              <a className="btn" href={`mailto:${person.email}`} data-magnetic>
                <Light />
                <span className="btn-label">Email me</span>
              </a>
              <a className="link" href="#work">
                See selected work
              </a>
            </div>
          </div>
        </header>

        <Ticker words={allSystems.map((s) => s.name)} dir={1} />

        {/* What I do: how the systems fit together */}
        <section className="what" id="what" aria-labelledby="what-title">
          <h2 id="what-title" className="big what-title" data-reveal="split">
            <Words text={person.statement} />
          </h2>
          <p className="lead" data-reveal>
            {person.scope} One point of sale grew into <Counter value={systemCount} /> connected systems.
          </p>
          <div className="eco">
            {ecosystem.map((e) => (
              <div key={e.title} data-reveal data-spot>
                <h3>{e.title}</h3>
                <p>
                  {e.body.map((part, i) =>
                    typeof part === 'string' ? (
                      part
                    ) : (
                      <a key={i} href={`#${part[1]}`}>
                        {part[0]}
                      </a>
                    ),
                  )}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected work */}
        <section className="featured" id="work" aria-labelledby="work-title">
          <header className="featured-head" data-sink>
            <h2 id="work-title" className="giant">
              <span className="sr-only">Selected work</span>
              <span className="line" aria-hidden="true">
                <Word text="Selected" />
              </span>
              <span className="line line-indent" aria-hidden="true">
                <Word text="work" delay={150} />
              </span>
            </h2>
          </header>

          <Projects
            items={featured.map((f) => {
              const s = byId(f.id)
              return {
                id: s.id,
                name: s.name,
                kind: s.kind,
                summary: s.summary,
                caps: f.capabilities,
                role: f.role,
                tech: s.tech.slice(0, 6).join(', '),
                next: f.link,
                site: shots[f.id].site,
                phone: shots[f.id].phone,
                phoneHeight: shots[f.id].phoneHeight,
              }
            })}
          />
        </section>

        {/* Shipped */}
        <section className="shipped" id="shipped" aria-labelledby="shipped-title">
          <header data-sink>
            <h2 id="shipped-title" className="giant">
              <span className="sr-only">Shipped and running</span>
              <span className="line" aria-hidden="true">
                <Word text="Shipped" />
              </span>
              <span className="line line-indent" aria-hidden="true">
                <Word text="and" delay={150} />
              </span>
              <span className="line" aria-hidden="true">
                <Word text="running" delay={300} />
              </span>
            </h2>
          </header>
          <ul className="proofs">
            {shipped.map((a) => (
              <li key={a.title} className="proof" data-reveal data-spot>
                <h3>{a.title}</h3>
                <p className="proof-need">{a.need}</p>
                <p className="proof-built">{a.built}</p>
                <p className="proof-detail">{a.detail}</p>
                <a className="link" href={`#${a.link}`}>
                  {byId(a.link).name} in detail
                </a>
              </li>
            ))}
          </ul>
          <div className="exploring" data-reveal>
            <h3>Still exploring, not shipped</h3>
            <ul>
              {exploring.map((x) => (
                <li key={x.text}>
                  <a href={`#${x.link}`}>{x.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* About */}
        <section className="about" id="about" aria-labelledby="about-title">
          <h2 id="about-title" className="big about-lead" data-reveal="split">
            <Words text={person.about} />
          </h2>

          <div className="about-row about-start">
            <Chroma
              src={denimFront}
              alt="Eleandre Sales in a denim jacket and round sunglasses"
              w={900}
              h={1350}
            />
            <div className="about-text">
              <p className="body" data-reveal>
                {approach}
              </p>
              <p className="body" data-reveal>
                {curiosity}
              </p>
            </div>
          </div>

          <Gallery photos={strip} />

          <div className="about-row about-focus">
            <p className="big" data-reveal="split">
              <Words text={person.focusLine} />
            </p>
            <Chroma
              src={night}
              alt="Eleandre Sales at night in round sunglasses and a black T-shirt"
              w={1200}
              h={1200}
            />
          </div>

          <div className="about-row split">
            <h3 className="sub">What I work on</h3>
            <ul className="areas">
              {areas.map((a) => (
                <li key={a.title} data-reveal data-spot>
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="about-row split">
            <h3 className="sub">Tools and technologies</h3>
            <dl className="tools">
              {tools.map((t) => (
                <div key={t.group} data-reveal data-spot>
                  <dt>{t.group}</dt>
                  <dd>{t.items.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Every system */}
        <section className="archive" id="archive" aria-labelledby="archive-title">
          <h2 id="archive-title" className="big" data-reveal="split">
            <Words text={`All ${systemCount} systems`} />
          </h2>
          <Ticker words={[...new Set(tools.flatMap((t) => t.items))].slice(0, 18)} dir={-1} />
          <p className="lead">Open any system for its modules, workflows and the technology behind it.</p>

          <div className="archive-grid">
            <nav className="index" aria-label="Systems index">
              {families.map((fam) => (
                <div key={fam.name}>
                  <p>{fam.name}</p>
                  <ul>
                    {fam.systems.map((s) => (
                      <li key={s.id}>
                        <a href={`#${s.id}`} aria-current={system === s.id ? 'true' : undefined}>
                          {s.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>

            <div>
              {families.map((fam) => (
                <section key={fam.name} className="family" aria-labelledby={`fam-${fam.systems[0].id}`}>
                  <h3 id={`fam-${fam.systems[0].id}`} className="family-name">
                    {fam.name}
                  </h3>
                  {fam.systems.map((s) => (
                    <SystemRow key={s.id} system={s} />
                  ))}
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Contact */}
      <footer className="footer" id="contact" aria-labelledby="contact-title">
        <div className="together" data-reveal="bounce">
          <Lanyard photo={denimFront} name={person.name} role={person.role} place={person.location} />
          {scattered.map((src, i) => (
            <img
              key={i}
              className={`float float-${i + 2}`}
              style={{ '--k': i } as CSSProperties}
              src={src}
              alt=""
              width="900"
              height="900"
              loading="lazy"
              decoding="async"
            />
          ))}
          <h2 id="contact-title" data-reveal="split">
            <Words text="Let’s build something together" />
          </h2>
          <p className="lead" data-reveal>
            Have a process that should be a system? Tell me about it.
          </p>
          <a className="mail" href={`mailto:${person.email}`} data-scramble>
            {person.email}
          </a>
          <div className="actions">
            <button
              type="button"
              className="btn btn-quiet"
              data-magnetic
              onClick={(e) => copyEmail(e.currentTarget)}
            >
              <Light />
              <span className="btn-label">
                {copy === 'copied' ? 'Copied' : 'Copy email address'}
                {copy === 'copied' && (
                  <svg className="tick" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 13l6 6L21 6" />
                  </svg>
                )}
              </span>
            </button>
          </div>
          <p className="copy-status" role="status">
            {copy === 'copied' && 'Email address copied to your clipboard.'}
            {copy === 'failed' && 'Couldn’t copy automatically. Select the address above to copy it.'}
          </p>
        </div>

        <div className="footer-bottom">
          <ul className="footer-links">
            {person.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} {...external}>
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
          <p>
            © {new Date().getFullYear()} {person.name}
          </p>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}

function SystemRow({ system: s }: { system: System }) {
  return (
    <details className="system" id={s.id} data-reveal>
      <summary>
        <span className="system-name">{s.name}</span>
        <span className="system-kind">{s.kind}</span>
        <span className="system-summary">{s.summary}</span>
        <span className="system-toggle" aria-hidden="true" />
      </summary>
      <div className="system-body">
        {s.status && <p className="system-status">{s.status}</p>}
        {s.lead && <p className="system-lead">{s.lead}</p>}
        {s.steps && (
          <div className="steps">
            <h4>{s.steps.title}</h4>
            <ol>
              {s.steps.list.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        )}
        <div className="parts">
          {s.parts.map((p) => (
            <div key={p.title} className="part">
              <h4>{p.title}</h4>
              {p.body && <p>{p.body}</p>}
              {p.items && (
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
        <p className="system-tech">Built with {s.tech.join(', ')}.</p>
        {s.exploring && <p className="system-note">Exploring, not built yet: {s.exploring}</p>}
        {s.planned && <p className="system-note">Planned, not built yet: {s.planned}</p>}
      </div>
    </details>
  )
}
