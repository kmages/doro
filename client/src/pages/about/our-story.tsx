import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, MapPin, Phone, Heart, Users, Shield, Zap } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const navLinks = [
  {
    label: "Treatment Options", href: "#",
    children: [
      { label: "Doro Care", href: "/treatment-options/doro-care" },
      { label: "Doro Compass", href: "/treatment-options/doro-compass" },
    ],
  },
  {
    label: "Conditions", href: "#",
    children: [
      { label: "Psychosis", href: "/conditions/psychosis" },
      { label: "Schizophrenia", href: "/conditions/schizophrenia" },
      { label: "Bipolar Disorder", href: "/conditions/bipolar-disorder" },
      { label: "Weight Management", href: "/conditions/weight-management" },
      { label: "Clozapine", href: "/conditions/clozapine" },
    ],
  },
  {
    label: "Resources", href: "#",
    children: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Support Groups", href: "/resources/support-groups" },
    ],
  },
  { label: "For Providers", href: "/for-providers" },
  {
    label: "About Doro Mind", href: "#",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Team", href: "/about/team" },
      { label: "Careers", href: "/about/careers" },
      { label: "Contact", href: "/about/contact" },
    ],
  },
];

const pillars = [
  {
    icon: Users,
    title: "Families Are Central",
    body: "Decades of research confirm what caregivers already know: family involvement is a key factor in meaningful, long-term recovery. We partner with families from day one — supporting the entire family unit, not just your loved one with SMI.",
  },
  {
    icon: Shield,
    title: "Expert in Complex SMI",
    body: "We specialize in treating complex serious mental illnesses — schizophrenia, schizoaffective disorder, and related psychotic conditions. Our team brings deep clinical knowledge, lived experience, and compassionate care to every stage of the recovery journey.",
  },
  {
    icon: Heart,
    title: "Whole-Person Care",
    body: "Mental health recovery is connected to physical health, daily routines, medication side effects, relationships, and a sense of purpose. We take a whole-person approach — clinically effective, practical, and deeply compassionate.",
  },
  {
    icon: Zap,
    title: "Flexible When You Need It",
    body: "Life with SMI is unpredictable. We offer in-person care in the Greater New York area and virtual support available nationwide — responsive, timely, and easy to reach whenever you need us most.",
  },
];

export default function OurStory() {
  useSEO({
    title: "Our Story | About Doro Mind | Mental Health for SMI Families",
    description: "Learn how Doro Mind was founded by Mimi Liu and Brady Richards — two people who lived the challenges of serious mental illness within their own families and built the support system they wished they had.",
    canonical: "https://doromind.com/about/story",
    ogTitle: "Our Story | Doro Mind",
    ogDescription: "Founded by Mimi Liu and Brady Richards, Doro Mind was built to make meaningful recovery the norm for people with serious mental illness.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  return (
    <div className="min-h-screen font-sans" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 35%, ${CREAM} 100%)` }}>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50" style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 flex-shrink-0" data-testid="link-logo">
            <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
            <span className="text-white font-bold tracking-[0.2em] text-lg uppercase">Doro Mind</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <div key={link.label} className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}>
                <a href={link.href}
                  className="flex items-center gap-1 text-white/85 hover:text-white text-sm transition-colors px-3 py-2 rounded"
                  onClick={e => link.children && e.preventDefault()}>
                  {link.label}
                  {link.children && <ChevronDown size={13} className="opacity-60 mt-0.5" />}
                </a>
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-1 min-w-[220px]">
                    <div className="rounded-lg shadow-xl overflow-hidden border border-white/10" style={{ background: "#1E2822" }}>
                      {link.children.map(child => (
                        <a key={child.label} href={child.href}
                          className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                          {child.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="hidden md:flex flex-col items-end gap-1 flex-shrink-0">
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: ORANGE }}>GET SUPPORT</a>
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="text-xs font-semibold tracking-wide transition-opacity hover:opacity-80"
              style={{ color: ORANGE }}>BOOK A CALL &rsaquo;</a>
          </div>
          <button className="md:hidden text-white" onClick={() => setMobileOpen(o => !o)}>
            <Menu size={24} />
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-1 border-t border-white/10" style={{ background: DARK }}>
            {navLinks.map(link => (
              <div key={link.label}>
                <button className="w-full flex items-center justify-between text-white/85 text-sm py-2.5 border-b border-white/10"
                  onClick={() => {
                    if (link.children) setMobileExpanded(mobileExpanded === link.label ? null : link.label);
                    else window.location.href = link.href;
                  }}>
                  <span>{link.label}</span>
                  {link.children && <ChevronDown size={14} className={`transition-transform ${mobileExpanded === link.label ? "rotate-180" : ""}`} />}
                </button>
                {link.children && mobileExpanded === link.label && (
                  <div className="pl-4 flex flex-col gap-0">
                    {link.children.map(child => (
                      <a key={child.label} href={child.href}
                        className="text-white/65 text-sm py-2 border-b border-white/5 hover:text-white/90 transition-colors">{child.label}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded text-white text-sm font-semibold text-center mt-3"
              style={{ background: ORANGE }}>GET SUPPORT</a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-28">
          <p className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase mb-4">About Doro Mind</p>
          <h1 className="text-white text-5xl md:text-6xl font-semibold leading-tight mb-8 max-w-2xl">
            Our Story
          </h1>
          {/* Mission callout */}
          <div className="max-w-2xl border-l-4 pl-6" style={{ borderColor: ORANGE }}>
            <p className="text-white/85 text-xl leading-relaxed">
              We are on a mission to make meaningful recovery the norm for people with serious mental illness. We understand recovery doesn't happen in isolation — it is a team sport, including strong, supported caregivers.
            </p>
          </div>
        </div>
      </section>

      {/* ── MEANINGFUL RECOVERY DEFINITION ── */}
      <section style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE }}>What We Mean by Recovery</p>
            <h2 className="text-3xl font-semibold mb-5" style={{ color: DARK }}>Meaningful Recovery</h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: OLIVE }}>
              Meaningful recovery is a holistic, goal-oriented restoration of quality of life and daily functioning — where an individual has a sense of purpose and self, enabling them to form relationships and be a productive member of their community and society.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              It aims to produce vital individuals with optimal physical functioning, free from pain both physically and emotionally, enjoying long and fulfilling lives.
            </p>
          </div>
          <div className="rounded-2xl p-8" style={{ background: DARK2 }}>
            <p className="text-white/80 text-base leading-relaxed mb-5">
              Our team offers more than services — we offer a partnership. Whether you're looking for answers, stability, or simply someone who understands what you're going through, we are here to help.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              We provide direct access to expert providers, compassionate guidance tailored to your situation, and a care team that believes recovery is possible with the right support, at the right time.
            </p>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS / OUR STORY ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE }}>How It Started</p>
          <h2 className="text-3xl font-semibold mb-10" style={{ color: DARK }}>Founded by People Who Lived It</h2>
          <div className="grid md:grid-cols-2 gap-10 mb-12">
            {/* Mimi */}
            <div className="rounded-2xl overflow-hidden" style={{ background: DARK2 }}>
              <div className="h-3" style={{ background: ORANGE }} />
              <div className="p-8">
                <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: ORANGE }}>Co-Founder</p>
                <h3 className="text-2xl font-semibold text-white mb-4">Mimi Liu</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Mimi has walked alongside a loved one through the complexities of diagnosis, treatment, and the pursuit of recovery. Her personal experience shaped her understanding of what families truly need — and what the system too often fails to provide.
                </p>
              </div>
            </div>
            {/* Brady */}
            <div className="rounded-2xl overflow-hidden" style={{ background: DARK2 }}>
              <div className="h-3" style={{ background: ORANGE }} />
              <div className="p-8">
                <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: ORANGE }}>Co-Founder</p>
                <h3 className="text-2xl font-semibold text-white mb-4">Brady Richards</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Brady has navigated serious mental illness within his own family — living firsthand the isolation, confusion, and hope that come with caring for a loved one with SMI. That lived experience is at the core of how Doro Mind approaches care.
                </p>
              </div>
            </div>
          </div>
          {/* Story prose */}
          <div className="max-w-3xl mx-auto">
            <p className="text-base leading-relaxed mb-5" style={{ color: DARK }}>
              Together, Mimi and Brady shared a simple but powerful mission: to build the kind of support system they wished they had — one that combines clinical excellence with real-world understanding.
            </p>
            <p className="text-base leading-relaxed mb-5" style={{ color: OLIVE }}>
              When they looked at the state of mental health care, they weren't just seeing a broken system — they were seeing the pockets of hope hidden within it. Individual practitioners, programs, and treatment protocols with clear, outsized results. Recovery rates as high as 70% or more with the right care.
            </p>
            <p className="text-base leading-relaxed mb-10" style={{ color: OLIVE }}>
              Doro Mind was created to dramatically increase access to these approaches. Their belief, grounded in evidence, is that recovery is not only possible but achievable — with the right care, guidance, and support system in place.
            </p>
            {/* Pullquote */}
            <div className="rounded-2xl p-8 text-center" style={{ background: DARK }}>
              <p className="text-xl md:text-2xl font-semibold text-white leading-snug mb-4">
                &ldquo;A diagnosis doesn't have to define a person. Nor does it define your role as a caregiver.&rdquo;
              </p>
              <p className="text-sm" style={{ color: ORANGE }}>— Mimi Liu &amp; Brady Richards, Co-Founders</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE DORO MIND ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Why Doro Mind</p>
          <h2 className="text-3xl font-semibold text-white mb-4">Built Around Your Family's Journey</h2>
          <p className="text-white/65 text-base leading-relaxed mb-10 max-w-2xl">
            Life with SMI is unpredictable, emotional, and intensely challenging. Through our programs — Doro Care and Doro Compass — we tailor our approach to your family's unique journey, providing expert guidance, compassionate care, and steady, practical support for lasting recovery.
          </p>
          <div className="grid md:grid-cols-2 gap-5">
            {pillars.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl p-7 flex gap-5 items-start" style={{ background: MID }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: DARK2 }}>
                  <Icon size={18} color={ORANGE} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-2">{title}</h3>
                  <p className="text-white/65 text-sm leading-relaxed">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOZAPINE / EASE ── */}
      <section style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Clinical Expertise</p>
            <h2 className="text-3xl font-semibold mb-5" style={{ color: DARK }}>Deep Experience with Clozapine &amp; the EASE Protocol</h2>
            <p className="text-base leading-relaxed mb-4" style={{ color: OLIVE }}>
              At Doro Mind, we bring deep expertise in managing serious mental illnesses through Clozapine — a medication known for its effectiveness when other treatments have failed. Our approach is built around the EASE Protocol, a comprehensive, evidence-based framework for Clozapine management that maximizes its benefits while minimizing risks.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              We understand the complexities of Clozapine therapy, and our approach ensures safety, stability, and meaningful recovery for your loved one.
            </p>
          </div>
          <div className="rounded-2xl p-8" style={{ background: CREAM }}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: DARK }}>Medical Director</p>
            <h3 className="text-xl font-semibold mb-3" style={{ color: DARK }}>Dr. Robert Laitman, MD</h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: OLIVE }}>
              Dr. Laitman is a recognized expert in Clozapine management with over 20 years of experience in psychiatric care and a personal commitment to advancing treatment for SMI.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>
              Through the EASE Protocol, Dr. Laitman provides personalized, precise care to ensure that your loved one receives the full benefits of Clozapine while closely managing its side effects.
            </p>
            <a href="/treatment-options/doro-care"
              className="inline-block mt-5 text-xs font-bold tracking-wide transition-opacity hover:opacity-75"
              style={{ color: ORANGE }}>
              LEARN ABOUT DORO CARE &rsaquo;
            </a>
          </div>
        </div>
      </section>

      {/* ── WHOLE-PERSON FOCUS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Our Philosophy</p>
              <h2 className="text-3xl font-semibold" style={{ color: DARK }}>Whole-Person Focus</h2>
            </div>
            <div className="md:col-span-2 flex flex-col gap-5">
              <p className="text-base leading-relaxed" style={{ color: DARK }}>
                At Doro Mind, we believe that every family deserves world-class care for serious mental illness. SMI care should not just aim to manage symptoms but also support meaningful, lasting recovery.
              </p>
              <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
                Our team recognizes that mental health recovery is connected to physical health, daily routines, medication side effects, relationships, and a sense of purpose. We try to understand the full picture of your loved one's life so that treatment is not only clinically effective but also practical and compassionate.
              </p>
              <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
                We pay close attention to side-effect management and prioritize physical health — offering support for nutrition, sleep, metabolic health, and movement. Recovery is about more than the mind. It is about helping your loved one feel better in every sense and giving them a real chance at reclaiming the life they deserve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── STAT BANNER ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold mb-2" style={{ color: ORANGE }}>70%+</p>
              <p className="text-white/60 text-sm leading-snug">recovery rates possible with the right care and approach</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2" style={{ color: ORANGE }}>20+</p>
              <p className="text-white/60 text-sm leading-snug">years of Clozapine expertise from Dr. Robert Laitman, MD</p>
            </div>
            <div>
              <p className="text-4xl font-bold mb-2" style={{ color: ORANGE }}>50 States</p>
              <p className="text-white/60 text-sm leading-snug">virtual support available nationwide through Doro Compass</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>Contact Us Today</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            If you're caring for a loved one with a serious mental illness, you don't have to do it alone. At Doro Mind, we offer expert guidance, compassionate support, and a care team that walks with you on your loved one's recovery journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-get-started">
              GET STARTED
            </a>
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded font-semibold text-sm transition-opacity hover:opacity-90 border-2"
              style={{ borderColor: DARK2, color: DARK2 }} data-testid="button-book-call">
              BOOK A CALL
            </a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
                <span className="text-white font-bold tracking-[0.2em] text-lg uppercase">Doro Mind</span>
              </div>
              <p className="text-white/80 text-sm font-semibold leading-snug mb-4">Take the First Step Towards<br />Hope and Stability</p>
              <div className="flex items-start gap-2 mb-2">
                <MapPin size={14} color="rgba(255,255,255,0.5)" className="mt-0.5 flex-shrink-0" />
                <p className="text-white/55 text-xs">418 Broadway, #5249<br />Albany, NY 12207</p>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} color="rgba(255,255,255,0.5)" />
                <p className="text-white/55 text-xs">Phone (888) 535-3676</p>
              </div>
            </div>
            <div>
              <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-5">Links</p>
              <div className="flex flex-col gap-3">
                {navLinks.map(link => (
                  <div key={link.label}>
                    <a href={link.href} className="text-white/70 text-sm hover:text-white transition-colors">{link.label}</a>
                    {link.children && (
                      <div className="mt-1 ml-3 flex flex-col gap-1">
                        {link.children.map(child => (
                          <a key={child.label} href={child.href} className="text-white/40 text-xs hover:text-white/70 transition-colors">{child.label}</a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-5">Contact Us</p>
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
                  style={{ background: ORANGE }}>SEND</button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-white/35 text-xs">2026 All Rights Reserved</p>
            <div className="flex gap-4">
              <a href="#" className="text-white/35 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="#" className="text-white/35 text-xs hover:text-white/60 transition-colors">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
