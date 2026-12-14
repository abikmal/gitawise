"use client";

import { useEffect } from "react";
import { themes, type ThemeName } from "@/lib/themes";

const labels: Record<ThemeName, string> = { blue: "Blue and Gold", sage: "Sage", maroon: "Maroon", purple: "Purple", teal: "Teal" };

function apply(name: ThemeName) {
  const t = themes[name];
  const s = document.documentElement.style;
  s.setProperty("--navy", t.navy);
  s.setProperty("--ink", t.navy);
  s.setProperty("--accent", t.accent);
  s.setProperty("--cream", t.cream);
  s.setProperty("--sky", t.sky);
}

/* Preview-only color switcher. Turn off with showThemePicker: false in content/site.yaml. */
export function ThemePicker() {
  useEffect(() => {
    const saved = localStorage.getItem("gwPreviewTheme") as ThemeName | null;
    if (saved && saved in themes) apply(saved);
  }, []);

  return (
    <div className="wrap theme">
      <span>Preview colors:</span>
      {(Object.keys(themes) as ThemeName[]).map((k) => (
        <button
          key={k}
          className="swatch"
          aria-label={labels[k]}
          title={labels[k]}
          style={{ background: themes[k].navy }}
          onClick={() => {
            apply(k);
            localStorage.setItem("gwPreviewTheme", k);
          }}
        />
      ))}
    </div>
  );
}
