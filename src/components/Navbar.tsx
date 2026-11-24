"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE } from "@/lib/constants";
import { useTheme } from "@/components/theme/ThemeProvider";

const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50 px-3 pt-4 sm:px-5 sm:pt-5">
      <div className="pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-black/5 bg-[#f4f4f5] px-2 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] sm:px-3">
        {/* Brand */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded-full py-1.5 pr-2 pl-2 sm:pl-3"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-black text-[11px] font-bold tracking-tight text-white">
            AA
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-neutral-900 sm:inline">
            {SITE.name}
          </span>
        </Link>

        {/* Desktop links */}
        <nav className="hidden flex-1 items-center justify-center gap-1 md:flex lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-[13px] font-medium text-neutral-700 transition hover:bg-black/5 hover:text-neutral-950 lg:px-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggle}
            className="hidden items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold tracking-wide sm:inline-flex"
            aria-label="Toggle ink / paper theme"
          >
            <span
              className={
                theme === "ink" ? "text-neutral-900" : "text-neutral-400"
              }
            >
              INK
            </span>
            <span className="text-neutral-300">/</span>
            <span
              className={
                theme === "paper" ? "text-neutral-900" : "text-neutral-400"
              }
            >
              PAPER
            </span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-4 py-2.5 text-[13px] font-semibold text-white transition hover:bg-neutral-800 sm:px-5"
          >
            Contact
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
            </span>
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-900 md:hidden"
          >
            <div className="flex h-3.5 w-4 flex-col justify-between">
              <span
                className={`h-0.5 w-full bg-neutral-900 transition ${open ? "translate-y-[6px] rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-neutral-900 transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-neutral-900 transition ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {open && (
        <div className="pointer-events-auto mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-black/5 bg-[#f4f4f5] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.28)] md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm font-medium text-neutral-800 hover:bg-black/5"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              toggle();
              setOpen(false);
            }}
            className="mt-1 w-full rounded-2xl px-4 py-3 text-left text-sm font-medium text-neutral-600"
          >
            Theme: {theme === "ink" ? "Ink" : "Paper"}
          </button>
        </div>
      )}
    </header>
  );
}
