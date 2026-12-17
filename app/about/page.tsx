
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  ChartNoAxesCombined,
  ClipboardCheck,
  Handshake,
  HeartHandshake,
  MapPin,
  Network,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";

import "./about.css";

const principles = [
  {
    number: "01",
    icon: Target,
    title: "Purposeful execution",
    description:
      "Every portfolio deserves a clear strategy. We organise accounts by stage, priority and recovery requirements before action begins.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Respectful engagement",
    description:
      "We believe effective recovery starts with listening. Borrower interactions should remain professional, courteous and within agreed guidelines.",
  },
  {
    number: "03",
    icon: Network,
    title: "Connected operations",
    description:
      "Tele-calling, field engagement and enforcement coordination work together through a structured recovery process.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Transparent reporting",
    description:
      "Documented case updates, call outcomes and field visit reports help lenders understand progress and make informed decisions.",
  },
];

const journey = [
  {
    number: "01",
    title: "Understand",
    description:
      "We understand the portfolio, lender expectations, account stages and the operating guidelines for the assignment.",
  },
  {
    number: "02",
    title: "Strategise",
    description:
      "Accounts are organised and prioritised to align the right recovery approach with each case.",
  },
  {
    number: "03",
    title: "Engage",
    description:
      "Our recovery operations coordinate tele-calling, digital follow-ups and field engagement as required.",
  },
  {
    number: "04",
    title: "Report",
    description:
      "Progress is documented through case notes, collection updates and field visit reporting.",
  },
];

const commitments = [
  "Professional and respectful borrower communication",
  "Work aligned with applicable directions and lender policies",
  "Confidential handling of borrower and portfolio information",
  "Documented calls, case notes and field visit records",
  "Identified field personnel with lender authorisation",
  "Clear collection acknowledgement and reporting",
];

export default function AboutPage() {
  return (
    <main className="about-page">
      {/* HERO */}
      <section className="about-hero">
        <div className="about-orb about-orb-one" />
        <div className="about-orb about-orb-two" />
        <div className="about-grid-pattern" />

        <div className="about-container about-hero-inner">
          <div className="about-hero-copy">
            <div className="about-eyebrow about-eyebrow-light">
              <span className="eyebrow-line" />
              THE PEOPLE BEHIND RECOVERYX
            </div>

            <h1>
              Recovery is more than a process.
              <span> It is a responsibility.</span>
            </h1>

            <p className="about-hero-description">
              We are RecoveryX — a recovery and enforcement partner
              supporting lenders through structured operations,
              professional engagement and transparent execution.
            </p>

            <div className="about-hero-actions">
              <Link href="/empanelment#contact" className="about-button about-button-gold">
                Partner with us
                <ArrowUpRight size={18} />
              </Link>

              <Link href="/services" className="about-text-link">
                Explore our services
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="about-hero-visual">
            <div className="hero-visual-glow" />

            <div className="hero-visual-card">
              <div className="visual-card-top">
                <span className="visual-card-label">OUR APPROACH</span>
                <span className="visual-card-dot" />
              </div>

              <div className="visual-x-mark">X</div>

              <div className="visual-card-brand">
                <span>Recovery</span>
                <span className="gold-text">X</span>
              </div>

              <p className="visual-card-caption">
                A more structured approach to recovery.
              </p>

              <div className="visual-card-divider" />

              <div className="visual-card-bottom">
                <span>TRUST</span>
                <span>TRANSPARENCY</span>
                <span>EXECUTION</span>
              </div>
            </div>

            <div className="floating-note floating-note-top">
              <ShieldCheck size={18} />
              <span>Compliance-led approach</span>
            </div>

            <div className="floating-note floating-note-bottom">
              <ClipboardCheck size={18} />
              <span>Documented operations</span>
            </div>
          </div>
        </div>

        <div className="about-container hero-bottom">
          <span>01 / ABOUT RECOVERYX</span>
          <span className="hero-scroll">
            DISCOVER OUR STORY <ArrowDown size={14} />
          </span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="about-intro about-section" id="our-story">
        <div className="about-container intro-grid">
          <div className="intro-heading">
            <div className="about-eyebrow">
              <span className="eyebrow-line" />
              WHO WE ARE
            </div>

            <h2>
              Built around
              <span className="gradient-text"> responsible recovery.</span>
            </h2>
          </div>

          <div className="intro-content">
            <p className="intro-lead">
              RecoveryX is a Recovery &amp; Enforcement Agency
              working as a collections partner for banks,
              NBFCs and fintechs.
            </p>

            <p>
              We support secured and unsecured portfolios through
              tele-calling, field recovery and enforcement coordination.
              Our approach brings people, processes and reporting
              together so that every assignment has a clear direction.
            </p>

            <p>
              We believe recovery operations should be organised,
              accountable and respectful. That belief shapes how
              we engage borrowers, coordinate with lenders and
              document our work.
            </p>

            <Link href="/services" className="about-inline-link">
              Discover what we do <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="about-purpose">
        <div className="about-container purpose-grid">
          <div className="purpose-main">
            <div className="about-eyebrow about-eyebrow-light">
              <span className="eyebrow-line" />
              OUR PURPOSE
            </div>

            <h2>
              Bringing clarity to collections.
              <span> Confidence to every interaction.</span>
            </h2>

            <p>
              Our purpose is to help lenders manage recovery assignments
              with a consistent operating approach — connecting
              strategy, borrower engagement, field activity and
              reporting.
            </p>
          </div>

          <div className="purpose-side">
            <div className="purpose-side-line" />
            {/* <span className="purpose-side-number">05+</span> */}
            <h3> Hands-on BFSI experience</h3>
            <p>
              Leadership experience across collections, recovery
              and enforcement operations.
            </p>
            <span className="purpose-side-footnote">
              EXPERIENCE OF LEADERSHIP
            </span>
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="about-pillars about-section">
        <div className="about-container">
          <div className="section-heading-row">
            <div>
              <div className="about-eyebrow">
                <span className="eyebrow-line" />
                THE RECOVERYX PHILOSOPHY
              </div>

              <h2>
                Three elements.
                <span className="gradient-text"> One connected approach.</span>
              </h2>
            </div>

            <p className="section-heading-description">
              Strong recovery operations depend on the right people,
              disciplined processes and a presence that understands
              the assignment.
            </p>
          </div>

          <div className="pillar-grid">
            <article className="pillar-card pillar-card-featured">
              <div className="pillar-number"> PEOPLE</div>
              <div className="pillar-icon">
                <Users size={25} />
              </div>
              <h3>People</h3>
              <p>
                Professional teams who understand the importance
                of clear communication, borrower dignity and
                responsible engagement.
              </p>
              <span className="pillar-bottom-label">
                PROFESSIONAL ENGAGEMENT
              </span>
            </article>

            <article className="pillar-card">
              <div className="pillar-number"> PROCESS</div>
              <div className="pillar-icon">
                <Network size={25} />
              </div>
              <h3>Process</h3>
              <p>
                Structured allocation, prioritisation, follow-ups
                and reporting that bring consistency to every
                recovery assignment.
              </p>
              <span className="pillar-bottom-label">
                DISCIPLINED EXECUTION
              </span>
            </article>

            <article className="pillar-card">
              <div className="pillar-number"> PRESENCE</div>
              <div className="pillar-icon">
                <MapPin size={25} />
              </div>
              <h3>Presence</h3>
              <p>
                Local operational presence supported by coordinated
                tele-calling and field engagement across assigned
                portfolios.
              </p>
              <span className="pillar-bottom-label">
                ON-GROUND COORDINATION
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="about-principles about-section">
        <div className="about-container">
          <div className="principles-heading">
            <div className="about-eyebrow about-eyebrow-light">
              <span className="eyebrow-line" />
              WHAT GUIDES US
            </div>

            <h2>
              The principles behind
              <span> every assignment.</span>
            </h2>

            <p>
              Our work is guided by a few fundamentals that shape
              the way we plan, engage and report.
            </p>
          </div>

          <div className="principles-list">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <article className="principle-row" key={item.number}>
                  <span className="principle-number">{item.number}</span>

                  <div className="principle-icon">
                    <Icon size={23} />
                  </div>

                  <div className="principle-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>

                  <ArrowUpRight className="principle-arrow" size={21} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW WE WORK */}
      <section className="about-journey about-section">
        <div className="about-container">
          <div className="journey-heading">
            <div className="about-eyebrow">
              <span className="eyebrow-line" />
              HOW WE WORK
            </div>

            <h2>
              From portfolio to
              <span className="gradient-text"> progress.</span>
            </h2>

            <p>
              A clear operating journey helps every stakeholder
              understand what happens next.
            </p>
          </div>

          <div className="journey-grid">
            {journey.map((step, index) => (
              <article className="journey-step" key={step.number}>
                <div className="journey-step-top">
                  <span>{step.number}</span>
                  {index !== journey.length - 1 && (
                    <div className="journey-connector" />
                  )}
                </div>

                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="about-presence">
        <div className="about-container presence-grid">
          <div className="presence-copy">
            <div className="about-eyebrow about-eyebrow-light">
              <span className="eyebrow-line" />
              OUR OPERATIONAL PRESENCE
            </div>

            <h2>
              Local understanding.
              <span> Connected execution.</span>
            </h2>

            <p>
              With offices in Thane and Khopoli, RecoveryX supports
              operational coverage across the Mumbai Metropolitan
              Region and the Raigad belt.
            </p>

            <Link href="/empanelment#contact" className="about-button about-button-outline">
              Discuss your requirements
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* <div className="presence-locations">
            <div className="location-card">
              <div className="location-card-icon">
                <Building2 size={22} />
              </div>
              <div>
                <span>01 / OFFICE LOCATION</span>
                <h3>Thane</h3>
                <p>Mumbai Metropolitan Region</p>
              </div>
              <MapPin className="location-pin" size={20} />
            </div>

            <div className="location-card">
              <div className="location-card-icon">
                <Building2 size={22} />
              </div>
              <div>
                <span>02 / OFFICE LOCATION</span>
                <h3>Khopoli</h3>
                <p>Raigad belt</p>
              </div>
              <MapPin className="location-pin" size={20} />
            </div>

            <div className="presence-note">
              <BadgeCheck size={19} />
              <p>
                Operational coverage is coordinated according
                to the lender’s assignment and requirements.
              </p>
            </div>
          </div> */}
        </div>
      </section>

      {/* TRUST */}
      <section className="about-trust about-section">
        <div className="about-container trust-grid">
          <div className="trust-heading">
            <div className="about-eyebrow">
              <span className="eyebrow-line" />
              OUR COMMITMENT
            </div>

            <h2>
              Recovery with
              <span className="gradient-text"> responsibility.</span>
            </h2>

            <p>
              Trust is earned through conduct, consistency
              and accountability. These commitments guide
              the way we work.
            </p>
          </div>

          <div className="trust-checklist">
            {commitments.map((commitment, index) => (
              <div className="trust-item" key={commitment}>
                <span className="trust-check">
                  <ShieldCheck size={17} />
                </span>
                <p>{commitment}</p>
                <span className="trust-item-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="about-final">
        <div className="about-final-glow" />

        <div className="about-container about-final-inner">
          <div className="about-eyebrow about-eyebrow-light">
            <span className="eyebrow-line" />
            LET'S BUILD A BETTER RECOVERY PROCESS
          </div>

          <h2>
            Looking for a recovery partner
            <span> built on trust?</span>
          </h2>

          <p>
            Let’s understand your portfolio requirements
            and explore how RecoveryX can support your
            recovery operations.
          </p>

          <Link href="/empanelment#contact" className="about-button about-button-gold">
            Start a conversation
            <ArrowUpRight size={19} />
          </Link>

          <div className="about-final-footer">
            <span>RECOVERYX</span>
            <span>TRUST · TRANSPARENT · TENACIOUS</span>
          </div>
        </div>
      </section>
    </main>
  );
}
