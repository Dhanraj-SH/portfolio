import { useEffect, useRef } from "react";
import gsap from "gsap";

// Adapted from AnimatedTextLines: each line rises into place when scrolled into view.
export function AnimatedLines({ lines, className }: { lines: string[]; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.from(".line > span", {
        yPercent: 110, stagger: 0.15, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: box.current, start: "top 85%" },
      });
    }, box);
    return () => ctx.revert();
  }, []);
  return (
    <div ref={box} className={className}>
      {lines.map((l) => <span className="line" key={l}><span>{l}</span></span>)}
    </div>
  );
}
