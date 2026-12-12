
"use client";

import React from "react";
import {
  ShieldCheck,
  Wallet,
  CheckCircle2,
  ArrowUpRight,
  Terminal,
  LockKeyhole,
  CreditCard,
} from "lucide-react";

const securedLoans = [
  "Home and home improvement loans",
  "Loan against property",
  "Plot and construction loans",
  "Car and two-wheeler loans",
  "Commercial vehicle loans",
  "Tractor and farm equipment loans",
  "Construction equipment and machinery loans",
  "Gold loans",
  "Secured MSME and business loans",
  "Loan against securities, FD or insurance",
];

const unsecuredLoans = [
  "Personal loans",
  "Credit cards",
  "BNPL and pay-later products",
  "Consumer durable and EMI card loans",
  "Digital and instant app-based loans",
  "Unsecured business and MSME loans",
  "Education loans",
  "Salary advance and overdraft",
  "Microfinance and group loans",
];

function LoanTerminal({
  title,
  subtitle,
  loans,
  type,
  index,
}: {
  title: string;
  subtitle: string;
  loans: string[];
  type: "secured" | "unsecured";
  index: number;
}) {
  const isSecured = type === "secured";
  const Icon = isSecured ? ShieldCheck : Wallet;

  return (
    <div
      className={`loan-terminal loan-terminal-${type} group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/[0.09] bg-[#202B24]`}
      style={{ animationDelay: `${index * 180}ms` }}
    >
      {/* Ambient decoration */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-[90px] ${
          isSecured ? "bg-[#B18C5B]/15" : "bg-[#829B87]/15"
        }`}
      />

      {/* Terminal header */}
      <div className="relative flex items-center justify-between border-b border-white/[0.09] bg-white/[0.025] px-5 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-[9px] w-[9px] rounded-full bg-[#E17C71]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#D8B56D]" />
          <span className="h-[9px] w-[9px] rounded-full bg-[#7DAD88]" />
        </div>

        <div className="flex items-center gap-2 text-[9px] font-medium tracking-[0.17em] text-white/35">
          <Terminal size={12} />
          RECOVERYX / LOAN TYPES
        </div>

        <span className="font-mono text-[10px] text-white/25">
          0{index + 1}
        </span>
      </div>

      {/* Terminal body */}
      <div className="relative z-10 flex flex-1 flex-col p-5 sm:p-7 lg:p-8">
        
        {/* Category heading */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[15px] border ${
                isSecured
                  ? "border-[#C5A77B]/25 bg-[#C5A77B]/10 text-[#D5BB91]"
                  : "border-[#8FA18C]/25 bg-[#8FA18C]/10 text-[#B5C5AD]"
              }`}
            >
              <Icon size={23} strokeWidth={1.6} />
            </div>

            <div>
              <p className="text-[9px] font-semibold tracking-[0.2em] text-white/35">
                {isSecured ? "ASSET-BACKED FINANCING" : "NON-ASSET-BACKED FINANCING"}
              </p>

              <h3 className="mt-1 font-editorial text-[25px] font-medium tracking-[-0.035em] text-white sm:text-[29px]">
                {title}
              </h3>
            </div>
          </div>
        </div>

        <p className="mt-5 max-w-[420px] text-[12px] leading-[1.8] text-white/50">
          {subtitle}
        </p>

        {/* Terminal command */}
        <div className="mt-7 flex items-center gap-2 border-b border-white/[0.08] pb-3 font-mono text-[10px]">
          <span className="text-[#B99A6C]">recoveryx</span>
          <span className="text-white/30">~</span>
          <span className="text-white/65">$</span>
          <span className="text-white/55">
            {isSecured ? "list secured-loans" : "list unsecured-loans"}
          </span>
          <span className="terminal-cursor ml-0.5 h-[13px] w-[6px] bg-[#D3B68A]" />
        </div>

        {/* Loan list */}
        <div className="mt-5 flex-1">
          <div className="mb-4 flex items-center justify-between">
            <span className="text-[9px] font-semibold tracking-[0.16em] text-white/35">
              AVAILABLE LOAN PRODUCTS
            </span>

            {/* <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-[#D4B98E]">
              {String(loans.length).padStart(2, "0")} ITEMS
            </span> */}
          </div>

          <div className="space-y-1">
            {loans.map((loan, i) => (
              <div
                key={loan}
                className="loan-line group/item flex items-start gap-3 rounded-lg px-2.5 py-[10px] transition-all duration-300 hover:bg-white/[0.045]"
                style={{
                  animationDelay: `${index * 180 + i * 85}ms`,
                }}
              >
                <span
                  className={`mt-[2px] shrink-0 font-mono text-[10px] ${
                    isSecured ? "text-[#B99A6C]" : "text-[#91A78D]"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <CheckCircle2
                  size={14}
                  strokeWidth={1.7}
                  className={`mt-[2px] shrink-0 opacity-70 transition-all duration-300 group-hover/item:opacity-100 ${
                    isSecured ? "text-[#D4B98E]" : "text-[#A5B9A0]"
                  }`}
                />

                <span className="text-[11px] leading-[1.65] text-white/70 transition-colors duration-300 group-hover/item:text-white sm:text-[12px]">
                  {loan}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Terminal footer */}
        <div className="mt-6 flex items-center justify-between border-t border-white/[0.08] pt-4">
          <div className="flex items-center gap-2">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isSecured ? "bg-[#B99A6C]" : "bg-[#91A78D]"
              }`}
            />
            <span className="text-[9px] tracking-[0.12em] text-white/40">
              {isSecured ? "SECURED PORTFOLIO" : "UNSECURED PORTFOLIO"}
            </span>
          </div>

          <span className="font-mono text-[9px] text-white/30">
            STATUS: ACTIVE
          </span>
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className={`absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full ${
          isSecured ? "bg-[#C5A77B]" : "bg-[#91A78D]"
        }`}
      />
    </div>
  );
}

export default function LoanCategories() {
  return (
    <section
      id="loan-categories"
      className="relative isolate overflow-hidden bg-[#F6F4EF] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background accents */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[400px] w-[400px] rounded-full bg-[#D7C8A9]/15 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-20 h-[400px] w-[400px] rounded-full bg-[#A6B4A1]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px]">

        {/* Section heading */}
        <div className="loan-reveal mx-auto mb-14 max-w-[760px] text-center sm:mb-16">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#B18C5B]" />

            <span className="text-[10px] font-semibold tracking-[0.25em] text-[#927750]">
              OUR LOAN PORTFOLIO
            </span>

            <span className="h-px w-8 bg-[#B18C5B]" />
          </div>

          <h2 className="font-editorial text-[38px] font-medium leading-[1.12] tracking-[-0.045em] text-[#252E27] sm:text-[52px] lg:text-[62px]">
            Comprehensive loan
            <br />
            <span className="text-[#9A805D]">
              recovery expertise.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[620px] text-[13px] leading-[1.9] text-[#74786F] sm:text-[15px]">
            RecoveryX supports a diverse range of secured and unsecured loan
            portfolios through structured collection strategies, responsible
            borrower engagement and coordinated recovery operations.
          </p>
        </div>

        {/* Terminal command heading */}
        {/* <div className="loan-reveal mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E7E2D7] bg-white/65 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3 font-mono text-[10px] sm:text-[11px]">
            <Terminal size={15} className="text-[#927750]" />

            <span className="text-[#927750]">recoveryx</span>

            <span className="text-[#B6B0A4]">/</span>

            <span className="text-[#505A50]">portfolio.categories</span>

            <span className="terminal-light-cursor h-[13px] w-[6px] bg-[#A1845C]" />
          </div>

          <span className="text-[9px] font-semibold tracking-[0.14em] text-[#A19A8D]">
            02 PORTFOLIO CATEGORIES
          </span>
        </div> */}

        {/* Two terminal cards */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
          <div className="loan-reveal min-w-0">
            <LoanTerminal
              title="Secured Loans"
              subtitle="Recovery portfolios backed by assets, property, vehicles or other financial securities."
              loans={[...securedLoans]}
              type="secured"
              index={0}
            />
          </div>

          <div className="loan-reveal min-w-0">
            <LoanTerminal
              title="Unsecured Loans"
              subtitle="Credit portfolios without conventional collateral, requiring structured borrower engagement and repayment follow-ups."
              loans={[...unsecuredLoans]}
              type="unsecured"
              index={1}
            />
          </div>
        </div>

        {/* Bottom statement */}
        <div className="loan-reveal mt-10 flex flex-col items-center text-center sm:mt-14">
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#B18C5B]/60" />
            <LockKeyhole size={14} className="text-[#A1845C]" />
            <span className="h-px w-7 bg-[#B18C5B]/60" />
          </div>

          <p className="mt-5 font-editorial text-[19px] italic text-[#686E64] sm:text-[23px]">
            Every portfolio. A structured path to recovery.
          </p>

          <p className="mt-3 max-w-[550px] text-[11px] leading-[1.8] text-[#85877E]">
            Tailored collection approaches built around portfolio
            characteristics, borrower circumstances and responsible execution.
          </p>
        </div>
      </div>

      <style jsx>{`
        .loan-reveal {
          opacity: 0;
          animation: loanFadeUp 0.8s cubic-bezier(0.2, 0.65, 0.3, 1) forwards;
        }

        @keyframes loanFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .loan-terminal {
          animation: terminalAppear 0.85s ease both;
        }

        @keyframes terminalAppear {
          from {
            opacity: 0;
            transform: translateY(16px) scale(0.99);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .loan-line {
          opacity: 0;
          animation: lineAppear 0.5s ease forwards;
        }

        @keyframes lineAppear {
          from {
            opacity: 0;
            transform: translateX(-8px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .terminal-cursor {
          animation: terminalBlink 1s steps(2, start) infinite;
        }

        .terminal-light-cursor {
          animation: terminalBlink 1s steps(2, start) infinite;
        }

        @keyframes terminalBlink {
          to {
            visibility: hidden;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .loan-reveal,
          .loan-terminal,
          .loan-line,
          .terminal-cursor,
          .terminal-light-cursor {
            animation: none !important;
            opacity: 1 !important;
          }

          .loan-terminal,
          .loan-terminal * {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
