
"use client";

import React from "react";
import {
  ArrowUpRight,
  Target,
  PhoneCall,
  MessageCircle,
  MapPin,
  ChartNoAxesCombined,
  CheckCircle2,
  ShieldCheck,
  Workflow,
  Zap,
  TrendingUp,
  Layers3,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Collection Strategy & Allocation",
    subtitle: "The right account. The right approach.",
    description:
      "A structured collection strategy that prioritizes accounts and assigns them to the most suitable recovery channel.",
    points: [
      "Account segmentation by DPD, risk and outstanding amount",
      "Portfolio prioritization and treatment planning",
      "Smart allocation to teams, agents and recovery channels",
    ],
    Icon: Target,
    featured: true,
    tag: "STRATEGY & ALLOCATION",
  },
  {
    number: "02",
    title: "Tele-calling Recovery",
    subtitle: "Every conversation moves recovery forward.",
    description:
      "Professional borrower engagement through structured calls, repayment discussions and timely follow-ups.",
    points: [
      "Structured borrower calling and follow-ups",
      "Repayment commitments and promise-to-pay tracking",
      "Reminder communication and closure updates",
    ],
    Icon: PhoneCall,
    featured: false,
    tag: "VOICE ENGAGEMENT",
  },
  {
    number: "03",
    title: "Digital Collections",
    subtitle: "Reach borrowers where they are.",
    description:
      "Coordinated digital communication that makes repayment reminders and payment journeys simple.",
    points: [
      "WhatsApp, SMS, RCS, email and app communication",
      "Borrower response and intent tracking",
      "Automated follow-ups and payment links",
    ],
    Icon: MessageCircle,
    featured: false,
    tag: "DIGITAL ENGAGEMENT",
  },
  {
    number: "04",
    title: "Field Recovery",
    subtitle: "On-ground engagement with purpose.",
    description:
      "Planned field operations that bring accountability, discipline and respectful borrower engagement.",
    points: [
      "Agent allocation and visit planning",
      "Respectful borrower engagement",
      "Visit reporting, follow-ups and escalation",
    ],
    Icon: MapPin,
    featured: false,
    tag: "FIELD OPERATIONS",
  },
  {
    number: "05",
    title: "Recovery Analytics & Optimization",
    subtitle: "Turn recovery activity into measurable outcomes.",
    description:
      "Performance visibility and actionable insights to continuously improve collection effectiveness.",
    points: [
      "Payment realization and reconciliation",
      "PTP conversion and recovery performance tracking",
      "Closure reporting and strategy improvement",
    ],
    Icon: ChartNoAxesCombined,
    featured: false,
    tag: "ANALYTICS & PERFORMANCE",
  },
] as const;

const advantages = [
  {
    title: "Centralized allocation",
    description: "A coordinated view of accounts and ownership.",
    Icon: Layers3,
  },
  {
    title: "Next best action",
    description: "The right recovery action at the right time.",
    Icon: Zap,
  },
  {
    title: "Compliance & governance",
    description: "Structured, accountable borrower engagement.",
    Icon: ShieldCheck,
  },
  {
    title: "Coordinated follow-ups",
    description: "Connected communication across channels.",
    Icon: Workflow,
  },
  {
    title: "Payment reconciliation",
    description: "Clear visibility into realized payments.",
    Icon: CheckCircle2,
  },
  {
    title: "Performance analytics",
    description: "Insights that continuously improve outcomes.",
    Icon: TrendingUp,
  },
] as const;

type Service = (typeof services)[number];

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  const Icon = service.Icon;

  return (
    <article
      className={[
        "recovery-card group relative flex h-full min-w-0 flex-col overflow-hidden",
        "rounded-[24px] border transition-all duration-500 ease-out bg-[#232922]",
        service.featured
          ? "border-[#35473A] bg-[#26352D] text-white shadow-[0_20px_60px_rgba(38,53,45,0.12)]"
          : "border-[#E8E5DC] bg-white text-[#252D27] hover:-translate-y-1 hover:border-[#C5A77B] hover:shadow-[0_22px_55px_rgba(38,45,39,0.09)]",
      ].join(" ")}
      style={{ animationDelay: `${index * 120}ms` }}
    >
      {/* Decorative elements */}
      {service.featured ? (
        <>
          <div className="pointer-events-none absolute -right-28 -top-28 h-[390px] w-[390px] rounded-full border border-white/[0.07] transition-transform duration-1000 group-hover:scale-110" />

          <div className="pointer-events-none absolute -right-12 -top-12 h-[280px] w-[280px] rounded-full border border-white/[0.09]" />

          <div className="featured-glow pointer-events-none absolute right-0 top-0 h-[240px] w-[240px] rounded-full bg-[#B18C5B]/15 blur-[75px]" />

          <div className="pointer-events-none absolute bottom-[-110px] left-[25%] h-[260px] w-[260px] rounded-full bg-[#718675]/15 blur-[85px]" />

          <div className="pointer-events-none absolute bottom-0 right-0 h-1/2 w-1/2 opacity-[0.035]">
            <Target className="h-full w-full" strokeWidth={0.4} />
          </div>
        </>
      ) : (
        <>
          <div className="pointer-events-none absolute -right-7 -top-7 text-[#B18C5B]/[0.055] transition-all duration-700 group-hover:rotate-[-10deg] group-hover:scale-110">
            <Icon size={155} strokeWidth={0.8} />
          </div>

          <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rounded-full bg-[#B18C5B]/[0.035] blur-3xl transition-all duration-700 group-hover:bg-[#B18C5B]/10" />
        </>
      )}

      <div className="relative z-10 flex h-full flex-col p-6 sm:p-7 lg:p-8">
        {/* Top row */}
        <div className="flex items-center justify-between">
          <div
            className={[
              "flex h-[50px] w-[50px] items-center justify-center rounded-[16px] border transition-all duration-500",
              service.featured
                ? "border-white/15 bg-white/[0.08] text-[#D8BD91] group-hover:bg-white/[0.13]"
                : "border-[#EEEAE1] bg-[#F8F6F1] text-[#967C58] group-hover:border-[#D5C4A7] group-hover:bg-[#F3EEE5]",
            ].join(" ")}
          >
            <Icon size={22} strokeWidth={1.65} />
          </div>

          <span
            className={[
              "font-mono text-[13px] tracking-[0.2em]",
              service.featured ? "text-white/35" : "text-[#B6B0A4]",
            ].join(" ")}
          >
            {service.number}
          </span>
        </div>

        {/* Main content */}
        <div className="mt-6">
          <p
            className={[
              "text-[9px] font-semibold tracking-[0.22em]",
              service.featured ? "text-[#D5B98B]" : "text-[#A1845C]",
            ].join(" ")}
          >
            {service.tag}
          </p>

          <h3
            className={[
              "mt-3 max-w-[480px] font-editorial font-medium leading-[1.15] tracking-[-0.035em]",
              service.featured
                ? "text-[30px] sm:text-[36px] lg:text-[43px]"
                : "text-[25px] sm:text-[27px] lg:text-[29px]",
              service.featured ? "text-white" : "text-[#273129]",
            ].join(" ")}
          >
            {service.title}
          </h3>

          <p
            className={[
              "mt-3 text-[12px] font-medium leading-relaxed sm:text-[13px]",
              service.featured ? "text-[#D8BD91]" : "text-[#8C775A]",
            ].join(" ")}
          >
            {service.subtitle}
          </p>

          <p
            className={[
              "mt-3 max-w-[480px] text-[12px] leading-[1.85] sm:text-[13px]",
              service.featured ? "text-white/60 lg:text-[14px]" : "text-[#777B73]",
            ].join(" ")}
          >
            {service.description}
          </p>
        </div>

        {/* Features */}
        <ul className="mt-5 space-y-3">
          {service.points.map((point, pointIndex) => (
            <li
              key={point}
              className="flex items-start gap-3"
              style={{ animationDelay: `${index * 120 + pointIndex * 70}ms` }}
            >
              <CheckCircle2
                size={15}
                strokeWidth={1.8}
                className={[
                  "mt-[3px] shrink-0",
                  service.featured ? "text-[#D5B98B]" : "text-[#A18B68]",
                ].join(" ")}
              />

              <span
                className={[
                  "text-[11px] leading-[1.7] sm:text-[12px]",
                  service.featured ? "text-white/75" : "text-[#666D65]",
                ].join(" ")}
              >
                {point}
              </span>
            </li>
          ))}
        </ul>

        {/* Explore link */}
        {/* <a
          href="#contact"
          className={[
            "mt-auto flex w-fit items-center gap-2 pt-6 text-[10px] font-semibold tracking-[0.13em] transition-all duration-300 group/link",
            service.featured
              ? "text-[#D8BD91]"
              : "text-[#465449]",
          ].join(" ")}
        >
          EXPLORE SERVICE

          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
          />
        </a> */}
      </div>

      {/* Animated bottom border */}
      <div
        className={[
          "absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-700 ease-out group-hover:w-full",
          service.featured ? "bg-[#D1B486]" : "bg-[#B18C5B]",
        ].join(" ")}
      />
    </article>
  );
}

export default function RecoveryServices() {
  return (
    <section
      id="services"
      className="recovery-section relative isolate overflow-hidden bg-[#F6F4EF] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-[-180px] top-[12%] h-[400px] w-[400px] rounded-full bg-[#D9CBB0]/15 blur-[120px]" />

      <div className="pointer-events-none absolute bottom-[10%] right-[-180px] h-[400px] w-[400px] rounded-full bg-[#AAB5A3]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1240px]">

        {/* Section heading */}
        <div className="recovery-reveal mx-auto mb-14 max-w-[790px] text-center sm:mb-16 lg:mb-[76px]">
          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-9 bg-[#B18C5B]" />

            <span className="text-[10px] font-semibold tracking-[0.26em] text-[#927750]">
              OUR SERVICES
            </span>

            <span className="h-px w-9 bg-[#B18C5B]" />
          </div>

          <h2 className="font-editorial text-[37px] font-medium leading-[1.12] tracking-[-0.045em] text-[#252E27] sm:text-[50px] lg:text-[64px]">
            Complete collections.
            <br />
            <span className="text-[#9A805D]">
              One coordinated approach.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[620px] text-[13px] leading-[1.95] text-[#74786F] sm:text-[15px]">
            From intelligent allocation to borrower engagement and payment
            realization, RecoveryX brings every stage of collections together
            through a structured, measurable and compliance-conscious approach.
          </p>
        </div>

        {/* Precisely positioned services grid */}
        <div className="recovery-grid grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">

          {services.map((service, index) => {
            const positionClasses = [
              // Featured: left side, two rows
              "md:col-span-2 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:row-span-2",

              // Top right
              "md:col-span-1 lg:col-span-5 lg:col-start-8 lg:row-start-1",

              // Middle right
              "md:col-span-1 lg:col-span-5 lg:col-start-8 lg:row-start-2",

              // Bottom left
              "md:col-span-1 lg:col-span-6 lg:col-start-1 lg:row-start-3",

              // Bottom right
              "md:col-span-1 lg:col-span-6 lg:col-start-7 lg:row-start-3",
            ];

            return (
              <div
                key={service.number}
                className={[
                  "recovery-reveal min-w-0",
                  positionClasses[index],
                ].join(" ")}
                style={{ animationDelay: `${index * 110}ms` }}
              >
                <ServiceCard service={service} index={index} />
              </div>
            );
          })}
        </div>

        {/* RecoveryX advantage panel */}
        <div className="recovery-reveal recovery-advantage relative mt-6 overflow-hidden rounded-[26px] bg-[#222D25] px-6 py-10 text-white sm:px-9 sm:py-12 lg:mt-7 lg:px-12 lg:py-14">

          {/* Decorative circles */}
          <div className="pointer-events-none absolute -right-24 -top-36 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />

          <div className="pointer-events-none absolute -right-8 -top-24 h-[290px] w-[290px] rounded-full border border-white/[0.08]" />

          <div className="advantage-glow pointer-events-none absolute right-[10%] top-0 h-[220px] w-[220px] rounded-full bg-[#B18C5B]/15 blur-[80px]" />

          <div className="relative z-10 grid gap-10 lg:grid-cols-[0.85fr_1.4fr] lg:gap-16">

            {/* Left content */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2">
                <Workflow size={14} className="text-[#D4B98E]" />

                <span className="text-[9px] font-semibold tracking-[0.18em] text-[#D4B98E]">
                  THE RECOVERYX ADVANTAGE
                </span>
              </div>

              <h3 className="max-w-[390px] font-editorial text-[34px] font-medium leading-[1.13] tracking-[-0.04em] sm:text-[42px] lg:text-[46px]">
                One system.
                <br />
                <span className="text-[#D2B68A]">
                  Every recovery channel.
                </span>
              </h3>

              <p className="mt-5 max-w-[370px] text-[12px] leading-[1.95] text-white/55 sm:text-[13px]">
                A unified collections operating model across Digital,
                Tele-calling and Field Recovery, with planned allocation,
                coordinated borrower engagement and measurable recovery
                outcomes.
              </p>
            </div>

            {/* Right advantages */}
            <div className="grid grid-cols-1 gap-x-8 sm:grid-cols-2 sm:gap-y-9">
              {advantages.map((item, index) => {
                const AdvantageIcon = item.Icon;

                return (
                  <div
                    key={item.title}
                    className="advantage-item group flex gap-4 border-b border-white/10 py-4 first:pt-0 sm:border-b-0 sm:py-0"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] border border-white/10 bg-white/[0.05] transition-all duration-300 group-hover:border-[#D4B98E]/40 group-hover:bg-[#D4B98E]/10">
                      <AdvantageIcon
                        size={18}
                        strokeWidth={1.6}
                        className="text-[#D4B98E] transition-transform duration-300 group-hover:scale-110"
                      />
                    </div>

                    <div>
                      <h4 className="text-[13px] font-medium text-white/90">
                        {item.title}
                      </h4>

                      <p className="mt-1.5 max-w-[220px] text-[11px] leading-[1.8] text-white/45">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Closing statement */}
        {/* <div className="recovery-reveal mt-12 flex flex-col items-center justify-center gap-5 text-center sm:mt-14">

          <p className="font-editorial text-[19px] italic text-[#686E64] sm:text-[23px]">
            Collections built on discipline, dignity and delivery.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {[
              "Compliance-led execution",
              "Respectful borrower experience",
              "Measurable recovery outcomes",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-[#B18C5B]" />

                <span className="text-[9px] font-semibold tracking-[0.1em] text-[#85877E]">
                  {item.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </div> */}
      </div>

      <style jsx>{`
        /* Desktop grid: exact placement */
        .recovery-grid {
          grid-auto-rows: minmax(320px, auto);
        }

        .recovery-card {
          min-height: 100%;
          transform: translateZ(0);
        }

        /* Entrance animations */
        .recovery-reveal {
          opacity: 0;
          animation: recoveryFadeUp 0.8s cubic-bezier(0.2, 0.65, 0.3, 1) forwards;
        }

        @keyframes recoveryFadeUp {
          from {
            opacity: 0;
            transform: translate3d(0, 24px, 0);
          }

          to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
          }
        }

        /* Soft ambient movement */
        .featured-glow {
          animation: glowFloat 8s ease-in-out infinite alternate;
        }

        .advantage-glow {
          animation: glowFloat 10s ease-in-out infinite alternate-reverse;
        }

        @keyframes glowFloat {
          from {
            transform: translate3d(0, 0, 0) scale(0.95);
            opacity: 0.65;
          }

          to {
            transform: translate3d(-18px, 16px, 0) scale(1.12);
            opacity: 1;
          }
        }

        /* Tablet */
        @media (max-width: 1023px) {
          .recovery-grid {
            grid-auto-rows: auto;
          }

          .recovery-card {
            min-height: 390px;
          }
        }

        /* Mobile */
        @media (max-width: 767px) {
          .recovery-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
          }

          .recovery-card {
            min-height: 0;
            border-radius: 19px;
          }

          .recovery-advantage {
            border-radius: 21px;
          }
        }

        /* Reduced motion accessibility */
        @media (prefers-reduced-motion: reduce) {
          .recovery-reveal {
            opacity: 1;
            animation: none;
          }

          .featured-glow,
          .advantage-glow {
            animation: none;
          }

          .recovery-card,
          .recovery-card *,
          .advantage-item,
          .advantage-item * {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
