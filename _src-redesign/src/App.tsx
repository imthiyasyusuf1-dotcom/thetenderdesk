import { useEffect, useRef, useState } from 'react'
import { services, homeFaqs, wa, MAIL, B } from './content'
import type { Service } from './content'

// Plain, calm site for small trades: no smooth scroll, no text effects, no scroll animation.

const HELLO = "Hi, I'd like more calls for my business."

const WaIcon = () => (
  <svg className="waicon" viewBox="0 0 24 24" aria-hidden="true" width="20" height="20"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" /></svg>
)

// pages linked from matched cold emails contact by email only
const EMAIL_ONLY = typeof location !== 'undefined' && /\/(enquiry-forms|booking|quote-desk)\//.test(location.pathname)
const mailTo = (msg: string) => `${MAIL}?body=${encodeURIComponent(msg)}`

const WaBtn = ({ msg = HELLO, label = 'Message us on WhatsApp', big = false }: { msg?: string; label?: string; big?: boolean }) => EMAIL_ONLY ? (
  <a className={'btn wa' + (big ? ' big' : '')} href={mailTo(msg)}>Email us</a>
) : (
  <a className={'btn wa' + (big ? ' big' : '')} href={wa(msg)} target="_blank" rel="noopener"><WaIcon />{label}</a>
)

function Faq({ items }: { items: [string, string][] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="faq">
      {items.map(([q, a], i) => (
        <div className={'qa' + (open === i ? ' on' : '')} key={q}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            <span>{q}</span><i aria-hidden="true" />
          </button>
          {open === i && <p className="ans">{a}</p>}
        </div>
      ))}
    </div>
  )
}

function Contact({ title, text, msg }: { title: string; text: string; msg: string }) {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <div className="contactbox">
          <h2 id="contact-h">{title}</h2>
          <p>{text}</p>
          <div className="ctas">
            <WaBtn msg={msg} big />
            {!EMAIL_ONLY && <a className="btn plain" href={MAIL}>Or email hello@thetenderdesk.co.uk</a>}
          </div>
        </div>
      </div>
    </section>
  )
}

const Founder = () => (
  <section className="wrap sec" aria-labelledby="who-h">
    <div className="founder">
      <h2 id="who-h">Who you deal with</h2>
      <p>Founded and run by Yusuf Imthiyas. You talk to the person doing the work, on WhatsApp, in plain words. No call centre and no account managers.</p>
      <a className="textlink" href={`${B}about/`}><u>About us</u> <span aria-hidden="true" className="ar">→</span></a>
    </div>
  </section>
)

// ---------- home ----------

const three: { slug: string; title: string; text: string; price: string; sub: string }[] = [
  { slug: 'customers', title: 'Get more calls', text: 'We run Google ads for your business, so people nearby searching for what you do ring your phone. The calls come straight to you and are never shared.', price: '', sub: '' },
  { slug: 'google-business', title: 'Get found on Google', text: 'We sort your Google listing so you show up on Maps with your reviews, and set your website up to climb the search results.', price: '', sub: '' },
  { slug: 'websites', title: 'A proper website', text: 'A clean site that works on a phone, shows off your work and makes it easy to ring you.', price: '', sub: '' },
]

const steps: [string, string][] = [
  ['Message us', 'Send a WhatsApp. Tell us about your business and what you need.'],
  ['Agree the job', 'We agree what you need and a clear price, so there are no surprises later.'],
  ['We set it up', 'We do all of it. You see everything before it goes live.'],
  ['Your phone rings', 'Customers call you direct. You get on with the work.'],
]


const alsoDo: [string, string, string][] = [
  ['design', 'Logos, cards and brand design', 'Logo redraws, business cards with QR contact codes, team photos and brand files.'],
  ['seo', 'Google SEO', 'Your website set up to climb Google and be recommended by AI apps.'],
  ['motion', 'Reels and video ads', 'Short videos for Instagram and TikTok.'],
  ['tenders', 'Tender writing', 'Bids for council and public contracts.'],
  ['ai', 'AI receptionist', 'Answers customers and books jobs when you cannot.'],
  ['google-ads', 'Google Ads only', 'Already have a website? We just run the ads.'],
  ['enquiry-forms', 'Enquiry and quote forms', 'Let people ask for a price from your website.'],
  ['booking', 'Online booking', 'Customers pick a time on your website.'],
  ['quote-desk', 'Quoting from drawings', 'New pilot for engineering firms.'],
  ['care', 'Website care', 'Hosting, updates and small changes looked after.'],
]

function Home() {
  return (
    <>
      <section className="hero homehero wrap" id="top">
        <p className="eyebrow">Google ads, websites and design for local businesses</p>
        <h1>More calls from local customers.</h1>
        <p className="lede">Google ads, a website that works on a phone, and a Google listing that shows up. Agreed price up front, no contract.</p>
        <WaBtn big />
        <a className="herolink" href="#services">See what we do</a>
        <div className="chat" aria-hidden="true">
          <p className="chatk">WhatsApp</p>
          <p className="bub me">Hi, I'd like more calls for my business.</p>
          <p className="bub them">Hi, Yusuf here. What do you do, and which area do you cover?</p>
          <p className="chatt">Replies the same working day</p>
        </div>
      </section>

      <section className="wrap sec" id="services" aria-labelledby="svc-h">
        <h2 id="svc-h">What we do</h2>
        <p className="secsub">Pick what you need.</p>
        <ul className="boxes">
          {three.map(x => (
            <li key={x.slug} className="box">
              <h3>{x.title}</h3>
              <p>{x.text}</p>
              <p className="boxlinks">
                <a className="textlink" href={`${B}${x.slug}/`} aria-label={`Find out more: ${x.title}`}><u>Find out more</u> <span aria-hidden="true" className="ar">→</span></a>
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec" id="also" aria-labelledby="also-h">
        <h2 id="also-h">Everything else we do</h2>
        <p className="secsub">One person for the lot, so it all looks and works together.</p>
        <ul className="also">
          {alsoDo.map(([slug, n, d]) => <li key={slug}><a href={`${B}${slug}/`}><span className="an">{n}</span><span className="ad">{d}</span><span aria-hidden="true" className="arrow">→</span></a></li>)}
        </ul>
      </section>

      <section className="wrap sec" id="how" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <ol className="steps">
          {steps.map(([t, d], i) => <li key={t}><span className="stepn">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}
        </ol>
      </section>

      <Guarantee />

      <section className="wrap sec" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        <Faq items={homeFaqs} />
      </section>

      <Founder />

      <Contact title="Want more calls?" text="Send us a WhatsApp about your business. We reply the same working day." msg={HELLO} />
    </>
  )
}

function Guarantee() {
  return (
    <section className="wrap sec" aria-labelledby="bpg-h">
      <div className="pricebox">
        <h2 id="bpg-h">Best price guaranteed</h2>
        <p>Show us a like-for-like quote that is cheaper and we will beat it.</p>
        <p>Like-for-like means the same work, with the same things included.</p>
      </div>
    </section>
  )
}

// ---------- reels and example sites (own pages only) ----------

// muted looping clip that only loads and plays while on screen
function ReelClip({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause() }, { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  const base = B + 'img/reels/' + name
  return <video ref={ref} className="reelvid" src={base + '.mp4'} poster={base + '.webp'} muted loop playsInline preload="none" width={540} height={960} aria-hidden="true" />
}

const reels: [string, string][] = [
  ['r-nevercloses', 'It is 2am. You are asleep.'],
  ['r-roof', 'Storm last night'],
  ['r-tender', '£184,000 from one tender'],
  ['r-plumberweek', 'AI ran a plumber for a week'],
  ['r-services', 'Built for small businesses'],
  ['r-receptionist', 'You are under a sink'],
  ['r-onedesk', 'Fourteen tabs. One desk.'],
  ['r-premium', 'Finally feels premium'],
]

function ReelPlayer({ name, label, onClose }: { name: string; label: string; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    document.documentElement.classList.add('lock')
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.documentElement.classList.remove('lock'); prev?.focus() }
  }, [onClose])
  const base = B + 'img/reels/' + name
  return (
    <div className="reelbox" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <video className="reelbig" src={base + '.mp4'} poster={base + '.webp'} autoPlay muted loop playsInline onClick={e => e.stopPropagation()} width={720} height={1280} />
      <button ref={closeRef} className="reelx" aria-label="Close reel" onClick={onClose}><i /><i /></button>
      <p className="reelcap">{label}</p>
    </div>
  )
}

function Reels() {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <section className="wrap sec" id="reels" aria-labelledby="reels-h">
      <h2 id="reels-h">Reels we have made</h2>
      <p className="secsub">Short videos we have made. Tap one to watch it.</p>
      <ul className="reelrow">
        {reels.map(([name, t], i) => (
          <li key={name}>
            <button className="reeltap" onClick={() => setOpen(i)} aria-label={`Play reel: ${t}`}>
              <div className="reelphone"><ReelClip name={name} /><span className="reelplay" aria-hidden="true" /></div>
            </button>
            <p>{t}</p>
          </li>
        ))}
      </ul>
      {open !== null && <ReelPlayer name={reels[open][0]} label={reels[open][1]} onClose={() => setOpen(null)} />}
    </section>
  )
}

// ---------- service pages ----------


function ServicePage({ s }: { s: Service }) {
  const others = services.filter(o => o.slug !== s.slug)
  return (
    <>
      <section className="hero wrap" id="top">
        <p className="eyebrow">{s.eyebrow}</p>
        <h1>{s.title}</h1>
        <p className="lede">{s.lede}</p>
        <WaBtn msg={s.cta.msg} big />
      </section>

      <section className="wrap sec" aria-labelledby="what-h">
        <h2 id="what-h">What you get</h2>
        <ul className="checks">{s.list.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
      </section>

      <section className="wrap sec" aria-labelledby="how-h">
        <h2 id="how-h">How it works</h2>
        <ol className="steps">{s.steps.map(([t, d], i) => <li key={t}><span className="stepn">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
      </section>

      {(s.extra || s.extraIntro) && (
        <section className="wrap sec" aria-labelledby="extra-h">
          {s.extraTitle && <h2 id="extra-h">{s.extraTitle}</h2>}
          {s.extraIntro && <p className="secsub wide">{s.extraIntro}</p>}
          {s.extra && <ul className="chips">{s.extra.map(x => <li key={x}>{x}</li>)}</ul>}
        </section>
      )}

      {s.slug === 'motion' && <Reels />}

      <Guarantee />

      <section className="wrap sec" aria-labelledby="faq-h">
        <h2 id="faq-h">Questions</h2>
        <Faq items={s.faqs} />
      </section>

      <section className="wrap sec" aria-labelledby="more-h">
        <h2 id="more-h">Other things we do</h2>
        <ul className="morelist">{others.map(o => <li key={o.slug}><a href={`${B}${o.slug}/`}><span>{o.name}</span><span aria-hidden="true" className="ar">→</span></a></li>)}</ul>
      </section>

      <Contact title={s.cta.title} text={s.cta.text} msg={s.cta.msg} />
    </>
  )
}

function About() {
  return (
    <>
      <section className="hero wrap" id="top">
        <p className="eyebrow">About</p>
        <h1>Founded and run by Yusuf Imthiyas.</h1>
        <p className="lede">The Tender Desk helps businesses get more customers: more calls from Google, a proper website and a Google listing that shows up. One person, plain words, real prices.</p>
        <WaBtn msg="Hi, I'd like to talk about my business." big />
      </section>
      <section className="wrap sec" aria-labelledby="story-h">
        <h2 id="story-h">Why it exists</h2>
        <div className="prose">
          <p>Plenty of good businesses lose work they should win. Great reviews, a phone that should be ringing, and a website or Google listing that lets them down. That is the bit we fix.</p>
          <p>Yusuf is a final year Chemical Engineering student who worked in a testing lab, where a missed detail means a wrong result. The same care goes into every site and every ad. You deal with him from the first message to the day it goes live.</p>
        </div>
      </section>
      <section className="wrap sec" aria-labelledby="count-h">
        <h2 id="count-h">What you can count on</h2>
        <ul className="checks">
          {([['Straight answers', 'If something will not bring you work, we say so before you spend a penny on it.'], ['Yours to own', 'Your website, your domain, your Google listing.'], ['No contract', 'No long tie in. If it is not working for you, you stop.'], ['Real reviews only', 'We never write fake reviews or claim clients we do not have.']] as [string, string][]).map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
        </ul>
      </section>
      <Contact title="Let's talk about your business." text="Send a WhatsApp. We reply the same working day." msg="Hi, I'd like to talk about my business." />
    </>
  )
}

function Partners() {
  const steps: [string, string][] = [['Introduce', 'Send us their name and number, or copy us into an email. Ask them first, of course.'], ['We take it from there', 'A straight conversation about what would actually help. No hard sell, and we keep you posted.'], ['You get thanked', 'If they become a client, you get 10% of what they pay in their first year, once they have paid.']]
  return (
    <>
      <section className="hero wrap" id="top">
        <p className="eyebrow">Referral partners</p>
        <h1>Know a business that needs more customers?</h1>
        <p className="lede">Introduce them to us. If they become a client, you get a thank you of 10% of what they pay in their first year. Nothing to sign up to, no targets.</p>
        <WaBtn msg="Hi, I'd like to become a referral partner." big />
      </section>
      <section className="wrap sec" aria-labelledby="h-h">
        <h2 id="h-h">How it works</h2>
        <ol className="steps">{steps.map(([t, d], i) => <li key={t}><span className="stepn">0{i + 1}</span><div><h3>{t}</h3><p>{d}</p></div></li>)}</ol>
      </section>
      <Contact title="Let's work together." text="Tell us a little about you. We reply the same working day." msg="Hi, I'd like to become a referral partner." />
    </>
  )
}

function Secret({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    document.documentElement.classList.add('lock')
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => { document.documentElement.classList.remove('lock'); window.removeEventListener('keydown', onKey) }
  }, [onClose])
  return (
    <div className="secret" role="dialog" aria-modal="true" aria-label="Secret">
      <video className="secretv" src={`${B}assets/egg/brew.mp4`} poster={`${B}assets/egg/brew.jpg`} autoPlay muted loop playsInline preload="none" />
      <div className="secretshade" />
      <button ref={closeRef} className="secretx" aria-label="Close" onClick={onClose}><i /><i /></button>
      <div className="secretbody">
        <p className="secretk">You found the secret</p>
        <p className="secrett">Fancy a brew and a chat?</p>
        <WaBtn big msg="Hi, I found the secret on your site. Fancy a brew and a chat?" label="Say hello on WhatsApp" />
      </div>
    </div>
  )
}

function useEgg() {
  const [on, setOn] = useState(false)
  const taps = useRef<number[]>([])
  const typed = useRef('')
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return
      typed.current = (typed.current + e.key.toLowerCase()).slice(-4)
      if (typed.current === 'brew') setOn(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  const tap = (e: React.MouseEvent) => {
    const now = Date.now()
    taps.current = [...taps.current.filter(t => now - t < 2500), now]
    if (window.location.pathname === B) e.preventDefault()
    if (taps.current.length >= 5) { e.preventDefault(); taps.current = []; setOn(true) }
  }
  return { on, close: () => setOn(false), tap }
}

// ---------- shell ----------

const navItems: [string, string, string][] = [['customers', 'More calls', `${B}customers/`], ['google-business', 'Google listing', `${B}google-business/`], ['websites', 'Websites', `${B}websites/`], ['about', 'About', `${B}about/`]]
const menuItems: [string, string, string][] = [
  ['customers', 'Get more calls', `${B}customers/`], ['google-business', 'Google listing fix', `${B}google-business/`], ['seo', 'Google SEO', `${B}seo/`], ['websites', 'Websites', `${B}websites/`],
  ['design', 'Logos, cards and brand design', `${B}design/`], ['motion', 'Reels and video ads', `${B}motion/`], ['tenders', 'Tender writing', `${B}tenders/`], ['ai', 'AI receptionist', `${B}ai/`], ['about', 'About', `${B}about/`], ['partners', 'Referral partners', `${B}partners/`],
]

const route = () => window.location.pathname.slice(B.length).split('/')[0]

export default function App() {
  const r = route()
  const s = services.find(x => x.slug === r)
  const [menu, setMenu] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)
  const egg = useEgg()

  useEffect(() => {
    document.documentElement.classList.toggle('lock', menu)
    if (!menu) return
    document.querySelector<HTMLButtonElement>('.menu .burger')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); burgerRef.current?.focus() } }
    const onResize = () => { if (window.innerWidth > 900) setMenu(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize) }
  }, [menu])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav wrap">
        <a href={B} className="brand" aria-label="The Tender Desk, home" onClick={egg.tap}>The Tender Desk</a>
        <nav aria-label="Main" className="dnav">
          {navItems.map(([slug, label, href]) => <a key={slug} href={href} aria-current={r === slug ? 'page' : undefined}>{label}</a>)}
        </nav>
        <div className="navr">
          {EMAIL_ONLY ? <a className="navcta" href={mailTo(HELLO)}>Email us</a> : <a className="navcta" href={wa(HELLO)} target="_blank" rel="noopener"><WaIcon />WhatsApp us</a>}
          <button ref={burgerRef} className="burger" aria-expanded={menu} aria-controls="menu" aria-label={menu ? 'Close menu' : 'Open menu'} onClick={() => setMenu(!menu)}><i /><i /><i /></button>
        </div>
      </header>
      <div id="menu" className={'menu' + (menu ? ' on' : '')} aria-hidden={!menu} inert={!menu}>
        <div className="menubar wrap">
          <a href={B} className="brand" aria-label="The Tender Desk, home" onClick={() => setMenu(false)}>The Tender Desk</a>
          <button className="burger x" aria-label="Close menu" onClick={() => { setMenu(false); burgerRef.current?.focus() }}><i /><i /></button>
        </div>
        <nav aria-label="Menu" className="menulinks wrap">
          {menuItems.map(([slug, label, href]) => (
            <a key={slug} href={href} aria-current={r === slug ? 'page' : undefined} onClick={() => setMenu(false)}>{label}</a>
          ))}
        </nav>
        <div className="menufoot wrap">
          <WaBtn big />
          <a className="menumail" href={MAIL}>hello@thetenderdesk.co.uk</a>
        </div>
      </div>

      {Date.now() < Date.UTC(2027, 1, 1) && (
        <a className="offer" href={`mailto:hello@thetenderdesk.co.uk?subject=${encodeURIComponent('New Year offer')}`}>
          <span className="offerwrap wrap"><b>New Year offer</b> Free Google listing fix (worth £49) with any £25 website. Ends 31 Jan. <u>Claim it</u></span>
        </a>
      )}

      <main id="main" tabIndex={-1} inert={menu}>
        {s ? <ServicePage s={s} /> : r === 'about' ? <About /> : r === 'partners' ? <Partners /> : <Home />}
      </main>

      {egg.on && <Secret onClose={egg.close} />}
      <footer className="foot wrap" inert={menu}>
        <div className="fcols">
          <div><p className="brand">The Tender Desk</p><p>More calls, a proper website and a Google listing that works, for businesses that want more customers.</p><p>Founded and run by Yusuf Imthiyas.</p></div>
          <div><p className="fh">Services</p>{services.slice(0, 4).map(x => <a key={x.slug} href={`${B}${x.slug}/`}>{x.name}</a>)}<a href={`${B}design/`}>Logos and brand design</a><a href={`${B}#also`}>Everything else</a></div>
          <div><p className="fh">Company</p><a href={`${B}about/`}>About</a><a href={`${B}partners/`}>Referral partners</a><a href={MAIL}>hello@thetenderdesk.co.uk</a></div>
        </div>
        <p className="fbase">© {new Date().getFullYear()} The Tender Desk</p>
      </footer>
    </>
  )
}
