import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useSEO } from "@/hooks/use-seo";
import { MapPin, Phone } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const steps = [
  {
    number: "1",
    text: "When a program is full, the only available purchasing option on our site will be the waitlist for purchase.",
  },
  {
    number: "2",
    text: (
      <>
        To join, you'll place a <strong>$50 deposit</strong> (subject to financial support) that reserves your place in line using our membership portal at{" "}
        <a href="https://app.doromind.com" target="_blank" rel="noopener noreferrer" className="underline" style={{ color: ORANGE }}>
          app.doromind.com
        </a>
      </>
    ),
  },
  {
    number: "3",
    text: (
      <>
        When a seat opens, you will be contacted and given <strong>72 hours</strong> to confirm enrollment.
      </>
    ),
  },
  {
    number: "4",
    text: (
      <>
        Once you move forward, the $50 deposit is <strong>applied to your first month of membership</strong>.
      </>
    ),
  },
];

const faqs = [
  {
    q: "Is the waitlist deposit refundable?",
    a: (
      <>
        <strong>If we are unable to offer you a membership with 6 months of your paid deposit</strong>, you may request a refund. However, under most circumstances, for example if you chose not to accept a membership when it becomes available or if you choose to withdraw your name from the waitlist before 6 months, then the deposit is not refundable.
      </>
    ),
  },
  {
    q: "What happens when a membership becomes available?",
    a: (
      <>
        We will contact you by email and Doro Mind app message (if available). You will have <strong>72 hours</strong> to confirm you wish to begin enrollment. If we don't hear from you within that window, we will offer the spot to the next person in line.
        <br /><br />
        After we have received a written reply to accept the membership, we will charge the card on file for the first month of membership and begin the intake process. Your <strong>deposit will be deducted</strong> from your first charge.
      </>
    ),
  },
  {
    q: "Can I update my information while on the waitlist?",
    a: (
      <>
        Yes. If anything changes, such as your availability, contact information, or program preference, email us anytime using{" "}
        <a href="mailto:member-services@doromind.com" className="underline" style={{ color: ORANGE }}>
          member-services@doromind.com
        </a>{" "}
        and we will update your record.
      </>
    ),
  },
];

export default function Waitlist() {
  useSEO({
    title: "Waitlist | Doro Mind",
    description: "Join the Doro Mind waitlist to reserve your place in Doro Care or Doro Compass when a seat becomes available.",
  });

  return (
    <div className="min-h-screen font-sans" style={{ background: CREAM }}>
      <SiteHeader />

      {/* ── HERO ── */}
      <div className="pt-16">
        <div style={{ background: DARK }} className="py-20 px-6 text-center">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE }}>Join the List</p>
          <h1 className="text-4xl md:text-5xl font-semibold text-white mb-6">Doro Mind Waitlist</h1>
          <p className="text-white/65 text-base max-w-2xl mx-auto leading-relaxed">
            When our programs reach full capacity, we offer a waitlist option so families can reserve a future spot in Doro Compass or Doro Care. Joining the waitlist ensures that you will be contacted in the order received as seats become available.
          </p>
          <a
            href="https://app.doromind.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}
            data-testid="button-join-waitlist"
          >
            JOIN THE WAITLIST
          </a>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-2xl font-semibold mb-10" style={{ color: DARK }}>How does the waitlist work?</h2>
          <div className="flex flex-col gap-6">
            {steps.map((step) => (
              <div key={step.number} className="flex gap-5 items-start" data-testid={`step-waitlist-${step.number}`}>
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm text-white"
                  style={{ background: ORANGE }}
                >
                  {step.number}
                </div>
                <p className="text-sm leading-relaxed pt-2" style={{ color: OLIVE }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section style={{ background: "#f0ece3" }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <div className="flex flex-col gap-10">
            {faqs.map(({ q, a }) => (
              <div key={q} className="rounded-xl p-8" style={{ background: "white" }} data-testid={`faq-${q.slice(0, 20).replace(/\s+/g, '-').toLowerCase()}`}>
                <h3 className="text-base font-semibold mb-3" style={{ color: DARK }}>{q}</h3>
                <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MORE QUESTIONS ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">More questions?</h2>
          <p className="text-white/65 text-sm leading-relaxed mb-6">
            We're here to help. Contact us any time at{" "}
            <a href="mailto:member-services@doromind.com" className="underline text-white/80 hover:text-white transition-colors">
              member-services@doromind.com
            </a>{" "}
            or within the Doro Mind app.
          </p>
          <a
            href="https://app.doromind.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}
            data-testid="button-open-app"
          >
            OPEN THE APP
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
