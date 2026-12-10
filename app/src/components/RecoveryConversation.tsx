
"use client";

import { useEffect, useState } from "react";

const conversations = [
  {
    speaker: "officer",
    name: "Recovery Officer",
    role: "Customer Relationship Executive",
    message:
      "Good morning! Am I speaking with Mr. Rahul? I'm calling from RecoveryX regarding your loan account. Is this a convenient time to speak?",
  },
  {
    speaker: "customer",
    name: "Customer",
    role: "Loan Customer",
    message:
      "Good morning. Yes, this is Rahul speaking. I can talk now. Please tell me what this is regarding.",
  },
  {
    speaker: "officer",
    name: "Recovery Officer",
    role: "Customer Relationship Executive",
    message:
      "Thank you, Rahul. We noticed that your recent loan instalment is still pending. We understand that unexpected situations can happen, and we're here to help you find a suitable way forward.",
  },
  {
    speaker: "customer",
    name: "Customer",
    role: "Loan Customer",
    message:
      "Yes, I understand. I've had some financial difficulties this month, which is why I couldn't make the payment on time.",
  },
  {
    speaker: "officer",
    name: "Recovery Officer",
    role: "Customer Relationship Executive",
    message:
      "I completely understand. Let's work together on a practical solution. Could you share when you might be comfortable making the pending payment?",
  },
  {
    speaker: "customer",
    name: "Customer",
    role: "Loan Customer",
    message:
      "I should be able to arrange the amount by next Friday. I would appreciate a little time.",
  },
  {
    speaker: "officer",
    name: "Recovery Officer",
    role: "Customer Relationship Executive",
    message:
      "Certainly, Rahul. Thank you for sharing that. I'll note your proposed payment date and explain the available options, subject to your lender's policy. We appreciate your cooperation.",
  },
  {
    speaker: "customer",
    name: "Customer",
    role: "Loan Customer",
    message:
      "Thank you for understanding. I appreciate the respectful way you've handled this conversation. I'll do my best to make the payment as discussed.",
  },
];

function OfficerAvatar() {
  return (
    <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border border-[#B18C5B]/50 bg-[#30483B] shadow-[0_0_30px_rgba(177,140,91,0.12)] sm:h-[92px] sm:w-[92px]">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <circle cx="50" cy="50" r="48" fill="#30483B" />

        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -1.5;0 0"
            dur="4s"
            repeatCount="indefinite"
          />

          <path
            d="M16 100 Q20 70 50 70 Q80 70 84 100"
            fill="#D5B78B"
          />

          <path
            d="M31 39 Q29 15 51 15 Q74 16 70 43 L67 58 Q63 74 50 74 Q36 73 31 56Z"
            fill="#A96E4D"
          />

          <path
            d="M30 38 Q26 14 48 12 Q72 10 74 34 L68 32 Q63 22 48 23 Q39 22 32 33Z"
            fill="#25231F"
          />

          <path
            d="M35 43 Q40 39 45 43"
            stroke="#44322B"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M55 43 Q60 39 65 43"
            stroke="#44322B"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M42 54 Q50 59 58 54"
            stroke="#7C4038"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M38 72 L50 84 L62 72"
            fill="#F6F4EF"
          />

          <path
            d="M50 84 L45 100 L55 100Z"
            fill="#B18C5B"
          />

          <path
            d="M34 72 L22 83 L28 100 H45Z"
            fill="#263D31"
          />

          <path
            d="M66 72 L78 83 L72 100 H55Z"
            fill="#263D31"
          />
        </g>
      </svg>

      <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-[3px] border-[#202720] bg-[#86A88C]" />
    </div>
  );
}

function CustomerAvatar() {
  return (
    <div className="relative flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border border-[#B18C5B]/50 bg-[#455044] shadow-[0_0_30px_rgba(177,140,91,0.10)] sm:h-[92px] sm:w-[92px]">
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <circle cx="50" cy="50" r="48" fill="#455044" />

        <g>
          <animateTransform
            attributeName="transform"
            type="translate"
            values="0 0;0 -1.5;0 0"
            dur="4.5s"
            repeatCount="indefinite"
          />

          <path
            d="M13 100 Q17 69 50 69 Q83 69 87 100"
            fill="#B9A18B"
          />

          <path
            d="M31 39 Q27 16 50 15 Q73 16 69 42 L67 58 Q62 75 50 75 Q36 74 31 57Z"
            fill="#C68D69"
          />

          <path
            d="M29 41 Q21 13 48 11 Q78 10 74 43 L69 35 Q61 23 48 23 Q37 23 31 35Z"
            fill="#302821"
          />

          <path
            d="M35 44 Q40 40 45 44"
            stroke="#49352C"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M55 44 Q60 40 65 44"
            stroke="#49352C"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M42 56 Q50 61 58 56"
            stroke="#824B3D"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          <path
            d="M37 72 L50 86 L63 72"
            fill="#E5DED2"
          />

          <path
            d="M50 86 L45 100 L55 100Z"
            fill="#D2C5B0"
          />

          <path
            d="M34 72 L20 84 L27 100 H45Z"
            fill="#596B59"
          />

          <path
            d="M66 72 L80 84 L73 100 H55Z"
            fill="#596B59"
          />
        </g>
      </svg>

      <span className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-[3px] border-[#202720] bg-[#86A88C]" />
    </div>
  );
}

export default function RecoveryConversation() {
  const [turnIndex, setTurnIndex] = useState(0);
  const [visibleText, setVisibleText] = useState("");
  const [typing, setTyping] = useState(true);

  const current = conversations[turnIndex];
  const isOfficer = current.speaker === "officer";

  useEffect(() => {
    let character = 0;
    let timeout: ReturnType<typeof setTimeout>;

    setVisibleText("");
    setTyping(true);

    const typeText = () => {
      character += 1;
      setVisibleText(current.message.slice(0, character));

      if (character < current.message.length) {
        timeout = setTimeout(typeText, 34);
      } else {
        setTyping(false);
        timeout = setTimeout(eraseText, 2400);
      }
    };

    const eraseText = () => {
      character -= 1;
      setVisibleText(current.message.slice(0, character));

      if (character > 0) {
        timeout = setTimeout(eraseText, 15);
      } else {
        timeout = setTimeout(() => {
          setTurnIndex((previous) => (previous + 1) % conversations.length);
        }, 350);
      }
    };

    timeout = setTimeout(typeText, 500);

    return () => clearTimeout(timeout);
  }, [turnIndex, current.message]);

  return (
    <section
      id="conversation"
      className="relative isolate overflow-hidden bg-[#202720] px-5 py-24 text-[#F6F4EF] sm:px-8 lg:px-14 lg:py-32"
    >
      {/* BACKGROUND LIGHT */}
      <div className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-[#B18C5B]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#718675]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1250px]">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-16 max-w-[750px] text-center">

          <div className="mb-6 inline-flex items-center gap-3">
            <span className="h-px w-7 bg-[#B18C5B]" />
            <span className="text-[10px] font-semibold uppercase tracking-[3px] text-[#C5A77B]">
              The RecoveryX Approach
            </span>
            <span className="h-px w-7 bg-[#B18C5B]" />
          </div>

          <h2 className="font-editorial text-[38px] leading-[1.15] text-[#F6F4EF] sm:text-[50px] lg:text-[60px]">
            Every conversation begins with
            <span className="block italic text-[#C5A77B]">
              understanding.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-[600px] text-[13px] leading-[2] text-white/55 sm:text-[15px]">
            Professional communication. Respectful engagement.
            Meaningful recovery outcomes.
          </p>
        </div>

        {/* CONVERSATION PANEL */}
        <div className="relative mx-auto max-w-[980px] overflow-hidden border border-white/10 bg-[#26332A]/90 shadow-[0_25px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl">

          {/* PANEL HEADER */}
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-5 sm:px-8">

            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center border border-[#B18C5B]/40 bg-[#B18C5B]/10">
                <span className="font-editorial text-xl italic text-[#C5A77B]">
                  X
                </span>
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[1.5px] text-[#F6F4EF]">
                  RecoveryX
                </p>
                {/* <p className="mt-1 text-[9px] tracking-wide text-white/40">
                  Professional conversation simulation
                </p> */}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#86A88C]" />
              <span className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#86A88C]">
                Live Simulation
              </span>
            </div>

          </div>

          {/* SPEAKING PERSON */}
          <div className="grid gap-8 px-5 py-12 sm:grid-cols-[220px_1fr] sm:items-center sm:px-10 sm:py-16">

            {/* AVATAR */}
            <div className="flex flex-col items-center text-center">

              <div className="relative mb-5">

                <div
                  className={`absolute -inset-3 rounded-full border ${
                    isOfficer
                      ? "border-[#B18C5B]/30"
                      : "border-[#86A88C]/30"
                  } ${typing ? "animate-pulse" : ""}`}
                />

                {isOfficer ? <OfficerAvatar /> : <CustomerAvatar />}

              </div>

              <p className="text-[13px] font-semibold text-[#F6F4EF]">
                {current.name}
              </p>

              <p className="mt-1 max-w-[180px] text-[9px] uppercase tracking-[1.2px] text-white/40">
                {current.role}
              </p>

              <span
                className={`mt-4 border px-3 py-1.5 text-[8px] font-bold uppercase tracking-[1.5px] ${
                  isOfficer
                    ? "border-[#B18C5B]/30 bg-[#B18C5B]/10 text-[#C5A77B]"
                    : "border-[#86A88C]/30 bg-[#86A88C]/10 text-[#A9C6AD]"
                }`}
              >
                {isOfficer ? "Officer Speaking" : "Customer Speaking"}
              </span>

            </div>

            {/* TYPING MESSAGE */}
            <div className="relative min-h-[240px] border border-white/10 bg-[#202720] p-6 sm:min-h-[220px] sm:p-9">

              <div className="mb-7 flex items-center justify-between gap-3">

                <span className="text-[9px] font-semibold uppercase tracking-[2px] text-[#C5A77B]">
                  {isOfficer ? "Recovery Officer" : "Customer Response"}
                </span>

                {/* <div className="flex items-center gap-1.5">
                  {#if typing}
                    <span className="flex gap-1">
                      <span className="h-1 w-1 animate-bounce rounded-full bg-[#C5A77B]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-[#C5A77B] [animation-delay:150ms]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-[#C5A77B] [animation-delay:300ms]" />
                    </span>
                  {:else}
                    <span className="text-[9px] text-white/35">
                      Message complete
                    </span>
                  {/if}
                </div> */}

              </div>

              <p
                aria-live="polite"
                className="min-h-[120px] text-[16px] font-medium leading-[1.9] text-[#F6F4EF] sm:text-[18px]"
              >
                {visibleText}
                {typing && (
                  <span className="ml-1 inline-block h-[19px] w-[2px] translate-y-[3px] animate-pulse bg-[#C5A77B]" />
                )}
              </p>

              <div className="absolute bottom-0 left-0 h-[2px] w-full bg-white/5">
                <div
                  className={`h-full transition-all duration-300 ${
                    isOfficer ? "bg-[#B18C5B]" : "bg-[#86A88C]"
                  }`}
                  style={{
                    width: `${((turnIndex + 1) / conversations.length) * 100}%`,
                  }}
                />
              </div>

            </div>

          </div>

          {/* BOTTOM STATUS */}
          {/* <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-5 py-5 sm:flex-row sm:items-center sm:px-8">

            <p className="text-[9px] uppercase tracking-[1.5px] text-white/35">
              A demonstration of respectful recovery communication
            </p>

            <p className="text-[9px] font-semibold uppercase tracking-[1.5px] text-[#C5A77B]">
              Conversation {turnIndex + 1} / {conversations.length}
            </p>

          </div> */}

        </div>

        {/* BOTTOM VALUE STATEMENT */}
        {/* <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-center">

          <span className="text-[9px] font-semibold uppercase tracking-[2px] text-white/50">
            Respectful communication
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-[#B18C5B] sm:block" />

          <span className="text-[9px] font-semibold uppercase tracking-[2px] text-white/50">
            Transparent engagement
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-[#B18C5B] sm:block" />

          <span className="text-[9px] font-semibold uppercase tracking-[2px] text-white/50">
            Customer-first approach
          </span>

        </div> */}

      </div>
    </section>
  );
}
