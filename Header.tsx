"use client";

import { useState } from "react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Who we serve", href: "#clients" },
  { label: "Services", href: "#services" },
  { label: "Compliance", href: "#compliance" },
  { label: "Empanelment", href: "#empanelment" },
  { label: "Careers", href: "#careers" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="/" aria-label="RecoveryX home" className="group inline-flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-950 text-lg font-black tracking-tight text-white shadow-lg shadow-slate-900/15 transition-transform group-hover:-rotate-3">
            R<span className="text-cyan-400">X</span>
          </span>
          <span className="leading-none">
            <span className="block text-[21px] font-extrabold tracking-[-0.06em] text-slate-950">
              recovery<span className="text-cyan-600">x</span>
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.24em] text-slate-500">
              Resolve. Recover. Rebuild.
            </span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 xl:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-2 text-[13px] font-semibold text-slate-600 transition-colors hover:text-cyan-700 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-cyan-600 after:transition-all hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-[11px] font-bold uppercase tracking-[0.13em] text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-cyan-700 hover:shadow-cyan-700/20 xl:inline-flex"
        >
          Empanel with us <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-900 transition hover:border-slate-400 xl:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="flex w-5 flex-col gap-[5px]">
            <span className={`h-[2px] w-5 bg-current transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-[2px] w-5 bg-current transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`h-[2px] w-5 bg-current transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-slate-100 bg-white px-5 pb-6 pt-3 shadow-xl xl:hidden">
          <nav aria-label="Mobile navigation" className="mx-auto flex max-w-7xl flex-col">
            {navigation.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-slate-100 py-4 text-sm font-semibold text-slate-700 transition-colors hover:text-cyan-700"
              >
                {item.label}
                <span className="text-slate-300" aria-hidden="true">↗</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-5 py-4 text-xs font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-cyan-700"
            >
              Empanel with us <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
