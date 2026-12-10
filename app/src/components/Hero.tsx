
// import { AnimatedBeamDemo } from "./ui/animated-beam-demo";

// export default function HeroSection() {
//   return (
//     <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white">
//       {/* Background glow */}
//       <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(59,130,246,0.16),transparent_50%)]" />

//       <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">

//         {/* Left content */}
//         <div className="z-10">
//           <span className="mb-6 inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
//             Your journey. Your recovery. Your future.
//           </span>

//           <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
//             Rebuild Your Life.
//             <span className="block bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
//               One Step at a Time.
//             </span>
//           </h1>

//           <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-400">
//             Take control of your recovery journey with the right tools,
//             guidance, and support to move forward.
//           </p>

//           <div className="mt-9 flex flex-wrap gap-4">
//             <button className="rounded-xl bg-blue-500 px-7 py-3.5 font-semibold text-white transition hover:bg-blue-400">
//               Get Started
//             </button>

//             <button className="rounded-xl border border-white/15 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
//               Learn More
//             </button>
//           </div>
//         </div>

//         {/* Right visual */}
//         <div className="relative flex min-h-[400px] items-center justify-center">
//           <AnimatedBeamDemo />
//         </div>

//       </div>
//     </section>
//   );
// }

import { AnimatedBeamDemo } from "./ui/animated-beam-demo";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-86px)] overflow-hidden bg-[#202720] text-[#F6F4EF]">

      {/* BACKGROUND ATMOSPHERE */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_45%,rgba(177,140,91,0.13),transparent_48%)]" />

      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[450px] w-[450px] rounded-full bg-[#718675]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[350px] w-[350px] rounded-full bg-[#B18C5B]/[0.07] blur-[120px]" />

      {/* SUBTLE GRID TEXTURE */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative mx-auto grid min-h-[calc(100vh-86px)] max-w-[1500px] items-center gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-14 lg:py-24">

        {/* LEFT CONTENT */}
        <div className="relative z-10">

          {/* EYEBROW */}
          <div className="mb-8 inline-flex items-center gap-3">

            <span className="h-px w-8 bg-[#B18C5B]" />

            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A77B] sm:text-[11px]">
              Trust · Transparent · Tenacious
            </span>

          </div>

          {/* MAIN HEADING */}
          <h1 className="max-w-[750px] text-[46px] font-semibold leading-[1.08] tracking-[-2px] text-[#F6F4EF] sm:text-[58px] lg:text-[68px] xl:text-[76px]">

            A collections partner you can

            <span className="mt-2 block font-editorial font-normal italic tracking-[-1px] text-[#C5A77B]">
              trust.
            </span>

          </h1>

          {/* DESCRIPTION */}
          <p className="mt-8 max-w-[650px] text-[14px] leading-[2] text-[#D0D0C7]/75 sm:text-[16px]">
            RecoveryX supports banks, NBFCs and fintechs with
            compliance-first tele-calling, digital support, field
            recovery and enforcement support across secured and
            unsecured portfolios.
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">

            {/* PRIMARY CTA */}
            <a
              href="#contact"
              className="group relative inline-flex min-h-[58px] items-center justify-center gap-6 overflow-hidden border border-[#C5A77B] bg-[#B18C5B] px-7 py-4 text-[10px] font-bold uppercase tracking-[1.8px] text-[#202720] shadow-[0_8px_30px_rgba(177,140,91,0.12)] transition-all duration-500 hover:-translate-y-1 hover:border-[#E1CBA7] hover:bg-[#D4B98F] hover:shadow-[0_12px_35px_rgba(177,140,91,0.2)] sm:min-w-[235px]"
            >
              <span className="relative z-10">
                Request Empanelment
              </span>

              <span className="relative z-10 text-lg transition-transform duration-300 group-hover:translate-x-2">
                ↗
              </span>
            </a>

            {/* SECONDARY CTA */}
            <a
              href="#empanelment"
              className="group inline-flex min-h-[58px] items-center justify-center gap-6 border border-white/20 bg-white/[0.025] px-7 py-4 text-[10px] font-bold uppercase tracking-[1.8px] text-[#F6F4EF] backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#C5A77B]/70 hover:bg-[#C5A77B]/10 hover:text-[#C5A77B] sm:min-w-[220px]"
            >
              <span>
                View Our Capabilities
              </span>

              <span className="text-lg text-[#C5A77B] transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>

          </div>

          {/* TRUST INDICATOR */}
          <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:gap-5">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B18C5B]/40 bg-[#B18C5B]/10">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5 text-[#C5A77B]"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  d="M12 3L19 6V11C19 16 16 19 12 21C8 19 5 16 5 11V6L12 3Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 12L11 14L15 10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#C5A77B]">
                Banking Partnership
              </p>

              <p className="mt-1 text-[12px] leading-relaxed text-[#F6F4EF]/75 sm:text-[13px]">
                Currently handling recovery cases for{" "}
                <span className="font-semibold text-[#F6F4EF]">
                  Union Bank of India
                </span>
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT VISUAL */}
        <div className="relative flex min-h-[400px] items-center justify-center lg:min-h-[550px]">

          {/* VISUAL GLOW */}
          <div className="pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[#B18C5B]/10 blur-[100px] sm:h-[400px] sm:w-[400px]" />

          <div className="relative z-10 w-full max-w-[620px]">
            <AnimatedBeamDemo />
          </div>

        </div>

      </div>

      {/* BOTTOM ACCENT */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#B18C5B]/40 to-transparent" />

    </section>
  );
}
