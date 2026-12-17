
import "./clients.css";

const institutions = [
  {
    name: "Banks",
    eyebrow: "BANKING INSTITUTIONS",
    description:
      "Supporting banking institutions with structured, accountable and professionally managed recovery operations.",
    segments: [
      "Public sector banks",
      "Private sector banks",
      "Small finance banks",
      "Co-operative banks",
    ],
    visual: "bank",
  },
  {
    name: "NBFCs & HFCs",
    eyebrow: "NON-BANKING FINANCIAL INSTITUTIONS",
    description:
      "Flexible recovery operations aligned with diverse lending models, asset classes and portfolio requirements.",
    segments: [
      "Retail finance",
      "Vehicle finance",
      "Housing finance",
      "MSME & gold loans",
    ],
    visual: "finance",
  },
  {
    name: "Fintechs",
    eyebrow: "DIGITAL FINANCIAL ECOSYSTEM",
    description:
      "Organised borrower engagement and recovery support for modern, technology-driven lending businesses.",
    segments: [
      "Digital lenders",
      "BNPL platforms",
      "Credit card portfolios",
      "Co-lending platforms",
    ],
    visual: "fintech",
  },
  {
    name: "ARCs & Portfolio Buyers",
    eyebrow: "SPECIALISED CREDIT PORTFOLIOS",
    description:
      "Coordinated recovery support for asset reconstruction companies and institutions managing acquired portfolios.",
    segments: [
      "Asset reconstruction companies",
      "Portfolio buyers",
      "Legacy accounts",
      "Specialised credit portfolios",
    ],
    visual: "arc",
  },
];

const capabilities = [
  {
    title: "Tele-calling recovery",
    description:
      "Structured borrower communication, payment reminders and promise-to-pay tracking.",
  },
  {
    title: "Physical recovery",
    description:
      "Field visits, address verification, skip tracing and documented visit reporting.",
  },
  {
    title: "Enforcement support",
    description:
      "Authorised enforcement assistance for secured portfolios, within applicable law.",
  },
  {
    title: "Settlement support",
    description:
      "Settlement and OTS discussions within the lender's approved terms.",
  },
];

export default function ClientsPage() {
  return (
    <div className="clients-page">
      {/* HERO */}
      <section className="cx-hero">
        <div className="cx-hero-ambient" />
        <div className="cx-hero-grid" />

        <div className="cx-container cx-hero-layout">
          <div className="cx-hero-content">
            <div className="cx-eyebrow">
              <span />
              WHO WE SERVE
            </div>

            <h1>
              Partnerships
              <br />
              built on
              <br />
              <em>understanding.</em>
            </h1>

            <p>
              Every financial institution has its own priorities,
              portfolios and challenges. We bring recovery
              operations closer to those needs through
              a structured and responsible approach.
            </p>

            <div className="cx-hero-links">
              <a href="#institutions" className="cx-gold-button">
                Explore our partnerships
                <span aria-hidden="true">↗</span>
              </a>

              <a href="/empanelment" className="cx-simple-link">
                Partner with RecoveryX <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="cx-hero-caption">
              TRUST <i /> TRANSPARENCY <i /> TENACITY
            </div>
          </div>

          {/* ARCHITECTURAL HERO VISUAL */}
          <div className="cx-hero-art" aria-hidden="true">
            <div className="cx-ambient-orb" />

            <div className="cx-architecture">
              <div className="cx-architecture-halo" />

              <div className="cx-arch-back">
                <div className="cx-arch-back-light" />
              </div>

              <div className="cx-arch-middle">
                <div className="cx-arch-middle-inner" />
              </div>

              <div className="cx-arch-front">
                <div className="cx-arch-highlight" />
                <div className="cx-arch-shine" />
              </div>

              <div className="cx-arch-base" />
              <div className="cx-arch-floor-light" />
            </div>

            <div className="cx-art-side-label">
              <span>RECOVERYX</span>
              <span>INSTITUTIONAL EXCELLENCE</span>
            </div>

            <div className="cx-art-bottom-label">
              <span />
              RESPONSIBLE RECOVERY. LASTING PARTNERSHIPS.
            </div>
          </div>
        </div>

        <div className="cx-hero-bottom">
          <div className="cx-container">
            <span>BUILT FOR THE FINANCIAL ECOSYSTEM</span>
            <a href="#institutions" className="cx-bottom-right">
              DISCOVER OUR APPROACH <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="cx-intro">
        <div className="cx-container cx-intro-layout">
          <div className="cx-eyebrow cx-dark-eyebrow">
            OUR INSTITUTIONAL FOCUS
          </div>

          <div>
            <h2>
              Different institutions.
              <br />
              <em>Shared commitment to recovery.</em>
            </h2>

            <p>
              From established banking institutions to emerging
              digital lenders, we understand that effective
              recovery requires more than a common process.
              It requires an approach aligned with each
              institution's business model and portfolio.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="cx-institutions" id="institutions">
        <div className="cx-container">
          <div className="cx-heading-row">
            <div>
              <div className="cx-eyebrow cx-dark-eyebrow">
                OUR PARTNERS
              </div>

              <h2>
                The institutions
                <br />
                <em>we stand beside.</em>
              </h2>
            </div>

            <p>
              Tailored recovery support for the diverse
              institutions that shape India's financial ecosystem.
            </p>
          </div>

          <div className="cx-institution-grid">
            {institutions.map((item) => (
              <article
                className={`cx-institution ${item.visual}`}
                key={item.name}
              >
                <div className="cx-institution-art" aria-hidden="true">
                  <div className="cx-art-circle" />
                  <div className="cx-art-symbol">
                    {item.visual === "bank" && "B"}
                    {item.visual === "finance" && "N"}
                    {item.visual === "fintech" && "F"}
                    {item.visual === "arc" && "A"}
                  </div>
                </div>

                <div className="cx-institution-body">
                  <span className="cx-card-eyebrow">
                    {item.eyebrow}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                  <div className="cx-card-rule" />

                  <span className="cx-segment-label">
                    LENDING SEGMENTS
                  </span>

                  <ul>
                    {item.segments.map((segment) => (
                      <li key={segment}>
                        <span aria-hidden="true">↗</span>
                        {segment}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO EXPERTISE */}
      <section className="cx-portfolios">
        <div className="cx-container">
          <div className="cx-eyebrow cx-light-eyebrow">
            PORTFOLIO EXPERTISE
          </div>

          <div className="cx-portfolio-heading">
            <h2>
              Every portfolio
              <br />
              deserves a <em>considered approach.</em>
            </h2>

            <p>
              Our recovery approach is shaped around the nature
              of the lending product, the security involved
              and the institution's approved strategy.
            </p>
          </div>

          <div className="cx-portfolio-grid">
            <article className="cx-portfolio-panel">
              <div className="cx-panel-top">
                <span>SECURED CREDIT</span>
                <span className="cx-panel-symbol" aria-hidden="true">◇</span>
              </div>

              <h3>Secured lending</h3>

              <p>
                Supporting recovery across asset-backed
                lending portfolios with appropriate
                operational and enforcement assistance.
              </p>

              <div className="cx-product-tags">
                <span>Home loans</span>
                <span>Vehicle finance</span>
                <span>Gold loans</span>
                <span>Equipment finance</span>
                <span>MSME loans</span>
                <span>Loan against securities</span>
              </div>
            </article>

            <article className="cx-portfolio-panel">
              <div className="cx-panel-top">
                <span>UNSECURED CREDIT</span>
                <span className="cx-panel-symbol" aria-hidden="true">✳</span>
              </div>

              <h3>Unsecured lending</h3>

              <p>
                Organised communication, follow-ups and
                recovery support for personal and
                digital credit portfolios.
              </p>

              <div className="cx-product-tags">
                <span>Personal loans</span>
                <span>Credit cards</span>
                <span>BNPL</span>
                <span>Consumer durable loans</span>
                <span>Education loans</span>
                <span>Microfinance</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="cx-capabilities">
        <div className="cx-container">
          <div className="cx-heading-row">
            <div>
              <div className="cx-eyebrow cx-dark-eyebrow">
                OUR CAPABILITIES
              </div>

              <h2>
                Recovery support.
                <br />
                <em>Thoughtfully connected.</em>
              </h2>
            </div>

            <p>
              An integrated approach to communication,
              field operations and portfolio follow-through.
            </p>
          </div>

          <div className="cx-capability-list">
            {capabilities.map((item) => (
              <article className="cx-capability" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PARTNERSHIP */}
      <section className="cx-partnership">
        <div className="cx-container cx-partnership-layout">
          <div>
            <div className="cx-eyebrow cx-light-eyebrow">
              WORKING TOGETHER
            </div>

            <h2>
              Strong partnerships
              <br />
              begin with <em>clarity.</em>
            </h2>

            <p>
              We take the time to understand your portfolio,
              expectations and operational requirements
              before aligning a suitable recovery approach.
            </p>

            <a href="/empanelment" className="cx-gold-button">
              Discuss empanelment <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="cx-partnership-points">
            <div>
              <span aria-hidden="true">◇</span>
              <div>
                <h3>Understand your portfolio</h3>
                <p>Learn your lending model and recovery priorities.</p>
              </div>
            </div>

            <div>
              <span aria-hidden="true">◇</span>
              <div>
                <h3>Align the approach</h3>
                <p>Define responsibilities and reporting expectations.</p>
              </div>
            </div>

            <div>
              <span aria-hidden="true">◇</span>
              <div>
                <h3>Execute responsibly</h3>
                <p>Coordinate recovery activities within approved terms.</p>
              </div>
            </div>

            <div>
              <span aria-hidden="true">◇</span>
              <div>
                <h3>Maintain visibility</h3>
                <p>Support case updates and operational reporting.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cx-final">
        <div className="cx-final-glow" />

        <div className="cx-container cx-final-content">
          <div className="cx-eyebrow cx-dark-eyebrow">
            THE NEXT CONVERSATION STARTS HERE
          </div>

          <h2>
            Let's build a partnership
            <br />
            <em>that moves recovery forward.</em>
          </h2>

          <p>
            Tell us about your institution and your recovery
            requirements. Let's explore the possibilities together.
          </p>

          <a href="/empanelment" className="cx-gold-button">
            Connect with RecoveryX <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </div>
  );
}
