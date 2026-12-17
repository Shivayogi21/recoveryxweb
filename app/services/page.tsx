// import type { Metadata } from "next";
// import Link from "next/link";
// import "./services.css";

// export const metadata: Metadata = {
//   title: "Recovery Services | RecoveryX",
//   description:
//     "Explore RecoveryX tele-calling, field recovery, enforcement coordination, settlement support and daily MIS reporting for secured and unsecured lending portfolios.",
// };

// const services = [
//   {
//     number: "01",
//     eyebrow: "CONVERSATION · EARLY & MID BUCKETS",
//     title: "Tele-calling recovery",
//     description:
//       "Structured borrower communication that brings clarity to overdue accounts. Our calling teams support soft collections, early-bucket follow-up and promise-to-pay tracking.",
//     points: [
//       "Soft collection and payment reminders",
//       "Early-bucket and overdue follow-up",
//       "Borrower conversations in their language",
//       "Promise-to-pay capture and follow-up",
//       "Call outcomes and case-wise updates",
//     ],
//     visual: "calls",
//     visualLabel: "A considered conversation",
//   },
//   {
//     number: "02",
//     eyebrow: "ON-GROUND · VERIFIED ENGAGEMENT",
//     title: "Physical recovery",
//     description:
//       "Professional field engagement for accounts that need an on-ground response. Visits are assigned, carried out and documented in line with lender instructions.",
//     points: [
//       "Field visits and borrower engagement",
//       "Address verification",
//       "Skip tracing where authorised",
//       "Visit notes and outcome reporting",
//       "Daily task and field-status updates",
//     ],
//     visual: "field",
//     visualLabel: "Presence with accountability",
//   },
//   {
//     number: "03",
//     eyebrow: "SECURED PORTFOLIOS · AUTHORISED SUPPORT",
//     title: "Enforcement support",
//     description:
//       "Coordination support for secured-loan recovery and enforcement workflows, strictly within the lender’s authorisation and applicable law.",
//     points: [
//       "Coordination for authorised cases",
//       "Support for secured-loan workflows",
//       "Documentation and status coordination",
//       "Updates to the authorised lender team",
//       "Action only within approved instructions",
//     ],
//     visual: "enforcement",
//     visualLabel: "Process-led coordination",
//   },
//   {
//     number: "04",
//     eyebrow: "RESOLUTION · LENDER-APPROVED TERMS",
//     title: "Settlement support",
//     description:
//       "Structured settlement conversations for eligible accounts, with every discussion kept within the terms and approval framework set by the lender.",
//     points: [
//       "Settlement and OTS discussions",
//       "Communication of approved options",
//       "Borrower response and intent capture",
//       "Follow-up on agreed next steps",
//       "Case status and resolution updates",
//     ],
//     visual: "settlement",
//     visualLabel: "A clear path to resolution",
//   },
//   {
//     number: "05",
//     eyebrow: "VISIBILITY · CASE-WISE CONTROL",
//     title: "Daily MIS reporting",
//     description:
//       "A clear view of work completed and what needs attention next. Reporting can be aligned to each lender’s preferred format and operating requirements.",
//     points: [
//       "Daily MIS and case-wise updates",
//       "Contact attempts and call outcomes",
//       "Promise-to-pay tracking",
//       "Collections and field-visit status",
//       "Pending actions and closure updates",
//     ],
//     visual: "reporting",
//     visualLabel: "Clarity in every update",
//   },
// ];

// const securedLoans = [
//   "Home and home improvement loans",
//   "Loan against property",
//   "Plot and construction loans",
//   "Car and two-wheeler loans",
//   "Commercial vehicle loans",
//   "Tractor and farm equipment loans",
//   "Construction equipment and machinery loans",
//   "Gold loans",
//   "Secured MSME and business loans",
//   "Loan against securities, FD or insurance",
// ];

// const unsecuredLoans = [
//   "Personal loans",
//   "Credit cards",
//   "BNPL and pay-later products",
//   "Consumer durable and EMI card loans",
//   "Digital and instant app-based loans",
//   "Unsecured business and MSME loans",
//   "Education loans",
//   "Salary advance and overdraft",
//   "Microfinance and group loans",
// ];

// const stages = [
//   {
//     bucket: "PRE-DUE",
//     range: "Before due date",
//     title: "Proactive reminders",
//     text: "Friendly reminders and payment follow-up ahead of the due date.",
//   },
//   {
//     bucket: "BUCKET 1 · SMA-0",
//     range: "1–30 days",
//     title: "Early resolution",
//     text: "Soft collections through tele-calling and structured follow-up.",
//   },
//   {
//     bucket: "BUCKET 2 · SMA-1",
//     range: "31–60 days",
//     title: "Focused engagement",
//     text: "Intensive calling, notices and first field visits as instructed.",
//   },
//   {
//     bucket: "BUCKET 3 · SMA-2",
//     range: "61–90 days",
//     title: "Field-led recovery",
//     text: "Field recovery and resolution plans to help prevent NPA.",
//   },
//   {
//     bucket: "NPA · BUCKET 4+",
//     range: "90+ days",
//     title: "Advanced resolution",
//     text: "Field recovery, settlements and authorised enforcement support.",
//   },
//   {
//     bucket: "WRITTEN-OFF",
//     range: "Legacy accounts",
//     title: "Legacy portfolio support",
//     text: "Skip tracing and recovery activity on legacy accounts, where assigned.",
//   },
// ];

// const principles = [
//   {
//     number: "01",
//     title: "Respectful communication",
//     text: "Borrower conversations are expected to remain professional, courteous and within applicable conduct requirements.",
//   },
//   {
//     number: "02",
//     title: "Authorised engagement",
//     text: "Field activity and enforcement coordination follow the lender’s instructions and applicable law.",
//   },
//   {
//     number: "03",
//     title: "Documented activity",
//     text: "Case notes, contact outcomes and visit records support review, follow-up and audit requirements.",
//   },
//   {
//     number: "04",
//     title: "Confidential handling",
//     text: "Borrower and portfolio information is handled for assigned work and in line with agreed data requirements.",
//   },
// ];

// function ArrowUpRight() {
//   return <span aria-hidden="true" className="rx-arrow">↗</span>;
// }

// function ServiceVisual({ type, label }: { type: string; label: string }) {
//   return (
//     <div className={`rx-visual rx-visual--${type}`} aria-label={label} role="img">
//       <div className="rx-visual-orbit rx-visual-orbit--one" />
//       <div className="rx-visual-orbit rx-visual-orbit--two" />
//       <div className="rx-visual-panel">
//         <span className="rx-visual-kicker">RECOVERYX / FIELD NOTES</span>
//         <span className="rx-visual-mark">{type === "calls" ? "01" : type === "field" ? "02" : type === "enforcement" ? "03" : type === "settlement" ? "04" : "05"}</span>
//         <span className="rx-visual-caption">{label}</span>
//         <span className="rx-visual-line" />
//         <span className="rx-visual-small">TRUST · TRANSPARENT · TENACIOUS</span>
//       </div>
//     </div>
//   );
// }

// export default function ServicesPage() {
//   return (
//     <main className="rx-services">
//       <section className="rx-hero">
//         <div className="rx-shell">
//           <div className="rx-breadcrumb">
//             <Link href="/">HOME</Link><span>/</span><span>SERVICES</span>
//           </div>
//           <div className="rx-hero-grid">
//             <div className="rx-hero-copy">
//               <p className="rx-kicker rx-kicker--light"><span /> OUR CAPABILITIES</p>
//               <h1>Recovery, managed with <em>clarity.</em></h1>
//               <p className="rx-hero-lead">
//                 Connected recovery services for banks, NBFCs and fintechs.
//                 From the first borrower conversation to field engagement,
//                 resolution support and reporting — every stage has a purpose.
//               </p>
//               <div className="rx-hero-actions">
//                 <Link className="rx-button rx-button--light" href="/#contact">
//                   DISCUSS YOUR PORTFOLIO <ArrowUpRight />
//                 </Link>
//                 <a className="rx-text-link rx-text-link--light" href="#service-list">
//                   EXPLORE SERVICES <span>↓</span>
//                 </a>
//               </div>
//             </div>
//             <div className="rx-hero-art" aria-label="Recovery operations overview">
//               <div className="rx-art-top"><span>RECOVERYX</span><span>01 — 05</span></div>
//               <div className="rx-art-center">
//                 <span className="rx-art-ring rx-art-ring--outer" />
//                 <span className="rx-art-ring rx-art-ring--inner" />
//                 <span className="rx-art-x">X</span>
//                 <span className="rx-art-label">CONNECTED<br />RECOVERY</span>
//               </div>
//               <div className="rx-art-bottom">
//                 <span>PEOPLE</span><i /> <span>PROCESS</span><i /> <span>PRESENCE</span>
//               </div>
//               <span className="rx-art-index">A PARTNER FOR EVERY STAGE</span>
//             </div>
//           </div>
//           <div className="rx-hero-foot">
//             <span>01 / SERVICE OVERVIEW</span>
//             <span>SECURED & UNSECURED PORTFOLIOS</span>
//             <a href="#service-list">SCROLL TO EXPLORE ↓</a>
//           </div>
//         </div>
//       </section>

//       <section className="rx-intro rx-section">
//         <div className="rx-shell rx-intro-grid">
//           <p className="rx-kicker"><span /> THE RECOVERYX APPROACH</p>
//           <div>
//             <h2>One coordinated team.<br /><em>Five connected capabilities.</em></h2>
//             <p className="rx-section-lead">
//               Recovery requirements are different at every stage. Our services
//               can be engaged individually or brought together around your
//               portfolio, with activity and updates aligned to your instructions.
//             </p>
//           </div>
//         </div>
//         <div className="rx-shell rx-stat-strip">
//           <div><strong>01</strong><span>Understand<br />the portfolio</span></div>
//           <div><strong>02</strong><span>Engage through<br />the right channel</span></div>
//           <div><strong>03</strong><span>Record every<br />meaningful outcome</span></div>
//           <div><strong>04</strong><span>Report with<br />clarity</span></div>
//         </div>
//       </section>

//       <section className="rx-service-section rx-section" id="service-list">
//         <div className="rx-shell">
//           <div className="rx-section-heading">
//             <div>
//               <p className="rx-kicker"><span /> WHAT WE DO</p>
//               <h2>Services designed<br />around <em>real recovery work.</em></h2>
//             </div>
//             <p className="rx-section-lead">
//               A practical combination of communication, on-ground execution,
//               resolution coordination and transparent reporting.
//             </p>
//           </div>

//           <div className="rx-service-list">
//             {services.map((service) => (
//               <article className="rx-service-row" key={service.number}>
//                 <div className="rx-service-meta">
//                   <span className="rx-service-number">{service.number}</span>
//                   <span className="rx-service-eyebrow">{service.eyebrow}</span>
//                 </div>
//                 <div className="rx-service-main">
//                   <h3>{service.title}</h3>
//                   <p className="rx-service-description">{service.description}</p>
//                   <ul className="rx-service-points">
//                     {service.points.map((point) => (
//                       <li key={point}><span>✳</span>{point}</li>
//                     ))}
//                   </ul>
//                   <Link className="rx-inline-link" href="/#contact">
//                     DISCUSS THIS SERVICE <ArrowUpRight />
//                   </Link>
//                 </div>
//                 <ServiceVisual type={service.visual} label={service.visualLabel} />
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="rx-portfolio rx-section" id="portfolios">
//         <div className="rx-shell">
//           <div className="rx-section-heading rx-section-heading--light">
//             <div>
//               <p className="rx-kicker rx-kicker--light"><span /> PORTFOLIO COVERAGE</p>
//               <h2>Support across<br /><em>loan categories.</em></h2>
//             </div>
//             <p className="rx-section-lead">
//               RecoveryX supports secured and unsecured lending portfolios
//               across a range of retail, vehicle, property and business products.
//             </p>
//           </div>
//           <div className="rx-loan-grid">
//             <article className="rx-loan-card">
//               <div className="rx-loan-card-head"><span>01 / ASSET-BACKED</span><span>SECURED</span></div>
//               <h3>Secured loans</h3>
//               <p>Portfolio support for loans backed by property, vehicles, gold and other eligible security.</p>
//               <ul>{securedLoans.map((loan) => <li key={loan}>{loan}</li>)}</ul>
//             </article>
//             <article className="rx-loan-card rx-loan-card--accent">
//               <div className="rx-loan-card-head"><span>02 / CREDIT-LED</span><span>UNSECURED</span></div>
//               <h3>Unsecured loans</h3>
//               <p>Structured follow-up across personal, consumer, digital and business credit products.</p>
//               <ul>{unsecuredLoans.map((loan) => <li key={loan}>{loan}</li>)}</ul>
//             </article>
//           </div>
//           <p className="rx-disclaimer">Portfolio acceptance, allocation and activity are subject to lender mandate, operational capability and applicable requirements.</p>
//         </div>
//       </section>

//       <section className="rx-stages rx-section" id="stages">
//         <div className="rx-shell">
//           <div className="rx-section-heading">
//             <div>
//               <p className="rx-kicker"><span /> DELINQUENCY STAGES</p>
//               <h2>The right attention<br /><em>at every stage.</em></h2>
//             </div>
//             <p className="rx-section-lead">
//               Portfolio stage helps determine the appropriate mix of calling,
//               field engagement and resolution support, as directed by the lender.
//             </p>
//           </div>
//           <div className="rx-stage-grid">
//             {stages.map((stage, index) => (
//               <article className="rx-stage" key={stage.bucket}>
//                 <div className="rx-stage-top"><span>0{index + 1}</span><span>{stage.range}</span></div>
//                 <p className="rx-stage-bucket">{stage.bucket}</p>
//                 <h3>{stage.title}</h3>
//                 <p className="rx-stage-text">{stage.text}</p>
//                 <span className="rx-stage-rule" />
//               </article>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="rx-workflow rx-section">
//         <div className="rx-shell rx-workflow-grid">
//           <div className="rx-workflow-intro">
//             <p className="rx-kicker rx-kicker--light"><span /> HOW WE WORK</p>
//             <h2>A clear process.<br /><em>A documented trail.</em></h2>
//             <p>
//               Work is organised around a defined sequence, with case progress
//               and next steps communicated to the lender.
//             </p>
//             <Link className="rx-button rx-button--outline" href="/#contact">
//               START A CONVERSATION <ArrowUpRight />
//             </Link>
//           </div>
//           <ol className="rx-process">
//             <li><span>01</span><div><h3>Allocation</h3><p>Portfolio is received and cases are segmented by bucket, priority and lender instructions.</p></div></li>
//             <li><span>02</span><div><h3>Engagement</h3><p>Courteous calls and authorised field visits are carried out through the appropriate channel.</p></div></li>
//             <li><span>03</span><div><h3>Resolution</h3><p>Payment follow-up, settlement discussions or enforcement coordination proceed within approved terms.</p></div></li>
//             <li><span>04</span><div><h3>Reporting</h3><p>Case notes, contact outcomes, field updates and closure status are shared in agreed formats.</p></div></li>
//           </ol>
//         </div>
//       </section>

//       <section className="rx-ethics rx-section" id="responsible-practice">
//         <div className="rx-shell">
//           <div className="rx-section-heading">
//             <div>
//               <p className="rx-kicker"><span /> RESPONSIBLE PRACTICE</p>
//               <h2>Professional recovery.<br /><em>Without compromise.</em></h2>
//             </div>
//             <p className="rx-section-lead">
//               Responsible conduct is central to protecting borrowers, lenders
//               and the reputation of every organisation involved.
//             </p>
//           </div>
//           <div className="rx-principles">
//             {principles.map((principle) => (
//               <article key={principle.number}>
//                 <span>{principle.number}</span>
//                 <div><h3>{principle.title}</h3><p>{principle.text}</p></div>
//                 <b aria-hidden="true">↗</b>
//               </article>
//             ))}
//           </div>
//           <p className="rx-compliance-note">
//             All recovery activity is subject to applicable law, relevant directions,
//             the lender’s code of conduct and the specific authorisation for each case.
//           </p>
//         </div>
//       </section>

//       <section className="rx-cta">
//         <div className="rx-shell rx-cta-inner">
//           <div>
//             <p className="rx-kicker rx-kicker--light"><span /> LET’S WORK TOGETHER</p>
//             <h2>Let’s discuss what<br /><em>your portfolio needs.</em></h2>
//             <p>Tell us about your lending portfolio, geography and recovery requirements.</p>
//           </div>
//           <div className="rx-cta-action">
//             <Link className="rx-button rx-button--light" href="/#contact">
//               REQUEST EMPANELMENT <ArrowUpRight />
//             </Link>
//             <span>RECOVERYX · TRUST / TRANSPARENT / TENACIOUS</span>
//           </div>
//         </div>
//       </section>
//     </main>
//   );
// }
import type { Metadata } from "next";
import Link from "next/link";
import "./services.css";

export const metadata: Metadata = {
  title: "Recovery Services | RecoveryX",
  description:
    "Explore RecoveryX tele-calling, field recovery, enforcement coordination, settlement support and daily MIS reporting for secured and unsecured lending portfolios.",
};

const services = [
  {
    number: "01",
    eyebrow: "CONVERSATION · EARLY & MID BUCKETS",
    title: "Tele-calling recovery",
    description:
      "Structured borrower communication that brings clarity to overdue accounts. Our calling teams support soft collections, early-bucket follow-up and promise-to-pay tracking.",
    points: [
      "Soft collection and payment reminders",
      "Early-bucket and overdue follow-up",
      "Borrower conversations in their language",
      "Promise-to-pay capture and follow-up",
      "Call outcomes and case-wise updates",
    ],
    visual: "calls",
    visualLabel: "A considered conversation",
  },
  {
    number: "02",
    eyebrow: "ON-GROUND · VERIFIED ENGAGEMENT",
    title: "Physical recovery",
    description:
      "Professional field engagement for accounts that need an on-ground response. Visits are assigned, carried out and documented in line with lender instructions.",
    points: [
      "Field visits and borrower engagement",
      "Address verification",
      "Skip tracing where authorised",
      "Visit notes and outcome reporting",
      "Daily task and field-status updates",
    ],
    visual: "field",
    visualLabel: "Presence with accountability",
  },
  {
    number: "03",
    eyebrow: "SECURED PORTFOLIOS · AUTHORISED SUPPORT",
    title: "Enforcement support",
    description:
      "Coordination support for secured-loan recovery and enforcement workflows, strictly within the lender’s authorisation and applicable law.",
    points: [
      "Coordination for authorised cases",
      "Support for secured-loan workflows",
      "Documentation and status coordination",
      "Updates to the authorised lender team",
      "Action only within approved instructions",
    ],
    visual: "enforcement",
    visualLabel: "Process-led coordination",
  },
  {
    number: "04",
    eyebrow: "RESOLUTION · LENDER-APPROVED TERMS",
    title: "Settlement support",
    description:
      "Structured settlement conversations for eligible accounts, with every discussion kept within the terms and approval framework set by the lender.",
    points: [
      "Settlement and OTS discussions",
      "Communication of approved options",
      "Borrower response and intent capture",
      "Follow-up on agreed next steps",
      "Case status and resolution updates",
    ],
    visual: "settlement",
    visualLabel: "A clear path to resolution",
  },
  {
    number: "05",
    eyebrow: "VISIBILITY · CASE-WISE CONTROL",
    title: "Daily MIS reporting",
    description:
      "A clear view of work completed and what needs attention next. Reporting can be aligned to each lender’s preferred format and operating requirements.",
    points: [
      "Daily MIS and case-wise updates",
      "Contact attempts and call outcomes",
      "Promise-to-pay tracking",
      "Collections and field-visit status",
      "Pending actions and closure updates",
    ],
    visual: "reporting",
    visualLabel: "Clarity in every update",
  },
];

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

const stages = [
  {
    bucket: "PRE-DUE",
    range: "Before due date",
    title: "Proactive reminders",
    text: "Friendly reminders and payment follow-up ahead of the due date.",
  },
  {
    bucket: "BUCKET 1 · SMA-0",
    range: "1–30 days",
    title: "Early resolution",
    text: "Soft collections through tele-calling and structured follow-up.",
  },
  {
    bucket: "BUCKET 2 · SMA-1",
    range: "31–60 days",
    title: "Focused engagement",
    text: "Intensive calling, notices and first field visits as instructed.",
  },
  {
    bucket: "BUCKET 3 · SMA-2",
    range: "61–90 days",
    title: "Field-led recovery",
    text: "Field recovery and resolution plans to help prevent NPA.",
  },
  {
    bucket: "NPA · BUCKET 4+",
    range: "90+ days",
    title: "Advanced resolution",
    text: "Field recovery, settlements and authorised enforcement support.",
  },
  {
    bucket: "WRITTEN-OFF",
    range: "Legacy accounts",
    title: "Legacy portfolio support",
    text: "Skip tracing and recovery activity on legacy accounts, where assigned.",
  },
];

const principles = [
  {
    number: "01",
    title: "Respectful communication",
    text: "Borrower conversations are expected to remain professional, courteous and within applicable conduct requirements.",
  },
  {
    number: "02",
    title: "Authorised engagement",
    text: "Field activity and enforcement coordination follow the lender’s instructions and applicable law.",
  },
  {
    number: "03",
    title: "Documented activity",
    text: "Case notes, contact outcomes and visit records support review, follow-up and audit requirements.",
  },
  {
    number: "04",
    title: "Confidential handling",
    text: "Borrower and portfolio information is handled for assigned work and in line with agreed data requirements.",
  },
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="rx-arrow">↗</span>;
}

function ServiceVisual({ type, label }: { type: string; label: string }) {
  return (
    <div className={`rx-visual rx-visual--${type}`} aria-label={label} role="img">
      <div className="rx-visual-orbit rx-visual-orbit--one" />
      <div className="rx-visual-orbit rx-visual-orbit--two" />
      <div className="rx-visual-panel">
        <span className="rx-visual-kicker">RECOVERYX / FIELD NOTES</span>
        <span className="rx-visual-mark">{type === "calls" ? "01" : type === "field" ? "02" : type === "enforcement" ? "03" : type === "settlement" ? "04" : "05"}</span>
        <span className="rx-visual-caption">{label}</span>
        <span className="rx-visual-line" />
        <span className="rx-visual-small">TRUST · TRANSPARENT · TENACIOUS</span>
      </div>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <main className="rx-services">
      <section className="rx-hero">
        <div className="rx-shell">
          <div className="rx-breadcrumb">
            <Link href="/">HOME</Link><span>/</span><span>SERVICES</span>
          </div>
          <div className="rx-hero-grid">
            <div className="rx-hero-copy">
              <p className="rx-kicker rx-kicker--light"><span /> OUR CAPABILITIES</p>
              <h1>Recovery, managed with <em>clarity.</em></h1>
              <p className="rx-hero-lead">
                Connected recovery services for banks, NBFCs and fintechs.
                From the first borrower conversation to field engagement,
                resolution support and reporting — every stage has a purpose.
              </p>
              <div className="rx-hero-actions">
                <Link className="rx-button rx-button--light" href="/#contact">
                  DISCUSS YOUR PORTFOLIO <ArrowUpRight />
                </Link>
                <a className="rx-text-link rx-text-link--light" href="#service-list">
                  EXPLORE SERVICES <span>↓</span>
                </a>
              </div>
            </div>
            <div className="rx-hero-art" aria-label="Recovery operations overview">
              <div className="rx-art-top"><span>RECOVERYX</span><span>01 — 05</span></div>
              <div className="rx-art-center">
                <span className="rx-art-ring rx-art-ring--outer" />
                <span className="rx-art-ring rx-art-ring--inner" />
                <span className="rx-art-x">X</span>
                <span className="rx-art-label">CONNECTED<br />RECOVERY</span>
              </div>
              <div className="rx-art-bottom">
                <span>PEOPLE</span><i /> <span>PROCESS</span><i /> <span>PRESENCE</span>
              </div>
              <span className="rx-art-index">A PARTNER FOR EVERY STAGE</span>
            </div>
          </div>
          <div className="rx-hero-foot">
            <span>01 / SERVICE OVERVIEW</span>
            <span>SECURED & UNSECURED PORTFOLIOS</span>
            <a href="#service-list">SCROLL TO EXPLORE ↓</a>
          </div>
        </div>
      </section>

      <section className="rx-intro rx-section">
        <div className="rx-shell rx-intro-grid">
          <p className="rx-kicker"><span /> THE RECOVERYX APPROACH</p>
          <div>
            <h2>One coordinated team.<br /><em>Five connected capabilities.</em></h2>
            <p className="rx-section-lead">
              Recovery requirements are different at every stage. Our services
              can be engaged individually or brought together around your
              portfolio, with activity and updates aligned to your instructions.
            </p>
          </div>
        </div>
        <div className="rx-shell rx-stat-strip">
          <div><strong>01</strong><span>Understand<br />the portfolio</span></div>
          <div><strong>02</strong><span>Engage through<br />the right channel</span></div>
          <div><strong>03</strong><span>Record every<br />meaningful outcome</span></div>
          <div><strong>04</strong><span>Report with<br />clarity</span></div>
        </div>
      </section>

      <section className="rx-service-section rx-section" id="service-list">
        <div className="rx-shell">
          <div className="rx-section-heading">
            <div>
              <p className="rx-kicker"><span /> WHAT WE DO</p>
              <h2>Services designed<br />around <em>real recovery work.</em></h2>
            </div>
            <p className="rx-section-lead">
              A practical combination of communication, on-ground execution,
              resolution coordination and transparent reporting.
            </p>
          </div>

          <div className="rx-service-list">
            {services.map((service) => (
              <article className="rx-service-row" key={service.number}>
                <div className="rx-service-meta">
                  <span className="rx-service-number">{service.number}</span>
                  <span className="rx-service-eyebrow">{service.eyebrow}</span>
                </div>
                <div className="rx-service-main">
                  <h3>{service.title}</h3>
                  <p className="rx-service-description">{service.description}</p>
                  <ul className="rx-service-points">
                    {service.points.map((point) => (
                      <li key={point}><span>✳</span>{point}</li>
                    ))}
                  </ul>
                  <Link className="rx-inline-link" href="/#contact">
                    DISCUSS THIS SERVICE <ArrowUpRight />
                  </Link>
                </div>
                <ServiceVisual type={service.visual} label={service.visualLabel} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-portfolio rx-section" id="portfolios">
        <div className="rx-shell">
          <div className="rx-section-heading rx-section-heading--light">
            <div>
              <p className="rx-kicker rx-kicker--light"><span /> PORTFOLIO COVERAGE</p>
              <h2>Support across<br /><em>loan categories.</em></h2>
            </div>
            <p className="rx-section-lead">
              RecoveryX supports secured and unsecured lending portfolios
              across a range of retail, vehicle, property and business products.
            </p>
          </div>
          <div className="rx-loan-grid">
            <article className="rx-loan-card">
              <div className="rx-loan-card-head"><span>01 / ASSET-BACKED</span><span>SECURED</span></div>
              <h3>Secured loans</h3>
              <p>Portfolio support for loans backed by property, vehicles, gold and other eligible security.</p>
              <ul>{securedLoans.map((loan) => <li key={loan}>{loan}</li>)}</ul>
            </article>
            <article className="rx-loan-card rx-loan-card--accent">
              <div className="rx-loan-card-head"><span>02 / CREDIT-LED</span><span>UNSECURED</span></div>
              <h3>Unsecured loans</h3>
              <p>Structured follow-up across personal, consumer, digital and business credit products.</p>
              <ul>{unsecuredLoans.map((loan) => <li key={loan}>{loan}</li>)}</ul>
            </article>
          </div>
          <p className="rx-disclaimer">Portfolio acceptance, allocation and activity are subject to lender mandate, operational capability and applicable requirements.</p>
        </div>
      </section>

      <section className="rx-stages rx-section" id="stages">
        <div className="rx-shell">
          <div className="rx-section-heading">
            <div>
              <p className="rx-kicker"><span /> DELINQUENCY STAGES</p>
              <h2>The right attention<br /><em>at every stage.</em></h2>
            </div>
            <p className="rx-section-lead">
              Portfolio stage helps determine the appropriate mix of calling,
              field engagement and resolution support, as directed by the lender.
            </p>
          </div>
          <div className="rx-stage-grid">
            {stages.map((stage, index) => (
              <article className="rx-stage" key={stage.bucket}>
                <div className="rx-stage-top"><span>0{index + 1}</span><span>{stage.range}</span></div>
                <p className="rx-stage-bucket">{stage.bucket}</p>
                <h3>{stage.title}</h3>
                <p className="rx-stage-text">{stage.text}</p>
                <span className="rx-stage-rule" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rx-workflow rx-section">
        <div className="rx-shell rx-workflow-grid">
          <div className="rx-workflow-intro">
            <p className="rx-kicker rx-kicker--light"><span /> HOW WE WORK</p>
            <h2>A clear process.<br /><em>A documented trail.</em></h2>
            <p>
              Work is organised around a defined sequence, with case progress
              and next steps communicated to the lender.
            </p>
            <Link className="rx-button rx-button--outline" href="/#contact">
              START A CONVERSATION <ArrowUpRight />
            </Link>
          </div>
          <ol className="rx-process">
            <li><span>01</span><div><h3>Allocation</h3><p>Portfolio is received and cases are segmented by bucket, priority and lender instructions.</p></div></li>
            <li><span>02</span><div><h3>Engagement</h3><p>Courteous calls and authorised field visits are carried out through the appropriate channel.</p></div></li>
            <li><span>03</span><div><h3>Resolution</h3><p>Payment follow-up, settlement discussions or enforcement coordination proceed within approved terms.</p></div></li>
            <li><span>04</span><div><h3>Reporting</h3><p>Case notes, contact outcomes, field updates and closure status are shared in agreed formats.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="rx-ethics rx-section" id="responsible-practice">
        <div className="rx-shell">
          <div className="rx-section-heading">
            <div>
              <p className="rx-kicker"><span /> RESPONSIBLE PRACTICE</p>
              <h2>Professional recovery.<br /><em>Without compromise.</em></h2>
            </div>
            <p className="rx-section-lead">
              Responsible conduct is central to protecting borrowers, lenders
              and the reputation of every organisation involved.
            </p>
          </div>
          <div className="rx-principles">
            {principles.map((principle) => (
              <article key={principle.number}>
                <span>{principle.number}</span>
                <div><h3>{principle.title}</h3><p>{principle.text}</p></div>
                <b aria-hidden="true">↗</b>
              </article>
            ))}
          </div>
          <p className="rx-compliance-note">
            All recovery activity is subject to applicable law, relevant directions,
            the lender’s code of conduct and the specific authorisation for each case.
          </p>
        </div>
      </section>

      {/* <section className="rx-cta">
        <div className="rx-shell rx-cta-inner">
          <div>
            <p className="rx-kicker rx-kicker--light"><span /> LET’S WORK TOGETHER</p>
            <h2>Let’s discuss what<br /><em>your portfolio needs.</em></h2>
            <p>Tell us about your lending portfolio, geography and recovery requirements.</p>
          </div>
          <div className="rx-cta-action">
            <Link className="rx-button rx-button--light" href="/#contact">
              REQUEST EMPANELMENT <ArrowUpRight />
            </Link>
            <span>RECOVERYX · TRUST / TRANSPARENT / TENACIOUS</span>
          </div>
        </div>
      </section> */}
    </main>
  );
}
