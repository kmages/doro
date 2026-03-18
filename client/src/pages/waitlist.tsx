import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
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
        Yes. If anything changes—such as your availability, contact information, or program preference—email us anytime using{" "}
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

  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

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

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-4 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
                <span className="text-white font-bold text-lg tracking-wide">Doro Mind</span>
              </div>
              <div className="flex items-start gap-2 mb-2">
                <MapPin size={14} color="rgba(255,255,255,0.5)" className="mt-0.5 flex-shrink-0" />
                <p className="text-white/50 text-xs leading-relaxed">418 Broadway, #5249<br />Albany, NY 12207</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} color="rgba(255,255,255,0.5)" />
                <a href="tel:8885353676" className="text-white/50 text-xs hover:text-white/70">(888) 535-3676</a>
              </div>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Links</p>
              <ul className="space-y-2">
                {navLinks.map(link => (
                  <li key={link.label}>
                    <a href={link.href} className="text-white/60 text-sm hover:text-white transition-colors">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Legal</p>
              <ul className="space-y-2">
                <li><a href="/terms-of-service" className="text-white/60 text-sm hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/privacy-policy" className="text-white/60 text-sm hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/waitlist" className="text-white/60 text-sm hover:text-white transition-colors">Waitlist</a></li>
              </ul>
            </div>
            <div>
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Contact Us</p>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-white/40 block mb-1">Name *</label>
                    <input type="text" value={footerForm.name} onChange={e => setFooterForm({ ...footerForm, name: e.target.value })}
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 block mb-1">Email *</label>
                    <input type="email" value={footerForm.email} onChange={e => setFooterForm({ ...footerForm, email: e.target.value })}
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Phone *</label>
                  <input type="tel" value={footerForm.phone} onChange={e => setFooterForm({ ...footerForm, phone: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Message *</label>
                  <input type="text" value={footerForm.message} onChange={e => setFooterForm({ ...footerForm, message: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50" />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={footerForm.mailing} onChange={e => setFooterForm({ ...footerForm, mailing: e.target.checked })}
                    className="w-4 h-4" style={{ accentColor: ORANGE }} />
                  <span className="text-sm text-white/60">Join our mailing list</span>
                </label>
                <button className="px-6 py-2 rounded text-white text-sm font-semibold w-fit transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }}>
                  SEND
                </button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-white/35 text-xs">2026 All Rights Reserved</p>
            <div className="flex gap-4">
              <a href="/privacy-policy" className="text-white/35 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="/terms-of-service" className="text-white/35 text-xs hover:text-white/60 transition-colors">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
