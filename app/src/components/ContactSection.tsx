
"use client";

import React, { useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Building2,
  CheckCircle2,
} from "lucide-react";

const EMAIL = "recoveryx365@gmail.com";
const WHATSAPP = "918825346152";

const initialForm = {
  name: "",
  designation: "",
  organisation: "",
  organisationType: "",
  email: "",
  phone: "",
  loanType: "",
  geography: "",
  requirement: "",
};

type FormData = typeof initialForm;

export default function ContactSection() {
  const [form, setForm] = useState<FormData>(initialForm);
  const formRef = useRef<HTMLFormElement>(null);

  const updateField = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const buildMessage = () => `
RECOVERYX - NEW BUSINESS ENQUIRY

CONTACT INFORMATION
Name: ${form.name}
Designation: ${form.designation}
Organisation: ${form.organisation}
Organisation Type: ${form.organisationType}
Work Email: ${form.email}
Phone: ${form.phone}

PORTFOLIO DETAILS
Loan Type: ${form.loanType}
Geography & Portfolio Size: ${form.geography}

REQUIREMENT
${form.requirement}
`;

  const isValid = () => formRef.current?.reportValidity() ?? false;

  const handleEmail = () => {
    if (!isValid()) return;

    const subject = `Business Enquiry - ${form.organisation}`;

    window.location.href =
      `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(buildMessage())}`;
  };

  const handleWhatsApp = () => {
    if (!isValid()) return;

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
      buildMessage()
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputClass =
    "h-[50px] w-full rounded-lg border border-[#E7E5DE] bg-[#FAFAF8] px-4 text-[13px] text-[#26352D] outline-none transition-all duration-200 placeholder:text-[#A5A69D] hover:border-[#C7B28F] focus:border-[#B18C5B] focus:bg-white focus:ring-2 focus:ring-[#B18C5B]/10";

  const labelClass =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.12em] text-[#687168]";

  const textareaClass =
    "min-h-[105px] w-full resize-y rounded-lg border border-[#E7E5DE] bg-[#FAFAF8] px-4 py-3 text-[13px] leading-6 text-[#26352D] outline-none transition-all duration-200 placeholder:text-[#A5A69D] hover:border-[#C7B28F] focus:border-[#B18C5B] focus:bg-white focus:ring-2 focus:ring-[#B18C5B]/10";

  const sectionLabel = (number: string, title: string) => (
    <div className="mb-5 flex items-center gap-3">
      <span className="text-[10px] font-bold tracking-[0.15em] text-[#A27D4E]">
        {number}
      </span>
      <span className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.15em] text-[#26352D]">
        {title}
      </span>
      <div className="h-px flex-1 bg-[#EAE8E1]" />
    </div>
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#F6F4EF] py-12 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-7 lg:px-10">

        {/* Equal-height card layout */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-7">

          {/* LEFT CONTACT CARD */}
          <div className="relative flex h-full min-h-[680px] flex-col overflow-hidden rounded-2xl bg-[#26352D] p-7 text-white sm:p-9 lg:p-10">

            {/* Decorative details */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-[#B18C5B]/[0.06] blur-3xl" />

            <div className="relative z-10 flex h-full flex-col">

              {/* Brand identity */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D2B68A]/30 bg-[#D2B68A]/10">
                  <Building2 className="h-5 w-5 text-[#D2B68A]" strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[15px] font-semibold tracking-[0.2em] text-white">
                    RECOVERY<span className="text-[#D2B68A]">X</span>
                  </p>
                  <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-white/45">
                    Recovery. Reimagined.
                  </p>
                </div>
              </div>

              {/* Contact introduction */}
              <div className="mt-14">
                <div className="mb-5 flex items-center gap-2">
                  <span className="h-px w-7 bg-[#D2B68A]" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D2B68A]">
                    Business enquiries
                  </span>
                </div>

                <h2 className="max-w-[390px] font-editorial text-[36px] leading-[1.12] tracking-[-0.035em] text-white sm:text-[42px]">
                  Let's build a
                  <br />
                  <span className="italic text-[#D2B68A]">
                    better recovery
                  </span>
                  <br />
                  approach.
                </h2>

                <p className="mt-5 max-w-[360px] text-[13px] leading-7 text-white/60">
                  Connect with our team to discuss your collection requirements
                  and explore a structured approach to recovery operations.
                </p>
              </div>

              {/* Contact details */}
              <div className="mt-12 space-y-4">

                <a
                  href={`mailto:${EMAIL}`}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-300 hover:border-[#D2B68A]/40 hover:bg-white/[0.08]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D2B68A]/10 text-[#D2B68A]">
                    <Mail size={18} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Email us
                    </p>
                    <p className="mt-1 break-all text-[13px] text-white/90">
                      {EMAIL}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-white/35 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D2B68A]"
                  />
                </a>

                <a
                  href="tel:+918825346152"
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-300 hover:border-[#D2B68A]/40 hover:bg-white/[0.08]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D2B68A]/10 text-[#D2B68A]">
                    <Phone size={18} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      Call our team
                    </p>
                    <p className="mt-1 text-[13px] text-white/90">
                      +91 88253 46152
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-white/35 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D2B68A]"
                  />
                </a>

                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.045] p-4 transition-all duration-300 hover:border-[#D2B68A]/40 hover:bg-white/[0.08]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#D2B68A]/10 text-[#D2B68A]">
                    <MessageCircle size={18} strokeWidth={1.6} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/40">
                      WhatsApp
                    </p>
                    <p className="mt-1 text-[13px] text-white/90">
                      Start a conversation
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="shrink-0 text-white/35 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D2B68A]"
                  />
                </a>
              </div>

              {/* Bottom trust note */}
              <div className="mt-auto pt-12">
                <div className="flex items-center gap-3 border-t border-white/10 pt-6">
                  <ShieldCheck
                    size={19}
                    strokeWidth={1.5}
                    className="shrink-0 text-[#D2B68A]"
                  />
                  <p className="text-[11px] leading-5 text-white/50">
                    Professional conversations. Structured solutions.
                    Measurable outcomes.
                  </p>
                </div>

                <div className="mt-7 flex items-center justify-between">
                  <span className="text-[9px] uppercase tracking-[0.16em] text-white/30">
                    RecoveryX · Business relations
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D2B68A]" />
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT ENQUIRY FORM CARD */}
          <div className="flex h-full min-h-[680px] flex-col rounded-2xl border border-[#E7E4DB] bg-white p-6 shadow-[0_12px_45px_rgba(38,53,45,0.045)] sm:p-9 lg:p-10">

            {/* Form header */}
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.17em] text-[#A27D4E]">
                  Enquiry details
                </p>
                <h3 className="mt-2 font-editorial text-[27px] tracking-[-0.025em] text-[#26352D] sm:text-[30px]">
                  Tell us about your requirements.
                </h3>
                <p className="mt-2 text-[12px] leading-6 text-[#81867D]">
                  Share a few details so our team can understand your needs.
                </p>
              </div>

              <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F6F4EF] sm:flex">
                <ArrowUpRight className="h-5 w-5 text-[#A27D4E]" />
              </div>
            </div>

            <form ref={formRef} className="flex flex-1 flex-col">

              {/* SECTION 01 */}
              {sectionLabel("01", "Contact information")}

              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>Your name *</label>
                  <input
                    required
                    type="text"
                    autoComplete="name"
                    placeholder="Full name"
                    className={inputClass}
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClass}>Designation *</label>
                  <input
                    required
                    type="text"
                    placeholder="Your designation"
                    className={inputClass}
                    value={form.designation}
                    onChange={(e) => updateField("designation", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClass}>Organisation *</label>
                  <input
                    required
                    type="text"
                    autoComplete="organization"
                    placeholder="Company / Institution"
                    className={inputClass}
                    value={form.organisation}
                    onChange={(e) => updateField("organisation", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClass}>Organisation type *</label>
                  <select
                    required
                    className={inputClass}
                    value={form.organisationType}
                    onChange={(e) =>
                      updateField("organisationType", e.target.value)
                    }
                  >
                    <option value="">Select type</option>
                    <option>Bank</option>
                    <option>NBFC / HFC</option>
                    <option>Fintech / Digital lender</option>
                    <option>ARC</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Work email *</label>
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    className={inputClass}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                  />
                </div>

                <div>
                  <label className={labelClass}>Phone number *</label>
                  <input
                    required
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 00000 00000"
                    className={inputClass}
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                  />
                </div>
              </div>

              {/* SECTION 02 */}
              <div className="mb-5 mt-8">
                {sectionLabel("02", "Portfolio overview")}
              </div>

              <div className="grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">

                <div>
                  <label className={labelClass}>Loan type *</label>
                  <select
                    required
                    className={inputClass}
                    value={form.loanType}
                    onChange={(e) => updateField("loanType", e.target.value)}
                  >
                    <option value="">Select loan type</option>
                    <option>Secured loans</option>
                    <option>Unsecured loans</option>
                    <option>Both</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Geography & portfolio size *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. South India, 5,000 accounts"
                    className={inputClass}
                    value={form.geography}
                    onChange={(e) => updateField("geography", e.target.value)}
                  />
                </div>
              </div>

              {/* SECTION 03 */}
              <div className="mb-5 mt-8">
                {sectionLabel("03", "Your requirement")}
              </div>

              <div>
                <label className={labelClass}>How can we help? *</label>
                <textarea
                  required
                  placeholder="Tell us about your recovery requirements, challenges or objectives..."
                  className={textareaClass}
                  value={form.requirement}
                  onChange={(e) => updateField("requirement", e.target.value)}
                />
              </div>

              {/* Actions */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={handleEmail}
                  className="group flex h-[52px] items-center justify-center gap-2 rounded-lg bg-[#26352D] px-4 text-[10px] font-bold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#34483A]"
                >
                  <Mail size={15} />
                  Send by email
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>

                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="group flex h-[52px] items-center justify-center gap-2 rounded-lg border border-[#D9D5CA] bg-white px-4 text-[10px] font-bold uppercase tracking-[0.13em] text-[#26352D] transition-all duration-300 hover:border-[#B18C5B] hover:bg-[#F9F7F2]"
                >
                  <MessageCircle size={15} />
                  Send on WhatsApp
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </button>

              </div>

              {/* Privacy note */}
              <div className="mt-5 flex items-start gap-2.5 border-t border-[#EEECE6] pt-4">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#A27D4E]"
                />
                <p className="text-[10px] leading-5 text-[#858980]">
                  Your details will be prefilled in your email or WhatsApp app.
                  Nothing is sent until you press send there.
                </p>
              </div>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
