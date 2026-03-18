import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import { useSEO } from "@/hooks/use-seo";
import { MapPin, Phone } from "lucide-react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const registerSteps = [
  {
    number: "1",
    content: (
      <>Go to{" "}<a href="https://app.doromind.com/" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: ORANGE }}>https://app.doromind.com/</a></>
    ),
  },
  {
    number: "2",
    content: <>We recommend signing in with Google or Apple for simpler setup, otherwise click <strong>"Register &amp; learn more about Doro Mind"</strong></>,
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4ebdad038f04e5d8889e1_acct-mgmt-registration.png",
    imgAlt: "Registration screen showing Google, Apple and email sign-in options",
  },
  {
    number: "3",
    content: <>Upon successful account creation, you'll see subscription options.</>,
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4eef881022e43088e6e0e_acct-mgmt-main.png",
    imgAlt: "Subscription options screen after account creation",
  },
  {
    number: "4",
    content: (
      <>Before subscribing to a service, check to see if you qualify for financial assist by{" "}
      <a href="https://app.doromind.com/grant-application" target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: ORANGE }}>applying for a grant</a>.
      See detailed steps in the <a href="#grant-steps" className="underline font-semibold" style={{ color: ORANGE }}>next section</a>.</>
    ),
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4ec2087e457b5e30685f0_fin-assistance.png",
    imgAlt: "Financial assistance application link on the portal",
  },
  {
    number: "5",
    content: (
      <>Select a Doro Mind service subscription after your grant status has been decided (e.g. approved, not qualified).
      <br /><br />
      If you applied for a grant and it was approved, your grant amount will automatically be applied to the applicable subscription option. The following is an example screenshot of what an applied grant would look like for Doro Coach:</>
    ),
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f53ed86d0aa403682548_doro-coach-grant-discount.png",
    imgAlt: "Subscription screen showing grant discount applied to Doro Coach",
  },
  {
    number: "6",
    content: <>Link your payment type of choice</>,
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f5d40ed7ce663fdb6c0a_3bc4df3a161bae3fee9286c30b9a2121_doro-coach-payment-full-price.png",
    imgAlt: "Payment method selection screen",
  },
  {
    number: "7",
    content: <>Manage payment details by scrolling to the <strong>"Payment Methods"</strong> section. This is also where you can cancel your subscription.</>,
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f7a83f3c2a85d822f78d_manage-payment-cancel.png",
    imgAlt: "Payment methods section showing cancel subscription option",
  },
];

const grantSteps = [
  {
    number: "1",
    content: <>Input the required information: your name and household information, which is used to determine grant eligibility and amount.</>,
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f1d9ab368cb672f5fda9_4b788f18b77e9dee459b488c4a09f751_grant-info-name.png",
    imgAlt: "Grant application form showing name and household information fields",
  },
  {
    number: "2",
    content: (
      <><strong>Submit proof of household income</strong> – drag and drop or click the +Select Files button to upload a primary income document, such as your most recent W2 Form.
      <br /><br />
      Only 1 primary document is required, you do not need to submit all types. The following is an example of successful document upload.</>
    ),
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f8935e15888b0e15f7a1_income-verification.png",
    imgAlt: "Successful income document upload confirmation screen",
  },
  {
    number: "3",
    content: (
      <>Once you submit your application, you'll see a confirmation that your grant is under review.
      <br /><br />
      Our team will review and make a decision within <strong>3 business days</strong>. You can still edit your application or add supplementary documentation (like income verification) while it's under review.</>
    ),
    img: "https://cdn.prod.website-files.com/66a046d5489b9eeeb22ca6f8/68b4f962747a7ae841080bf3_grant-under-review.png",
    imgAlt: "Grant under review confirmation screen",
  },
];

function StepBlock({ step }: { step: typeof registerSteps[0] }) {
  return (
    <div className="flex gap-5 items-start" data-testid={`step-${step.number}`}>
      <div
        className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm text-white mt-0.5"
        style={{ background: ORANGE }}
      >
        {step.number}
      </div>
      <div className="flex-1">
        <p className="text-sm leading-relaxed mb-4" style={{ color: OLIVE }}>{step.content}</p>
        {"img" in step && step.img && (
          <div className="rounded-xl overflow-hidden border border-black/5 shadow-sm bg-white">
            <img
              src={step.img}
              alt={step.imgAlt}
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function MemberPortalGuide() {
  useSEO({
    title: "Member Portal Guide | Doro Mind",
    description: "Learn how to create your Doro Mind account, apply for financial assistance, subscribe to a service, and manage your membership and billing.",
  });

  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  return (
    <div className="min-h-screen font-sans" style={{ background: CREAM }}>
      <SiteHeader />

      {/* ── HERO ── */}
      <div className="pt-16">
        <div style={{ background: DARK }} className="py-20 px-6 text-center">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE }}>Support Guide</p>
          <h1 className="text-4xl md:text-5xl font-semibold text-white mb-6 max-w-3xl mx-auto leading-tight">
            Membership Portal:<br />Account &amp; Subscription Management
          </h1>
          <p className="text-white/65 text-base max-w-2xl mx-auto leading-relaxed">
            Create your Doro Mind account, apply for income-based financial assistance, subscribe to the right service for your family, and manage your membership and billing preferences.
          </p>
          <a
            href="https://app.doromind.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}
            data-testid="button-open-portal"
          >
            OPEN MEMBER PORTAL
          </a>
        </div>
      </div>

      {/* ── TABLE OF CONTENTS ── */}
      <div style={{ background: "#f0ece3" }} className="border-b border-black/5">
        <div className="max-w-3xl mx-auto px-6 py-6 flex flex-wrap gap-4">
          <a href="#register" className="text-sm font-semibold px-4 py-2 rounded-full border transition-colors hover:text-white"
            style={{ borderColor: DARK, color: DARK }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = DARK; (e.currentTarget as HTMLElement).style.color = "white"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = DARK; }}
          >
            Register an account
          </a>
          <a href="#grant-steps" className="text-sm font-semibold px-4 py-2 rounded-full border transition-colors"
            style={{ borderColor: DARK, color: DARK }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = DARK; (e.currentTarget as HTMLElement).style.color = "white"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = DARK; }}
          >
            Apply for a grant
          </a>
        </div>
      </div>

      {/* ── REGISTER AN ACCOUNT ── */}
      <section id="register" style={{ background: CREAM }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-1 h-8 rounded-full" style={{ background: ORANGE }} />
            <h2 className="text-2xl font-semibold" style={{ color: DARK }}>Register an account</h2>
          </div>
          <p className="text-sm mb-10 ml-4 pl-3" style={{ color: OLIVE, borderLeft: `3px solid transparent` }}>
            The email you use for membership registration will be the <strong>same email to log into the{" "}
            <a href="/resources/blog" className="underline" style={{ color: ORANGE }}>Doro Mind App</a></strong>.
          </p>
          <div className="flex flex-col gap-10">
            {registerSteps.map((step) => <StepBlock key={step.number} step={step} />)}
          </div>
        </div>
      </section>

      {/* ── APPLY FOR A GRANT ── */}
      <section id="grant-steps" style={{ background: "#f0ece3" }}>
        <div className="max-w-3xl mx-auto px-6 py-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 rounded-full" style={{ background: ORANGE }} />
            <h2 className="text-2xl font-semibold" style={{ color: DARK }}>Apply for a grant</h2>
          </div>
          <p className="text-sm mb-10 ml-4" style={{ color: OLIVE }}>
            We provide grants to make expert care for psychosis more accessible to families who would otherwise be unable to afford it.
          </p>
          <div className="flex flex-col gap-10">
            {grantSteps.map((step) => <StepBlock key={step.number} step={step} />)}
          </div>
        </div>
      </section>

      {/* ── HAVING TROUBLE ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">Having trouble registering or subscribing?</h2>
          <p className="text-white/65 text-sm leading-relaxed">
            Contact us at{" "}
            <a href="mailto:support@doromind.com" className="underline text-white/80 hover:text-white transition-colors font-semibold">
              support@doromind.com
            </a>
          </p>
          <a
            href="https://app.doromind.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}
            data-testid="button-go-to-portal"
          >
            GO TO PORTAL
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
              <p className="text-white/40 text-xs font-semibold uppercase tracking-widest mb-4">Resources</p>
              <ul className="space-y-2">
                <li><a href="/terms-of-service" className="text-white/60 text-sm hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="/privacy-policy" className="text-white/60 text-sm hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="/waitlist" className="text-white/60 text-sm hover:text-white transition-colors">Waitlist</a></li>
                <li><a href="/member-portal-guide" className="text-white/60 text-sm hover:text-white transition-colors">Member Portal Guide</a></li>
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
            <div className="flex gap-4 flex-wrap justify-center">
              <a href="/privacy-policy" className="text-white/35 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="/terms-of-service" className="text-white/35 text-xs hover:text-white/60 transition-colors">Terms and Conditions</a>
              <span className="text-white/20">|</span>
              <a href="/waitlist" className="text-white/35 text-xs hover:text-white/60 transition-colors">Waitlist</a>
              <span className="text-white/20">|</span>
              <a href="/member-portal-guide" className="text-white/35 text-xs hover:text-white/60 transition-colors">Member Portal Guide</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
