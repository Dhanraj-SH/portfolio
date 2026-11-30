import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Icon } from "./Icon";
import { Sprite } from "./Sprite";
import { Marquee } from "./components/Marquee";
import { AnimatedLines } from "./components/AnimatedLines";
import { Services } from "./components/Services";
import { Works } from "./components/Works";
import { keywords, links, profile, roles, skills } from "./data";

const PlanetScene = lazy(() => import("./components/PlanetScene"));

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

const ext = { target: "_blank", rel: "noopener" } as const;
const WORDS = ["Dhanraj", "S\u00A0H"];
const TOTAL = WORDS.join("").length;

// each letter steps from black toward mid grey across the name
let n = 0;
const ROWS = WORDS.map((w) =>
  Array.from(w).map((ch) => ({ ch, shade: Math.round((n++ / (TOTAL - 1)) * 140) }))
);

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onResize = () => { if (window.innerWidth > 760) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, []);

  // smooth scrolling (touch devices keep native scrolling), synced with ScrollTrigger
  useEffect(() => {
    const lenis = new Lenis({ anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  const scramble = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    if (gsap.isTweening(el)) return;
    gsap.to(el, { duration: 0.8, scrambleText: { text: profile.email, chars: "*", speed: 0.4 } });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power4.out" } })
        .from(".portrait", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut" }, 0)
        .from(".name .row span", { yPercent: 115, duration: 1.2, stagger: 0.06 }, 0.2)
        .from(".hero-copy > *", { opacity: 0, y: 18, duration: 0.8, stagger: 0.12 }, 0.6);

      gsap
        .timeline({ scrollTrigger: { trigger: "#about", start: "top 80%", end: "bottom 20%", scrub: true } })
        .to("body", { backgroundColor: "#ebebeb", ease: "none" })
        .to("body", { backgroundColor: "#ffffff", ease: "none" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <Sprite />
      <nav className={open ? "open" : ""}>
        <div className="wrap">
          <a href="#top" onClick={close}>Dhanraj S H</a>
          <button
            className="menu-btn"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
              {open ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
          <div className="menu" id="menu">
            <a href="#services" onClick={close}>Services</a>
            <a href="#work" onClick={close}>Projects</a>
            <a href="#experience" onClick={close}>Experience</a>
            <a href="#about" onClick={close}>About</a>
            <a className="nav-cta" href="#contact" onClick={close}>Contact</a>
          </div>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="wrap">
          <div className="hero-grid">
            <div className="hero-left">
              <h1 className="name" aria-label="Dhanraj S H">
                {ROWS.map((row, i) => (
                  <span className="row" key={i} aria-hidden="true">
                    {row.map((l, j) => (
                      <span key={j} style={{ color: `rgb(${l.shade},${l.shade},${l.shade})` }}>{l.ch}</span>
                    ))}
                  </span>
                ))}
              </h1>
              <div className="hero-copy">
                <p>{profile.intro}</p>
                <div className="actions">
                  <a className="btn fill" href="#work">View projects <Icon name="down" /></a>
                  <a className="btn round" href={links[0].href} {...ext} aria-label="GitHub"><Icon name="gh" /></a>
                  <a className="btn round" href={links[1].href} {...ext} aria-label="LinkedIn"><Icon name="in" /></a>
                  <a className="btn round" href={`mailto:${profile.email}`} aria-label="Email"><Icon name="mail" /></a>
                </div>
              </div>
            </div>
            <img className="portrait" src="/portrait.jpg" alt="Portrait of Dhanraj S H" width={720} height={900} />
          </div>
        </div>
      </header>

      <Marquee items={keywords} />
      <Services />
      <Works />

      <section id="experience">
        <div className="wrap">
          <h2>Experience</h2>
          <div className="work">
            {roles.map((r) => (
              <div className="role" key={r.company}>
                <span className="yr">{r.year}</span>
                <div>
                  <h3>{r.company}</h3>
                  <p>
                    {r.summary}
                    {r.siteHref && <> <a href={r.siteHref} {...ext}>Visit website</a>.</>}
                  </p>
                </div>
                <span className="yr">{r.period}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about">
        <div className="wrap about">
          <div>
            <h2>About</h2>
            <AnimatedLines className="lead" lines={[...profile.lead]} />
            {profile.about.map((t) => <p key={t}>{t}</p>)}
          </div>
          <div>
            <h2>Skills</h2>
            {skills.map((s) => (
              <div className="skill" key={s.label}>{s.label}<span>{s.items}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap contact-grid">
          <div>
            <h2>Let’s work together.</h2>
            <a className="mail" href={`mailto:${profile.email}`} onMouseEnter={scramble}>{profile.email}</a>
            <div className="actions">
              <a className="btn" href={`tel:${profile.phone}`}><Icon name="phone" />Call</a>
              {links.map((l) => (
                <a className="btn" key={l.label} href={l.href} {...ext}><Icon name={l.icon} />{l.label}</a>
              ))}
            </div>
          </div>
          <div className="planet" aria-hidden="true">
            <Suspense fallback={null}><PlanetScene /></Suspense>
          </div>
        </div>
        <Marquee items={["Open to internships", "Open to collaboration", "Let’s talk"]} reverse tone="light" />
      </section>
      <footer>
        <div className="wrap foot">
          <span>© 2026 Dhanraj S H</span>
          <div className="foot-links">
            {links.map((l) => <a key={l.label} href={l.href} {...ext}>{l.label}</a>)}
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
