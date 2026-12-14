import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getSite, themes } from "@/lib/content";
import { SiteHeader } from "@/components/site-header";
import { ThemePicker } from "@/components/theme-picker";
import { Paragraphs } from "@/components/rich-text";
import "./globals.css";

const site = getSite();

// Only the live site (the main branch on Vercel) is shown to search engines.
const isLive = process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: site.description,
  robots: isLive ? undefined : { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const t = themes[site.theme ?? "blue"] ?? themes.blue;
  const vars = { "--navy": t.navy, "--ink": t.navy, "--accent": t.accent, "--cream": t.cream, "--sky": t.sky } as React.CSSProperties;

  return (
    <html lang="en" style={vars}>
      <body>
        <SiteHeader logo={site.logo} name={site.name} menu={site.menu} menuButton={site.menuButton} />
        {site.showThemePicker && <ThemePicker />}
        <main>{children}</main>
        {site.showDraftNotice && site.draftNotice && (
          <div className="wrap" style={{ padding: "20px 0" }}>
            <div className="notice">
              <Paragraphs text={site.draftNotice} />
            </div>
          </div>
        )}
        <footer className="footer">
          <div className="wrap footer-inner">
            <Image src={site.logo} alt={site.name} width={150} height={75} />
            <div>
              {site.footer?.links?.map((l) => (
                <Link key={l.link} href={l.link}>
                  {l.label}
                </Link>
              ))}
              <p>
                {site.social?.instagram && <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>}
                {site.social?.youtube && <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a>}
                {site.social?.facebook && <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook ↗</a>}
              </p>
            </div>
            <small>{site.footer?.text}</small>
          </div>
        </footer>
      </body>
    </html>
  );
}
