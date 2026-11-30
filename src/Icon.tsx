export type IconName = "down" | "ur" | "gh" | "in" | "mail" | "phone" | "code" | "term";

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="ic" aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
