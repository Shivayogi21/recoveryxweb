
// const footerLinks = [
//   { label: "About RecoveryX", href: "#about" },
//   { label: "Who We Serve", href: "#clients" },
//   { label: "Our Services", href: "#services" },
//   { label: "Compliance", href: "#compliance" },
//   { label: "Empanelment", href: "#empanelment" },
//   { label: "Careers", href: "#careers" },
// ];

// export default function Footer() {
//   return (
//     <footer className="relative overflow-hidden bg-[#202720] text-[#F6F4EF]">

//       {/* Subtle decorative light */}
//       <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#B18C5B]/[0.08] blur-[130px]" />

//       <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

//         {/* TOP INVITATION */}
//         <div className="grid gap-8 border-b border-white/10 py-14 md:grid-cols-[1fr_auto] md:items-center lg:py-16">

//           <div>
//             <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#B18C5B]">
//               Let's Work Together
//             </span>

//             <h2 className="mt-4 max-w-[650px] font-editorial text-[42px] leading-[1.05] text-[#F6F4EF] sm:text-[52px] lg:text-[62px]">
//               Stronger partnerships.
//               <span className="block italic text-[#C5A77B]">
//                 Better outcomes.
//               </span>
//             </h2>
//           </div>

//           <a
//             href="#contact"
//             className="group inline-flex w-fit items-center gap-7 border border-[#B18C5B]/60 px-6 py-5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#F6F4EF] transition-all duration-300 hover:border-[#B18C5B] hover:bg-[#B18C5B] hover:text-[#202720]"
//           >
//             Empanel With Us
//             <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
//               ↗
//             </span>
//           </a>
//         </div>

//         {/* MAIN GRID */}
//         <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">

//           {/* BRAND */}
//           <div className="lg:col-span-5">

//             <a href="/" aria-label="RecoveryX home" className="inline-block">
//               <div className="flex items-center gap-[2px]">
//                 <span className="text-[31px] font-extrabold tracking-[-2px] text-[#F6F4EF]">
//                   recovery
//                 </span>
//                 <span className="font-editorial text-[43px] italic leading-none text-[#C5A77B]">
//                   x
//                 </span>
//               </div>

//               <div className="mt-2 flex items-center gap-2">
//                 <span className="h-px w-5 bg-[#B18C5B]" />
//                 <span className="text-[8px] font-semibold uppercase tracking-[3px] text-white/45">
//                   Resolve. Recover. Rebuild.
//                 </span>
//               </div>
//             </a>

//             <p className="mt-7 max-w-[370px] text-[13px] leading-[2] text-white/55">
//               A commitment to professional partnerships,
//               responsible execution and meaningful recovery
//               outcomes.
//             </p>

//           </div>

//           {/* QUICK LINKS */}
//           <div className="lg:col-span-3">

//             <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[2.5px] text-[#C5A77B]">
//               Explore
//             </h3>

//             <ul className="space-y-5">
//               {footerLinks.map((link) => (
//                 <li key={link.href}>
//                   <a
//                     href={link.href}
//                     className="group flex w-fit items-center gap-3 text-[12px] text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-[#C5A77B]"
//                   >
//                     <span className="h-px w-0 bg-[#B18C5B] transition-all duration-300 group-hover:w-4" />
//                     {link.label}
//                   </a>
//                 </li>
//               ))}
//             </ul>

//           </div>

//           {/* CONTACT */}
//           <div className="lg:col-span-4">

//             <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[2.5px] text-[#C5A77B]">
//               Get In Touch
//             </h3>

//             <h4 className="max-w-[300px] font-editorial text-[32px] leading-tight text-[#F6F4EF]">
//               Every great partnership starts with a conversation.
//             </h4>

//             <a
//               href="#contact"
//               className="mt-7 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] text-[#C5A77B] transition-colors hover:text-white"
//             >
//               Start a Conversation
//               <span>↗</span>
//             </a>

//           </div>
//         </div>

//         {/* COPYRIGHT */}
//         <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

//           <p className="text-[10px] tracking-wide text-white/40">
//             2026 RecoveryX. All rights reserved.
//           </p>

//           <p className="text-[10px] font-medium uppercase tracking-[2px] text-white/40">
//             Resolve. Recover. Rebuild.
//           </p>

//         </div>

//       </div>
//     </footer>
//   );
// }


const footerLinks = [
  { label: "About RecoveryX", href: "#about" },
  { label: "Who We Serve", href: "#clients" },
  { label: "Our Services", href: "#services" },
  { label: "Compliance", href: "#compliance" },
  { label: "Empanelment", href: "#empanelment" },
  { label: "Careers", href: "#careers" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#202720] text-[#F6F4EF]">

      {/* Subtle decorative light */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#B18C5B]/[0.08] blur-[130px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-14">

        {/* TOP INVITATION */}
        <div className="grid gap-8 border-b border-white/10 py-14 md:grid-cols-[1fr_auto] md:items-center lg:py-16">

          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#B18C5B]">
              Let's Work Together
            </span>

            <h2 className="mt-4 max-w-[650px] font-editorial text-[42px] leading-[1.05] text-[#F6F4EF] sm:text-[52px] lg:text-[62px]">
              Stronger partnerships.
              <span className="block italic text-[#C5A77B]">
                Better outcomes.
              </span>
            </h2>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-7 border border-[#B18C5B]/60 px-6 py-5 text-[10px] font-bold uppercase tracking-[1.5px] text-[#F6F4EF] transition-all duration-300 hover:border-[#B18C5B] hover:bg-[#B18C5B] hover:text-[#202720]"
          >
            Empanel With Us
            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </a>
        </div>

        {/* MAIN GRID */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-16">

          {/* BRAND */}
          <div className="lg:col-span-5">

            <a href="/" aria-label="RecoveryX home" className="inline-block">
              <div className="flex items-center gap-[2px]">
                <span className="text-[31px] font-extrabold tracking-[-2px] text-[#F6F4EF]">
                  recovery
                </span>
                <span className="font-editorial text-[43px] italic leading-none text-[#C5A77B]">
                  x
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2">
                <span className="h-px w-5 bg-[#B18C5B]" />
                <span className="text-[8px] font-semibold uppercase tracking-[3px] text-white/45">
                  Resolve. Recover. Rebuild.
                </span>
              </div>
            </a>

            <p className="mt-7 max-w-[370px] text-[13px] leading-[2] text-white/55">
              A commitment to professional partnerships,
              responsible execution and meaningful recovery
              outcomes.
            </p>

          </div>

          {/* QUICK LINKS */}
          <div className="lg:col-span-3">

            <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[2.5px] text-[#C5A77B]">
              Explore
            </h3>

            <ul className="space-y-5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex w-fit items-center gap-3 text-[12px] text-white/60 transition-all duration-300 hover:translate-x-1 hover:text-[#C5A77B]"
                  >
                    <span className="h-px w-0 bg-[#B18C5B] transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

          </div>

          {/* CONTACT */}
          <div className="lg:col-span-4">

            <h3 className="mb-7 text-[10px] font-bold uppercase tracking-[2.5px] text-[#C5A77B]">
              Get In Touch
            </h3>

            <h4 className="max-w-[300px] font-editorial text-[32px] leading-tight text-[#F6F4EF]">
              Every great partnership starts with a conversation.
            </h4>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[1.5px] text-[#C5A77B] transition-colors hover:text-white"
            >
              Start a Conversation
              <span>↗</span>
            </a>

          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="flex flex-col gap-5 border-t border-white/10 py-7 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-[10px] tracking-wide text-white/40">
            2026 RecoveryX. All rights reserved.
          </p>

          <p className="text-[10px] font-medium uppercase tracking-[2px] text-white/40">
            Resolve. Recover. Rebuild.
          </p>

        </div>

      </div>
    </footer>
  );
}
