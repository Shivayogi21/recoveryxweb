const footerLinks = [
  { label: "About", href: "/about" },
  { label: "Who we serve", href: "/clients" },
  { label: "Services", href: "/services" },
  // { label: "Compliance", href: "/compliance" },
  // { label: "Empanelment", href: "/empanelment" },
  { label: "Careers", href: "/careers" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-[1.35fr_1fr_1fr]">
          <div className="max-w-sm">
            <a href="/" aria-label="RecoveryX home" className="inline-flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-lg font-black tracking-tight text-slate-950">
                R<span className="text-cyan-600">X</span>
              </span>
              <span className="text-2xl font-extrabold tracking-[-0.06em]">
                recovery<span className="text-cyan-400">x</span>
              </span>
            </a>
            <p className="mt-6 text-sm leading-7 text-slate-400">
              A focused recovery partner built around accountability, thoughtful
              execution and better outcomes.
            </p>
            <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 transition-colors hover:text-cyan-300">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Explore</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-slate-300 transition-colors hover:text-cyan-400">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Connect</h2>
            <p className="mt-6 max-w-xs text-sm leading-7 text-slate-300">
              Looking to work with RecoveryX? We would be glad to hear from you.
            </p>
            <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-cyan-400">
              Empanel with us <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} RecoveryX. All rights reserved.</p>
          <p className="tracking-wide">Resolve. Recover. Rebuild.</p>
        </div>
      </div>
    </footer>
  );
}
