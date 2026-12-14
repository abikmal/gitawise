"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Link as LinkData } from "@/lib/content";

export function SiteHeader({ logo, name, menu, menuButton }: { logo: string; name: string; menu: LinkData[]; menuButton?: LinkData }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="wrap head-inner">
        <Link href="/" aria-label={`${name} home`} onClick={() => setOpen(false)}>
          <Image src={logo} alt={`${name} logo`} width={175} height={74} className="logo" priority />
        </Link>
        <button className="hamburger" aria-label="Toggle navigation" aria-expanded={open} onClick={() => setOpen(!open)}>
          ☰
        </button>
        <nav className={`nav${open ? " open" : ""}`} aria-label="Main navigation">
          {menu.map((item) => (
            <Link key={item.link} href={item.link} className={pathname === item.link ? "active" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          {menuButton && (
            <Link href={menuButton.link} className="register" onClick={() => setOpen(false)}>
              {menuButton.label}
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
