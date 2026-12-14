import { Fragment, type ReactNode } from "react";

/*
 * Tiny formatter for text written in the content files:
 *   **bold**   _italic_   [link text](https://...)
 * A blank line starts a new paragraph. In titles, a line break is kept.
 */

const TOKEN = /(\*\*[^*]+\*\*|_[^_]+_|\[[^\]]+\]\([^)\s]+\))/g;

export function inline(text: string): ReactNode[] {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.length > 2 && part.startsWith("_") && part.endsWith("_")) return <em key={i}>{part.slice(1, -1)}</em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const external = /^https?:/.test(link[2]);
      return (
        <a key={i} href={link[2]} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {link[1]}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function Paragraphs({ text, className }: { text?: string; className?: string }) {
  if (!text) return null;
  return (
    <>
      {text
        .trim()
        .split(/\n\s*\n/)
        .map((p, i) => (
          <p key={i} className={className}>
            {inline(p.replace(/\s*\n\s*/g, " "))}
          </p>
        ))}
    </>
  );
}

export function Lines({ text }: { text?: string }) {
  if (!text) return null;
  const lines = text.trim().split("\n");
  return (
    <>
      {lines.map((l, i) => (
        <Fragment key={i}>
          {inline(l)}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  );
}
