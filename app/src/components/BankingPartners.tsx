
"use client";

import React from "react";

const banks = [
  {
    name: "Union Bank of India",
    shortName: "UNION BANK",
    logo: "/images/union.jpg",
  },
  {
    name: "Central Bank of India",
    shortName: "CENTRAL BANK",
    logo: "/images/cenral.jpg",
  },
  {
    name: "Bank of India",
    shortName: "BANK OF INDIA",
    logo: "/images/bank of india.jpg",
  },
];

function BankLogo({
  bank,
}: {
  bank: (typeof banks)[number];
}) {
  return (
    <div className="bank-logo-card group relative flex h-[105px] w-[260px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white px-8 transition-all duration-500 hover:-translate-y-1 hover:border-[#D2B68A] hover:shadow-[0_15px_40px_rgba(0,0,0,0.18)] sm:w-[290px]">
      <div className="flex w-full flex-col items-center justify-center gap-2">
        <img
          src={bank.logo}
          alt={bank.name}
          className="h-[48px] w-full object-contain transition-transform duration-500 group-hover:scale-105"
          loading="eager"
          decoding="async"
          draggable={false}
        />

        <span className="text-[8px] font-semibold tracking-[0.15em] text-[#697268]">
          {bank.shortName}
        </span>
      </div>

      <div className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[#B18C5B] transition-all duration-500 group-hover:w-1/2" />
    </div>
  );
}

export default function BankingPartners() {
  return (
    <section
      id="banking-institutions"
      className="relative overflow-hidden bg-[#222D25] py-16 sm:py-20 lg:py-24"
    >
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-[-160px] h-[400px] w-[400px] rounded-full bg-[#B18C5B]/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-[-160px] h-[400px] w-[400px] rounded-full bg-[#839783]/10 blur-[130px]"
      />

      <div className="relative z-10">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-[760px] px-5 text-center sm:mb-14">
          <div className="mb-5 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#B18C5B]" />

            <span className="text-[9px] font-semibold tracking-[0.25em] text-[#D2B68A]">
              BANKING INSTITUTIONS
            </span>

            <span className="h-px w-8 bg-[#B18C5B]" />
          </div>

          <h2 className="font-editorial text-[31px] font-medium leading-[1.2] tracking-[-0.035em] text-white sm:text-[43px] lg:text-[51px]">
            Built around
            <span className="block text-[#D2B68A]">
              institutional trust.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-[540px] text-[12px] leading-[1.9] text-white/50 sm:text-[13px]">
            Supporting financial institutions with structured collection
            operations, responsible engagement and measurable recovery
            processes.
          </p>
        </div>

        {/* Moving logo strip */}
        <div className="relative">
          {/* Side gradients */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 bg-gradient-to-r from-[#222D25] to-transparent sm:w-28 lg:w-44"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 bg-gradient-to-l from-[#222D25] to-transparent sm:w-28 lg:w-44"
          />

          <div className="bank-marquee overflow-hidden py-4">
            <div className="bank-marquee-track flex w-max">
              {/* First group */}
              <div className="bank-marquee-group flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7">
                {banks.map((bank) => (
                  <BankLogo key={bank.name} bank={bank} />
                ))}
              </div>

              {/* Identical duplicate for seamless animation */}
              <div
                aria-hidden="true"
                className="bank-marquee-group flex shrink-0 items-center gap-5 pr-5 sm:gap-7 sm:pr-7"
              >
                {banks.map((bank) => (
                  <BankLogo key={`duplicate-${bank.name}`} bank={bank} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom information */}
        <div className="mx-auto mt-10 flex max-w-[900px] flex-wrap items-center justify-center gap-x-7 gap-y-3 px-5 sm:mt-12">
          {[
            "STRUCTURED OPERATIONS",
            "RESPONSIBLE ENGAGEMENT",
            "MEASURABLE OUTCOMES",
          ].map((item) => (
            <div key={item} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A77B]" />

              <span className="text-[9px] font-medium tracking-[0.13em] text-white/45">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bank-marquee-track {
          animation: bankScroll 32s linear infinite;
          will-change: transform;
        }

        .bank-marquee:hover .bank-marquee-track {
          animation-play-state: paused;
        }

        @keyframes bankScroll {
          from {
            transform: translateX(0);
          }

          to {
            transform: translateX(-50%);
          }
        }

        @media (max-width: 640px) {
          .bank-marquee-track {
            animation-duration: 24s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .bank-marquee-track {
            animation: none;
            transform: none;
          }

          .bank-marquee-group[aria-hidden="true"] {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
