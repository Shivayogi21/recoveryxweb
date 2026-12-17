import Link from "next/link";
import "./careers.css";

const opportunities = [
  {
    number: "01",
    title: "Tele-calling & customer engagement",
    description:
      "Support structured customer conversations, repayment reminders, follow-ups and promise-to-pay tracking with professionalism and respect.",
    tags: ["Communication", "Customer interaction", "Follow-up"],
  },
  {
    number: "02",
    title: "Field operations",
    description:
      "Contribute to responsible field activity, address verification, visit coordination and accurate field reporting.",
    tags: ["Field coordination", "Verification", "Reporting"],
  },
  {
    number: "03",
    title: "Operations & MIS",
    description:
      "Help maintain clear case updates, portfolio information, daily reports and dependable coordination across teams.",
    tags: ["Operations", "MIS", "Process discipline"],
  },
  {
    number: "04",
    title: "Compliance & support",
    description:
      "Support documentation, process checks, data care and the standards that guide responsible recovery operations.",
    tags: ["Documentation", "Process", "Confidentiality"],
  },
];

const principles = [
  {
    index: "I",
    title: "Respect in every interaction",
    body: "We value calm, professional communication and responsible conduct with every customer and stakeholder.",
  },
  {
    index: "II",
    title: "Discipline in the details",
    body: "Accurate updates, clear documentation and consistent follow-through help create dependable outcomes.",
  },
  {
    index: "III",
    title: "A compliance-first mindset",
    body: "Our work is guided by applicable requirements, lender instructions and responsible operating practices.",
  },
];

export const metadata = {
  title: "Careers | RecoveryX",
  description:
    "Explore career interest areas at RecoveryX across customer engagement, field operations, MIS and operational support.",
};

export default function CareersPage() {
  return (
    <main className="rx-careers">
      <section className="rxc-hero">
        <div className="rxc-shell">
          <div className="rxc-eyebrow">
            <span className="rxc-eyebrow-line" />
            PEOPLE · PURPOSE · PROFESSIONALISM
          </div>

          <div className="rxc-hero-grid">
            <div className="rxc-hero-copy">
              <p className="rxc-kicker">Build meaningful work with us</p>
              <h1>
                Your next chapter.
                <br />
                <em>With purpose.</em>
              </h1>
              <p className="rxc-hero-description">
                At RecoveryX, every role contributes to thoughtful customer
                engagement, dependable operations and responsible recovery
                support. Bring your skills, integrity and willingness to grow.
              </p>
              <div className="rxc-actions">
                <a className="rxc-button rxc-button-gold" href="#opportunities">
                  Explore career areas <span aria-hidden="true">↗</span>
                </a>
                <a className="rxc-text-link" href="#our-approach">
                  What matters to us <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            <div className="rxc-hero-art" aria-label="RecoveryX career principles">
              <div className="rxc-art-orbit rxc-art-orbit-one" />
              <div className="rxc-art-orbit rxc-art-orbit-two" />
              <div className="rxc-art-core">
                <span className="rxc-art-mark">r<span>x</span></span>
                <span className="rxc-art-rule" />
                <span className="rxc-art-caption">PEOPLE MAKE<br />THE DIFFERENCE</span>
              </div>
              <div className="rxc-art-note rxc-art-note-top">
                <span>01 / MINDSET</span>
                <strong>Integrity</strong>
              </div>
              <div className="rxc-art-note rxc-art-note-bottom">
                <span>02 / APPROACH</span>
                <strong>Respect</strong>
              </div>
              <span className="rxc-art-coordinate">RECOVERYX · CAREERS</span>
            </div>
          </div>

          <div className="rxc-hero-foot">
            <span>Resolve. Recover. Rebuild.</span>
            <span>CAREERS AT RECOVERYX <b>—</b> 01</span>
          </div>
        </div>
      </section>

      <section className="rxc-intro">
        <div className="rxc-shell rxc-intro-grid">
          <p className="rxc-section-index">A place to contribute <span> / 01</span></p>
          <div>
            <h2>Good work begins with <em>the right people.</em></h2>
            <p>
              Recovery work calls for more than follow-ups. It takes empathy,
              clarity, consistency and sound judgement. We welcome people who
              take their responsibilities seriously and want to contribute to
              a professional, process-led team.
            </p>
          </div>
        </div>
      </section>

      <section className="rxc-opportunities" id="opportunities">
        <div className="rxc-shell">
          <div className="rxc-section-heading">
            <div>
              <p className="rxc-section-index">Where you can contribute <span>/ 02</span></p>
              <h2>Find your <em>kind of work.</em></h2>
            </div>
            <p className="rxc-heading-aside">
              Explore the functions that support our work. Specific openings
              may vary by business requirement and location.
            </p>
          </div>

          <div className="rxc-role-list">
            {opportunities.map((role) => (
              <article className="rxc-role" key={role.number}>
                <span className="rxc-role-number">{role.number}</span>
                <div className="rxc-role-main">
                  <h3>{role.title}</h3>
                  <p>{role.description}</p>
                  <div className="rxc-tags">
                    {role.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <a
                  className="rxc-role-link"
                  href={`mailto:recoveryx365@gmail.com?subject=${encodeURIComponent(`Career interest – ${role.title}`)}`}
                  aria-label={`Email RecoveryX about ${role.title}`}
                >
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
          <p className="rxc-note">
            These are career interest areas, not a statement of currently open
            vacancies. Please enquire about current requirements before applying.
          </p>
        </div>
      </section>

      <section className="rxc-values" id="our-approach">
        <div className="rxc-shell rxc-values-grid">
          <div className="rxc-values-heading">
            <p className="rxc-section-index">The way we work <span>/ 03</span></p>
            <h2>Professional by nature. <em>Responsible by choice.</em></h2>
            <p>
              The quality of our work is reflected in how we communicate,
              document and carry out every responsibility.
            </p>
          </div>
          <div className="rxc-principles">
            {principles.map((item) => (
              <article className="rxc-principle" key={item.index}>
                <span>{item.index}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="rxc-journey">
        <div className="rxc-shell">
          <div className="rxc-section-heading">
            <div>
              <p className="rxc-section-index">Starting a conversation <span>/ 04</span></p>
              <h2>A clear way <em>to connect.</em></h2>
            </div>
            <p className="rxc-heading-aside">
              Share a concise introduction and your latest profile. Our team
              can guide you on whether a relevant opportunity is available.
            </p>
          </div>
          <div className="rxc-journey-steps">
            <article><span>01</span><h3>Introduce yourself</h3><p>Tell us about your background, interests and preferred work area.</p></article>
            <article><span>02</span><h3>Share your profile</h3><p>Include your updated CV and relevant experience or skills.</p></article>
            <article><span>03</span><h3>Hear from our team</h3><p>If there is a relevant requirement, our team can connect with you.</p></article>
          </div>
        </div>
      </section>

      <section className="rxc-cta">
        <div className="rxc-shell rxc-cta-inner">
          <div>
            <p className="rxc-section-index">Your journey can start here <span>/ 05</span></p>
            <h2>Bring your experience.<br /><em>Make your mark.</em></h2>
            <p>
              Interested in a career conversation with RecoveryX? Send us
              your profile and the area you would like to explore.
            </p>
          </div>
          <div className="rxc-cta-action">
            <a
              className="rxc-button rxc-button-gold"
              href="mailto:recoveryx365@gmail.com?subject=Career%20Enquiry%20-%20RecoveryX"
            >
              Send your profile <span aria-hidden="true">↗</span>
            </a>
            <span>recoveryx365@gmail.com</span>
            <Link href="/" className="rxc-back-link">Return to RecoveryX home ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
