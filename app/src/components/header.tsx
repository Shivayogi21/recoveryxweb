

// "use client";

// import { useState } from "react";

// const links = [
//   { label: "About", href: "#about" },
//   { label: "Who We Serve", href: "#clients" },
//   { label: "Services", href: "#services" },
//   { label: "Compliance", href: "#compliance" },
//   { label: "Empanelment", href: "#empanelment" },
//   { label: "Careers", href: "#careers" },
// ];

// export default function Header() {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="sticky top-0 z-50 border-b border-white/10 bg-[#202720]/95 backdrop-blur-xl">

//       <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

//         <div className="flex h-[86px] items-center justify-between gap-6">

//           {/* TYPOGRAPHIC BRAND */}
//           <a href="/" aria-label="RecoveryX home" className="group shrink-0">
//             <div className="flex items-center gap-[2px]">
//               <span className="text-[27px] font-extrabold tracking-[-2px] text-[#F6F4EF] sm:text-[30px]">
//                 recovery
//               </span>
//               <span className="font-editorial text-[37px] italic leading-none text-[#B18C5B]">
//                 x
//               </span>
//             </div>

//             <div className="mt-[5px] flex items-center gap-2">
//               <span className="h-px w-5 bg-[#B18C5B]" />
//               <span className="text-[8px] font-semibold uppercase tracking-[3px] text-white/45">
//                 Resolve. Recover. Rebuild.
//               </span>
//             </div>
//           </a>

//           {/* DESKTOP NAVIGATION */}
//           <nav
//             aria-label="Main navigation"
//             className="hidden items-center gap-5 lg:flex xl:gap-7"
//           >
//             {links.map((link) => (
//               <a
//                 key={link.href}
//                 href={link.href}
//                 className="group relative whitespace-nowrap py-3 text-[11px] font-semibold tracking-[0.2px] text-white/65 transition-colors duration-300 hover:text-[#C5A77B]"
//               >
//                 {link.label}

//                 <span className="absolute bottom-1 left-0 h-px w-0 bg-[#B18C5B] transition-all duration-300 group-hover:w-full" />
//               </a>
//             ))}
//           </nav>

//           {/* PREMIUM CTA */}
//           <a
//             href="#contact"
//             className="group hidden shrink-0 items-center gap-4 border border-[#30483B] bg-[#30483B] px-5 py-[14px] text-[10px] font-bold uppercase tracking-[1.4px] text-white transition-all duration-300 hover:bg-[#202720] lg:inline-flex"
//           >
//             <span>Empanel With Us</span>
//             <span className="font-normal text-[#D9BD91] transition-transform duration-300 group-hover:translate-x-1">
//               ↗
//             </span>
//           </a>

//           {/* MOBILE BUTTON */}
//           <button
//             type="button"
//             aria-label={open ? "Close navigation" : "Open navigation"}
//             aria-expanded={open}
//             aria-controls="rx-mobile-menu"
//             onClick={() => setOpen(!open)}
//             className="flex h-11 w-11 items-center justify-center border border-white/20 text-[#F6F4EF] lg:hidden"
//           >
//             <div className="flex w-5 flex-col gap-[6px]">
//               <span className={`h-px w-5 bg-current transition-all ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
//               <span className={`h-px w-5 bg-current transition-all ${open ? "opacity-0" : ""}`} />
//               <span className={`h-px w-5 bg-current transition-all ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
//             </div>
//           </button>
//         </div>
//       </div>

//       {/* MOBILE MENU */}
//       <div
//         id="rx-mobile-menu"
//         aria-hidden={!open}
//         className={`overflow-hidden border-t border-white/10 bg-[#202720] transition-all duration-300 lg:hidden ${
//           open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
//         }`}
//       >
//         <nav
//           aria-label="Mobile navigation"
//           className="mx-auto max-w-[1500px] px-5 pb-7 pt-3 sm:px-8"
//         >
//           {links.map((link) => (
//             <a
//               key={link.href}
//               href={link.href}
//               tabIndex={open ? 0 : -1}
//               onClick={() => setOpen(false)}
//               className="flex items-center justify-between border-b border-white/10 py-[17px] text-[13px] font-semibold text-[#F6F4EF] transition-colors hover:text-[#B18C5B]"
//             >
//               <span>{link.label}</span>
//               <span className="font-normal text-[#B18C5B]">↗</span>
//             </a>
//           ))}

//           <a
//             href="#contact"
//             tabIndex={open ? 0 : -1}
//             onClick={() => setOpen(false)}
//             className="mt-6 flex items-center justify-between bg-[#30483B] px-5 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-white transition-colors hover:bg-[#202720]"
//           >
//             Empanel With Us
//             <span className="text-[#D9BD91]">↗</span>
//           </a>
//         </nav>
//       </div>

//     </header>
//   );
// }


"use client";

import { useState } from "react";

const links = [
  { label: "About", href: "/about" },
  { label: "Who We Serve", href: "/clients" },
  { label: "Services", href: "/services" },
  // { label: "Compliance", href: "/compliance" },
  // { label: "Empanelment", href: "/empanelment" },
  { label: "Careers", href: "/careers" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#202720]/95 backdrop-blur-xl">

      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

        <div className="flex h-[86px] items-center justify-between gap-6">

          {/* BRAND LOGO */}
          <a href="/" aria-label="RecoveryX home" className="group shrink-0">
            <div className="flex items-center gap-[2px]">
              <span className="text-[27px] font-extrabold tracking-[-2px] text-[#F6F4EF] sm:text-[30px]">
                recovery
              </span>

              <span className="font-editorial text-[37px] italic leading-none text-[#B18C5B]">
                x
              </span>
            </div>

            <div className="mt-[5px] flex items-center gap-2">
              <span className="h-px w-5 bg-[#B18C5B]" />
              <span className="text-[8px] font-semibold uppercase tracking-[3px] text-white/45">
                Resolve. Recover. Rebuild.
              </span>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-5 lg:flex xl:gap-7"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap py-3 text-[11px] font-semibold tracking-[0.2px] text-white/65 transition-colors duration-300 hover:text-[#C5A77B]"
              >
                {link.label}

                <span className="absolute bottom-1 left-0 h-px w-0 bg-[#B18C5B] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* EMPANELMENT BUTTON */}
          <a
            href="/#contact"
            className="group hidden shrink-0 items-center gap-4 border border-[#30483B] bg-[#30483B] px-5 py-[14px] text-[10px] font-bold uppercase tracking-[1.4px] text-white transition-all duration-300 hover:bg-[#202720] lg:inline-flex"
          >
            <span >Empanel With Us</span>

            <span className="font-normal text-[#D9BD91] transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="rx-mobile-menu"
            onClick={() => setOpen(!open)}
            className="flex h-11 w-11 items-center justify-center border border-white/20 text-[#F6F4EF] lg:hidden"
          >
            <div className="flex w-5 flex-col gap-[6px]">
              <span
                className={`h-px w-5 bg-current transition-all ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />

              <span
                className={`h-px w-5 bg-current transition-all ${
                  open ? "opacity-0" : ""
                }`}
              />

              <span
                className={`h-px w-5 bg-current transition-all ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </div>
          </button>

        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="rx-mobile-menu"
        aria-hidden={!open}
        className={`overflow-hidden border-t border-white/10 bg-[#202720] transition-all duration-300 lg:hidden ${
          open ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="mx-auto max-w-[1500px] px-5 pb-7 pt-3 sm:px-8"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-white/10 py-[17px] text-[13px] font-semibold text-[#F6F4EF] transition-colors hover:text-[#B18C5B]"
            >
              <span>{link.label}</span>
              <span className="font-normal text-[#B18C5B]">↗</span>
            </a>
          ))}

          <a
            href="/empanelment#contact"
            tabIndex={open ? 0 : -1}
            onClick={() => setOpen(false)}
            className="mt-6 flex items-center justify-between bg-[#30483B] px-5 py-4 text-[10px] font-bold uppercase tracking-[1.5px] text-white transition-colors hover:bg-[#202720]"
          >
            Empanel With Us
            <span className="text-[#D9BD91]">↗</span>
          </a>
        </nav>
      </div>

    </header>
  );
}
