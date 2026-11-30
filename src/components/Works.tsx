import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Icon } from "../Icon";
import { projects } from "../data";

// Project cards that tilt up into place as you scroll (from your Works design).
export function Works() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 120, opacity: 0, rotation: i % 2 ? 6 : -6, transformOrigin: "center bottom" },
          { y: 0, opacity: 1, rotation: 0, ease: "power2.out",
            scrollTrigger: { trigger: card, start: "top 105%", end: "top 65%", scrub: 1 } }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="work" ref={root}>
      <div className="wrap">
        <h2>Projects</h2>
        <div className="cards">
          {projects.map((p, i) => (
            <a className="work-card" key={p.title} href={p.href} target="_blank" rel="noopener">
              <div className="card-top"><span>0{i + 1}</span><em>{p.tag}</em></div>
              <h3>{p.title}</h3>
              <p>{p.blurb}</p>
              <div className="chips">{p.stack.map((s) => <span key={s}>{s}</span>)}</div>
              <span className="go"><Icon name="ur" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
