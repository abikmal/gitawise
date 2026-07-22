"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav, site } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gold-200/70 bg-cream-50/90 backdrop-blur-md">
      {/* thin gold accent line */}
      <div className="h-0.5 bg-gradient-to-r from-flame-500 via-gold-400 to-flame-500" />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo.png"
            alt="GitaWise logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-contain"
            priority
          />
          <span className="font-display text-xl font-semibold tracking-tight text-royal-950">
            Gita<span className="text-flame-600">Wise</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="group relative">
                <button
                  type="button"
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-royal-900 transition hover:bg-flame-50 hover:text-flame-700"
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5 transition group-hover:rotate-180" />
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 w-64 -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="overflow-hidden rounded-2xl border border-gold-200 bg-white shadow-warm-lg">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className={`block px-4 py-2.5 text-sm transition hover:bg-flame-50 hover:text-flame-700 ${
                          pathname === child.href
                            ? "font-semibold text-flame-700"
                            : "text-royal-900"
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition hover:bg-flame-50 hover:text-flame-700 ${
                  pathname === item.href ? "text-flame-700" : "text-royal-900"
                }`}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            href="/student-services/2026-27/registration"
            className="ml-3 rounded-full bg-flame-600 px-5 py-2 text-sm font-semibold text-white shadow-warm transition hover:bg-flame-700"
          >
            Register
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="rounded-lg p-2 text-royal-900 lg:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav
          className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-gold-200 bg-cream-50 px-4 pb-6 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="border-b border-gold-200/60">
                <button
                  type="button"
                  className="flex w-full items-center justify-between py-3 text-left font-medium text-royal-950"
                  aria-expanded={expanded === item.label}
                  onClick={() =>
                    setExpanded((v) => (v === item.label ? null : item.label))
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={`h-4 w-4 transition ${
                      expanded === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expanded === item.label && (
                  <div className="pb-2">
                    {item.children.map((child) => (
                      <Link
                        key={child.href + child.label}
                        href={child.href}
                        className="block rounded-lg px-3 py-2 text-sm text-royal-800 hover:bg-flame-50"
                        onClick={() => setOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.label}
                href={item.href}
                className="block border-b border-gold-200/60 py-3 font-medium text-royal-950"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            )
          )}
          <Link
            href="/student-services/2026-27/registration"
            className="mt-4 block rounded-full bg-flame-600 px-5 py-2.5 text-center text-sm font-semibold text-white"
            onClick={() => setOpen(false)}
          >
            Register for 2026–27
          </Link>
          <p className="mt-4 text-center text-xs text-royal-800/60">{site.tagline}</p>
        </nav>
      )}
    </header>
  );
}
