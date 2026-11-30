interface Props { items: string[]; reverse?: boolean; tone?: "dark" | "light" }

// Adapted from the uploaded Marquee: a seamless looping text band, CSS-driven.
export function Marquee({ items, reverse = false, tone = "dark" }: Props) {
  return (
    <div className={`marquee ${tone}`} aria-hidden="true">
      <div className={`marquee-track${reverse ? " rev" : ""}`}>
        {[0, 1].map((k) => (
          <ul key={k}>
            {items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}
