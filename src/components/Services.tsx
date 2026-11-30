import { useEffect, useRef } from "react";
import gsap from "gsap";
import { services } from "../data";

// Plain editorial rows (no cards): number, title and summary beside a ruled list.
export function Services() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".svc").forEach((el) => {
        gsap.from(el, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={root}>
      <div className="wrap">
        <h2>What I do</h2>
        <div className="svc-list">
          {services.map((s, i) => (
            <article className="svc" key={s.title}>
              <span className="svc-no">0{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
              <ul>
                {s.items.map((it) => (
                  <li key={it.title}><strong>{it.title}</strong><span>{it.detail}</span></li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
