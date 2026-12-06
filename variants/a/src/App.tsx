import React, { useEffect, useRef, useState } from 'react';
import { Closing, FileCard } from './instinct-files';
import portraitUrl from './assets/portrait.webp';
import shotTisethor from './assets/cover-tisethor.png';
import shotTsuki from './assets/cover-tsuki.png';
import shotRuwaid from './assets/cover-ruwaid.png';
import shotAtrak from './assets/cover-atrak.png';

type Project = { id: string; name: string; line: string; href: string; img: string };

const PROJECTS: Project[] = [
    {
        id: 'tisethor',
        name: 'TISETHOR',
        line: 'Fictional beauty brand, built as a front-end storefront: home, shop, brand story and a demo bag.',
        href: 'https://zaidfayek9.github.io/tisethor-demo/',
        img: shotTisethor,
    },
    {
        id: 'tsuki',
        name: 'Tsuki Mansoura',
        line: 'Arabic sushi restaurant site: a scroll-told origin story, then the menu, offers, chef, hours and booking.',
        href: 'https://zaidfayek9.github.io/tsuki-mansoura/',
        img: shotTsuki,
    },
    {
        id: 'ruwaid',
        name: 'Ruwaid',
        line: 'Arabic winter-clothing store: a colour-picking hero, a product grid with prices and offers, and add-to-cart.',
        href: 'https://zaidfayek9.github.io/ruwaid-store-demo/',
        img: shotRuwaid,
    },
    {
        id: 'atrak',
        name: 'Atrak Yafooh',
        line: 'Arabic perfume house: eight fragrances filtered by family, each with its notes and price, plus a quote request.',
        href: 'https://zaidfayek9.github.io/atrak-yafooh/',
        img: shotAtrak,
    },
];

const PACKAGES = [
    { name: 'Starter', points: ['Landing page or a simple site', 'The sections the goal needs', 'Responsive on every screen'] },
    { name: 'Business', points: ['Multi-page site', 'Custom design, clear content', 'Responsive on every screen'] },
    { name: 'Complete', points: ['Deeper planning of the need', 'More pages and interactions', 'Responsive on every screen'] },
];


const CORE = ['HTML', 'CSS', 'JavaScript', 'Front-end development'];
const EVIDENCED = ['React 19', 'TypeScript', 'Vite', 'React Router 7'];

const PROJECT_TYPES = ['Business Website', 'E-commerce', 'Portfolio', 'Restaurant Website', 'Landing Page', 'Blog / Content Website', 'Other'];

function Strap() {
    return (
        <span className="zaid-strap" aria-hidden="true">
            <svg className="zaid-clip" viewBox="0 0 28 22" aria-hidden="true">
                <rect x="9" y="0" width="10" height="4" fill="#F5F5F5" />
                <rect x="6" y="4" width="16" height="3" fill="#F5F5F5" />
                <rect x="8" y="7" width="12" height="9" fill="#F5F5F5" />
                <rect x="11" y="9" width="6" height="5" fill="#0B0B0B" />
                <rect x="10" y="16" width="8" height="2" fill="#F5F5F5" />
            </svg>
        </span>
    );
}

function IdCard({ launchHover }: { launchHover: boolean }) {
    // the strap and the card hang from one fixed point: the clip. The whole
    // assembly swings around that point, so the strap never leaves the band.
    // the card drops in blank; the portrait arrives when the swing lands, and
    // hovering the word "launch." (or the card) shows it again
    const [settled, setSettled] = useState(false);
    const [cardHover, setCardHover] = useState(false);
    const [left, setLeft] = useState(false);
    const was = useRef(false);
    useEffect(() => {
        if (was.current && !launchHover) setLeft(true);
        was.current = launchHover;
    }, [launchHover]);
    const on = launchHover || cardHover || (settled && !left);
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setSettled(true);
            return;
        }
        // measured from the reference: drop in on the strap, then a damped
        // pendulum about the clip, ~1.1s period, amplitude x0.6 every half
        // cycle, portrait at 1.2s after it lands, still swinging
        const DROP = 900;      // ms falling in
        const FALL = 520;      // px it falls from, above the top edge
        const A = 20;          // degrees
        const T = 1.1;         // seconds per full oscillation
        const LAM = 0.928;     // exp decay, 0.6 per half cycle
        const PORTRAIT = 1200; // ms after landing
        const END = 5200;      // ms of swinging
        let raf = 0;
        let t0 = 0;
        let started = false;
        let shown = false;
        const frame = (now: number) => {
            if (!started) {
                // nothing plays behind the opening overlay
                if (document.querySelector('.zaid-intro:not(.is-out)')) {
                    raf = requestAnimationFrame(frame);
                    return;
                }
                started = true;
                t0 = now;
            }
            const t = now - t0;
            if (t < DROP) {
                const p = t / DROP;
                const y = -FALL * (1 - p) * (1 - p);
                el.style.opacity = p < 0.15 ? String(p / 0.15) : '1';
                el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
            } else {
                const s = (t - DROP) / 1000;
                const deg = A * Math.exp(-LAM * s) * Math.cos((2 * Math.PI * s) / T);
                el.style.transform = 'rotate(' + deg.toFixed(2) + 'deg)';
                if (!shown && t - DROP >= PORTRAIT) {
                    shown = true;
                    setSettled(true);
                }
                if (s * 1000 > END) {
                    el.style.transform = '';
                    el.style.opacity = '';
                    return;
                }
            }
            raf = requestAnimationFrame(frame);
        };
        raf = requestAnimationFrame(frame);
        return () => cancelAnimationFrame(raf);
    }, []);
    return (
        <div className="zaid-hero-card" ref={ref}>
            <Strap />
            <div
                className={on ? 'zaid-card is-on' : 'zaid-card'}
                onPointerEnter={(e) => { if (e.pointerType === 'mouse') setCardHover(true); }}
                onPointerLeave={(e) => { if (e.pointerType === 'mouse') setCardHover(false); }}
                onPointerDown={(e) => { if (e.pointerType !== 'mouse') setCardHover((v) => !v); }}
            >
                <div className="zaid-card-body">
                    <div className="zaid-portrait">
                        <span className="zaid-card-back" aria-hidden="true">
                            <b>ZF</b>
                            <i />
                        </span>
                        <img src={portraitUrl} alt="Zaid Fayek" width={600} height={800} fetchPriority="high" />
                        <span className="zaid-slot" aria-hidden="true" />
                        <span className="zaid-zf" aria-hidden="true">ZF</span>
                    </div>
                    <div className="zaid-card-foot">
                        <span className="zaid-card-name">Zaid Fayek</span>
                        <span className="zaid-card-role">Web Developer</span>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Cup() {
    return (
        <svg className="zaid-cup" viewBox="0 0 96 96" role="img" aria-label="A cup of tea">
            <g shapeRendering="crispEdges">
                {/* steam */}
                <rect className="zaid-st st1" x="30" y="8" width="3" height="12" fill="#0B0B0B" opacity="0.32" />
                <rect className="zaid-st st2" x="42" y="4" width="3" height="16" fill="#0B0B0B" opacity="0.32" />
                <rect className="zaid-st st3" x="54" y="8" width="3" height="12" fill="#0B0B0B" opacity="0.32" />
                {/* handle */}
                <rect x="66" y="38" width="5" height="4" fill="#0B0B0B" />
                <rect x="71" y="42" width="5" height="10" fill="#0B0B0B" />
                <rect x="66" y="52" width="5" height="4" fill="#0B0B0B" />
                {/* cup body */}
                <rect x="18" y="30" width="48" height="34" fill="#0B0B0B" />
                <rect x="22" y="34" width="40" height="26" fill="#F5F5F5" />
                {/* tea */}
                <rect x="22" y="40" width="40" height="7" fill="#DF2029" />
                {/* saucer */}
                <rect x="10" y="64" width="64" height="4" fill="#0B0B0B" />
                <rect x="18" y="68" width="48" height="4" fill="#0B0B0B" />
            </g>
        </svg>
    );
}

function Intro({ onFinish }: { onFinish: () => void }) {
    const [out, setOut] = useState(false);
    const [still, setStill] = useState(false);
    const skipRef = useRef<HTMLButtonElement | null>(null);

    useEffect(() => {
        setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        skipRef.current?.focus({ preventScroll: true });
    }, []);

    // the scene runs for about 3.4s, then the panel lifts away: 3.9s in total
    useEffect(() => {
        if (still || out) return;
        const t = window.setTimeout(() => setOut(true), 3400);
        return () => window.clearTimeout(t);
    }, [still, out]);

    useEffect(() => {
        if (!out) return;
        const t = window.setTimeout(onFinish, 540);
        return () => window.clearTimeout(t);
    }, [out, onFinish]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOut(true); };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    return (
        <div className={out ? 'zaid-intro is-out' : 'zaid-intro'} role="region" aria-label="Intro">
            <button ref={skipRef} type="button" className="zaid-skip" onClick={() => setOut(true)}>
                {still ? 'Continue' : 'Skip intro'}
            </button>
            <svg className="zaid-intro-mark" viewBox="0 0 64 64" role="img" aria-label="Headset">
                <g shapeRendering="crispEdges">
                    <rect x="24" y="8" width="16" height="4" fill="#F5F5F5" />
                    <rect x="16" y="12" width="32" height="4" fill="#F5F5F5" />
                    <rect x="10" y="16" width="10" height="4" fill="#F5F5F5" />
                    <rect x="44" y="16" width="10" height="4" fill="#F5F5F5" />
                    <rect x="6" y="20" width="8" height="18" fill="#F5F5F5" />
                    <rect x="50" y="20" width="8" height="18" fill="#F5F5F5" />
                    <rect x="8" y="24" width="3" height="10" fill="#0B0B0B" opacity="0.55" />
                    <rect x="52" y="24" width="3" height="10" fill="#0B0B0B" opacity="0.55" />
                    <rect x="10" y="38" width="4" height="4" fill="#F5F5F5" />
                    <rect x="14" y="42" width="10" height="4" fill="#F5F5F5" />
                    <rect x="24" y="42" width="5" height="5" fill="#DF2029" />
                </g>
            </svg>
            <p className="zaid-intro-word">Zaid Fayek</p>
            <span className="zaid-intro-tick" aria-hidden="true" />
            <p className="zaid-intro-role">Web Developer</p>
        </div>
    );
}

export function App() {
    const [launchHover, setLaunchHover] = useState(false);
    // the band runs to the edges of the host page card: measure the page inset
    useEffect(() => {
        const page = document.querySelector<HTMLElement>('.zaid-page');
        if (!page) return;
        const set = () => {
            const b = page.getBoundingClientRect();
            page.style.setProperty('--bleed-t', Math.max(0, b.top) + 'px');
            page.style.setProperty('--bleed-l', Math.max(0, b.left) + 'px');
            page.style.setProperty('--bleed-r', Math.max(0, document.documentElement.clientWidth - b.right) + 'px');
        };
        set();
        window.addEventListener('resize', set);
        return () => window.removeEventListener('resize', set);
    }, []);

    const [cupOn, setCupOn] = useState(false);
    const [introOn, setIntroOn] = useState(true);
    const [introKey, setIntroKey] = useState(0);
    const [ptype, setPtype] = useState(PROJECT_TYPES[0]);

    // scroll reveal: elements fade and rise once, transform/opacity only
    useEffect(() => {
        const root = document.documentElement;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            root.classList.remove('zaid-motion');
            return;
        }
        root.classList.add('zaid-motion');
        const want = new URLSearchParams(window.location.search).get('motion');
        if (want === 'full') root.classList.add('zaid-force-motion');
        if (want === 'off') root.classList.add('zaid-force-still');
        const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)'));
        if (!('IntersectionObserver' in window)) {
            els.forEach((el) => el.classList.add('is-in'));
            return;
        }
        // the opening sequence starts when the hero is actually on screen,
        // not when the document loads behind the host's loading state
        const hero = document.querySelector('.zaid-hero');
        if (hero) {
            const heroIo = new IntersectionObserver((entries) => {
                entries.forEach((en) => {
                    if (en.isIntersecting) {
                        // the drop must not play behind the opening overlay
                        const introGone = () => {
                            if (!document.querySelector('.zaid-intro:not(.is-out)')) {
                                root.classList.add('zaid-live');
                                heroIo.disconnect();
                            } else {
                                window.setTimeout(introGone, 120);
                            }
                        };
                        introGone();
                    }
                });
            }, { threshold: 0.05 });
            heroIo.observe(hero);
        } else {
            root.classList.add('zaid-live');
        }

        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('is-in');
                    io.unobserve(en.target);
                }
            });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
        els.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <FileCard>
            <div className="zaid-page" id="top">
                {introOn && <Intro key={introKey} onFinish={() => setIntroOn(false)} />}
                
                <main>
                <section className="zaid-hero" id="top">
                    <div className="zaid-band">
                        <div className="zaid-band-field" aria-hidden="true">
                            <svg className="zaid-wave" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
                                <path d="M0,276.7 L30,279.2 L60,281.5 L90,283.4 L120,285.1 L150,286.4 L180,287.3 L210,287.8 L240,288.0 L270,287.8 L300,287.1 L330,286.1 L360,284.8 L390,283.0 L420,281.0 L450,278.7 L480,276.1 L510,273.3 L540,270.4 L570,267.3 L600,264.1 L630,260.9 L660,257.7 L690,254.6 L720,251.6 L750,248.8 L780,246.1 L810,243.7 L840,241.6 L870,239.8 L900,238.3 L930,237.2 L960,236.4 L990,236.0 L1020,236.1 L1050,236.5 L1080,237.3 L1110,238.5 L1140,240.0 L1170,241.9 L1200,244.0 L1230,246.5 L1260,249.1 L1290,252.0 L1320,255.0 L1350,258.2 L1380,261.3 L1410,264.5 L1440,267.7" fill="none" stroke="#DF2029" strokeOpacity="0.75" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
                            </svg>
                            <span className="zaid-wave-dot" style={{ left: '20.83%', top: '71.75%' }} />
                            <span className="zaid-wave-dot" style={{ left: '47.92%', top: '63.65%' }} />
                            <span className="zaid-wave-dot" style={{ left: '70.14%', top: '59.00%' }} />
                        </div>
                        <div className="zaid-band-inner">
                            <header className="zaid-hdr">
                                <p className="zaid-brand">Zaid Fayek<span>Web Developer</span></p>
                                <nav className="zaid-nav" aria-label="Sections">
                                    <a href="#work">Work</a>
                                    <a href="#services">Services</a>
                                    <a href="#contact">Contact</a>
                                </nav>
                            </header>
                        </div>
                    </div>

                    <div className="zaid-hero-body">
                        <div className="zaid-meta">
                            <p className="zaid-eyebrow">Web Developer</p>
                            <p className="zaid-metalabel">Portfolio 2026</p>
                        </div>
                        <h1>I build custom websites,<br />from the first idea to <em
                            className="zaid-launch"
                            tabIndex={0}
                            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setLaunchHover(true); }}
                            onPointerLeave={(e) => { if (e.pointerType === 'mouse') setLaunchHover(false); }}
                            onFocus={() => setLaunchHover(true)}
                            onBlur={() => setLaunchHover(false)}
                            onPointerDown={(e) => { if (e.pointerType !== 'mouse') setLaunchHover((v) => !v); }}
                        >launch.</em></h1>
                        <div className="zaid-acts">
                            <a className="zaid-btn" href="#contact">Start a project</a>
                            <a className="zaid-btn zaid-ghost" href="#work">View work</a>
                        </div>
                    </div>

                    <IdCard launchHover={launchHover} />

                    <nav className="zaid-index" aria-label="Section index">
                        <div className="zaid-index-links">
                            <a href="#work"><b>01</b> Work</a>
                            <a href="#services"><b>02</b> Services</a>
                            <a href="#profile"><b>03</b> Profile</a>
                            <a href="#contact"><b>04</b> Inquiry</a>
                        </div>
                        <span className="zaid-index-scroll" aria-hidden="true">Scroll</span>
                    </nav>
                </section>

                <section className="zaid-sec" id="work">
                    <p className="zaid-eyebrow" data-reveal>01 &mdash; Work</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Selected projects</h2>

                    <div className="zaid-grid-projects">
                        {PROJECTS.map((p, idx) => (
                            <a
                                key={p.id}
                                className="zaid-pcard"
                                data-reveal
                                style={{ '--d': `${idx * 140}ms` } as React.CSSProperties}
                                href={p.href}
                                target="_blank"
                                rel="noopener"
                            >
                                <span className="zaid-shot">
                                    <img src={p.img} alt={`${p.name} cover`} width={1200} height={1500} loading="lazy" />
                                </span>
                                <span className="zaid-pname">{p.name}<span aria-hidden="true">&nbsp;&#8599;</span></span>
                                <span className="zaid-pline">{p.line}</span>
                            </a>
                        ))}
                    </div>
                </section>

                <section className="zaid-sec" id="services">
                    <p className="zaid-eyebrow" data-reveal>02 &mdash; Services</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Packages</h2>
                    <div className="zaid-grid-packs">
                        {PACKAGES.map((k, idx) => (
                            <div className="zaid-pack" key={k.name} data-reveal style={{ '--d': `${idx * 90}ms` } as React.CSSProperties}>
                                <h3>{k.name}</h3>
                                <ul>{k.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
                                <a className="zaid-link" href="#contact">Request a quote</a>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="zaid-sec" id="profile">
                    <p className="zaid-eyebrow" data-reveal>03 &mdash; Profile</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Skills &amp; professional profile</h2>
                    <div className="zaid-skills">
                        <div data-reveal style={{ '--d': '140ms' } as React.CSSProperties}>
                            <table className="zaid-tbl">
                                <thead><tr><th>Stated by Zaid</th></tr></thead>
                                <tbody>{CORE.map((s) => <tr key={s}><td>{s}</td></tr>)}</tbody>
                            </table>
                        </div>
                        <div data-reveal style={{ '--d': '230ms' } as React.CSSProperties}>
                            <table className="zaid-tbl">
                                <thead><tr><th>Evidenced in the projects</th></tr></thead>
                                <tbody>{EVIDENCED.map((s) => <tr key={s}><td>{s}</td></tr>)}</tbody>
                            </table>
                        </div>
                        <div className="zaid-side" data-reveal style={{ '--d': '320ms' } as React.CSSProperties}>
                            <p className="zaid-eyebrow">Links</p>
                            <a className="zaid-side-link" href="https://www.linkedin.com/in/zaid-fayek-646664327/" target="_blank" rel="noopener">LinkedIn &#8599;</a>
                            <a className="zaid-side-link" href="https://github.com/zaidfayek9" target="_blank" rel="noopener">GitHub &#8599;</a>
                        </div>
                    </div>
                </section>

                <section className="zaid-sec" id="contact">
                    <p className="zaid-eyebrow" data-reveal>04 &mdash; Inquiry</p>
                    <h2 data-reveal style={{ '--d': '70ms' } as React.CSSProperties}>Start a project</h2>
                    <div className="zaid-form-wrap">
                        <div className="zaid-form" data-reveal style={{ '--d': '140ms' } as React.CSSProperties}>
                            <div className="zaid-field"><label htmlFor="zaid-name">Name</label><input id="zaid-name" className="zaid-input" disabled placeholder="Your name" /></div>
                            <div className="zaid-field"><label htmlFor="zaid-email">Email</label><input id="zaid-email" className="zaid-input" disabled placeholder="you@example.com" /></div>
                            <div className="zaid-field"><label htmlFor="zaid-type">Project type</label>
                                <select id="zaid-type" className="zaid-input" value={ptype} onChange={(e) => setPtype(e.target.value)}>{PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
                            </div>
                            {ptype === 'Other' && (
                                <div className="zaid-field"><label htmlFor="zaid-type-other">Other project type</label><input id="zaid-type-other" className="zaid-input" disabled placeholder="Say it in your own words" /></div>
                            )}
                            <div className="zaid-field"><label htmlFor="zaid-budget">Expected budget</label><input id="zaid-budget" className="zaid-input" disabled placeholder="Optional, your words" /></div>
                            <div className="zaid-field"><label htmlFor="zaid-brief">Project brief</label><textarea id="zaid-brief" className="zaid-input zaid-ta" disabled placeholder="The idea, or the requirements you already have" /></div>
                            <button type="button" className="zaid-btn" disabled>Send</button>
                            <p className="zaid-note">Nothing is sent from this preview. The form goes live when a provider is chosen; picking Other already shows the extra field.</p>
                        </div>
                        <div className="zaid-form-note" data-reveal style={{ '--d': '230ms' } as React.CSSProperties}>
                            <p>The direct email is the working route: <b><a href="mailto:zaidfayek9@gmail.com">zaidfayek9@gmail.com</a></b>. When the form is live it will sit here, and a failed send will keep what you typed.</p>
                        </div>
                    </div>
                </section>

                <section className={cupOn ? 'zaid-cta is-revealed' : 'zaid-cta'} data-reveal>
                    <Cup />
                    <h2>Let&rsquo;s Start Working</h2>
                    <a
                        className="zaid-mail"
                        href="mailto:zaidfayek9@gmail.com"
                        onClick={() => setCupOn(true)}
                    >zaidfayek9@gmail.com</a>
                </section>

                </main>

                <footer className="zaid-footer">
                    <div className="zaid-fcols" data-reveal>
                        <div><p className="zaid-eyebrow">Zaid Fayek</p><p className="zaid-muted">Web Developer</p></div>
                        <div>
                            <a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a>
                            <button type="button" className="zaid-replay" onClick={() => { setIntroKey((k) => k + 1); setIntroOn(true); }}>Replay intro</button>
                        </div>
                        <div>
                            <a href="https://www.linkedin.com/in/zaid-fayek-646664327/" target="_blank" rel="noopener">LinkedIn</a>
                            <a href="https://github.com/zaidfayek9" target="_blank" rel="noopener">GitHub</a>
                        </div>
                    </div>
                    <p className="zaid-honest" data-reveal style={{ '--d': '90ms' } as React.CSSProperties}>Each card opens the live site in a new tab.</p>
                </footer>
            </div>
            <Closing>Concept builds. The inquiry form is off; the email above is the working route.</Closing>
        </FileCard>
    );
}
