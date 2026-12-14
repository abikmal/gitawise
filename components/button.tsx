import Link from "next/link";
import type { Link as LinkData } from "@/lib/content";

export function Button({ button, variant = "btn" }: { button?: LinkData; variant?: "btn" | "link" }) {
  if (!button?.label || !button.link) return null;
  const cls = variant === "link" ? "link" : button.style === "outline" ? "btn alt" : "btn";
  const label = `${button.label} ${/^https?:/.test(button.link) ? "↗" : "→"}`;
  if (/^https?:|^mailto:/.test(button.link)) {
    return (
      <a className={cls} href={button.link} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }
  return (
    <Link className={cls} href={button.link}>
      {label}
    </Link>
  );
}
