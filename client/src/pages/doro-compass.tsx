import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { useSEO } from "@/hooks/use-seo";
import { Check, Menu, ChevronDown, MapPin, Phone, Compass } from "lucide-react";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const navLinks = [
  {
    label: "Treatment Options",
    href: "#",
    children: [
      { label: "Doro Care", href: "/treatment-options/doro-care" },
      { label: "Doro Compass", href: "/treatment-options/doro-compass" },
    ],
  },
  {
    label: "Conditions",
    href: "#",
    children: [
      { label: "Psychosis", href: "/conditions/psychosis" },
      { label: "Schizophrenia", href: "/conditions/schizophrenia" },
      { label: "Bipolar Disorder", href: "/conditions/bipolar-disorder" },
      { label: "Weight Management", href: "/conditions/weight-management" },
      { label: "Clozapine", href: "/conditions/clozapine" },
    ],
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Support Groups", href: "/resources/support-groups" },
    ],
  },
  { label: "For Providers", href: "/for-providers" },
  {
    label: "About Doro Mind",
    href: "#",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Team", href: "/about/team" },
      { label: "Careers", href: "/about/careers" },
      { label: "Contact", href: "/about/contact" },
    ],
  },
];

const differences = [
  {
    title: "Expert and Personalized Support for SMI",
    desc: "Our Doro Compass program provides an experienced team to help you manage schizophrenia, psychosis, bipolar disorder, and related conditions. From Clozapine guidance to various therapy approaches, we offer support grounded in clinical expertise and tailored to your needs.",
  },
  {
    title: "Seamless Coordination with Existing Providers",
    desc: "Doro Compass is designed to work with you and your existing providers. It enhances your current care plans and fills in the gaps with specialized insight, coordination, and family support.",
  },
  {
    title: "Family-Centered Approach",
    desc: "We consider the family a crucial part of the care team, which is why Doro Compass is crafted to also help families get the support they need.",
  },
  {
    title: "Nationwide Support",
    desc: "Available to you across every corner of the U.S., this service helps you access resources and connects you to trusted Clozapine providers near you.",
  },
  {
    title: "Flexible Care for Complex or Transitional Situations",
    desc: "Whether preparing for hospital discharge, managing a dual diagnosis, or facing treatment resistance issues, Doro Compass adapts to your situation with steady, thoughtful support.",
  },
];

const testimonials = [
  {
    quote: "Doro Mind has been fantastic at helping our family communicate more effectively. We are making progress in a short time. We love that the staff have lived experience, so they bring a perspective and compassion to the treatment process that many practitioners have not experienced.",
    name: "Family Member",
  },
  {
    quote: "The Doro Mind team is very knowledgeable about schizophrenia, medications, and the many challenges that come along with this condition. It has been invaluable having a team to provide advice on a more in-depth basis than is usually available for our loved ones.",
    name: "Family Member",
  },
];

const offerings = [
  {
    title: "Enhance Existing Care with Our Specialized Expertise",
    desc: "We don't replace your current providers; we collaborate with them to ensure a consistent, well-rounded care plan. Our team complements your loved one's treatment plan with specialized insight and guidance that is focused on serious mental illness to support their overall well-being and long-term stability.",
  },
  {
    title: "Help Locate Clozapine Providers Near You",
    desc: "Clozapine is an effective medication for treating SMIs but it's often difficult to access. We connect you with expert providers near you who are familiar with this medication and know how to manage it safely.",
  },
  {
    title: "Coordinate Medication Management and Treatment Plans",
    desc: "We help you navigate complex treatment regimens, monitor progress, and adjust care as needed. Our team can also help monitor and manage side effects, offering strategies to improve overall health and well-being.",
  },
  {
    title: "Assist Families with Hospital Discharge Planning",
    desc: "The care for loved ones does not end after discharge from the hospital. We support families during this time by helping to create a structured, sustainable plan for providing care at home and easing the shift back to daily life.",
  },
  {
    title: "Provide Education and Tools Tailored to Your Needs",
    desc: "Whether you're trying to better understand a diagnosis, communicate with healthcare providers, or manage day-to-day care, we give you the resources and clarity you need based on your individual needs.",
  },
];

const whobenefits = [
  "Caring for a loved one with schizophrenia, psychosis, or bipolar disorder",
  "Seeking specialized support or help for navigating Clozapine treatment",
  "Preparing for or managing a hospital discharge",
  "Trying to understand mental health care options for SMI and looking for local resources",
];

export default function DoroCompass() {
  useSEO({
    title: "Doro Compass | Nationwide SMI Guidance & Family Support | Doro Mind",
    description: "Doro Compass offers expert guidance, care coordination, and family support for serious mental illness anywhere in the U.S. Get help navigating schizophrenia, bipolar disorder, Clozapine, and more.",
    canonical: "https://doromind.com/treatment-options/doro-compass",
    ogTitle: "Doro Compass | SMI Guidance Nationwide | Doro Mind",
    ogDescription: "Expert guidance and steady support for families navigating serious mental illness — available anywhere in the U.S.",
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
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={e => link.children && e.preventDefault()}>
                  {link.label}
                  {link.children && <ChevronDown size={13} className="opacity-60 mt-0.5" />}
                </a>
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-1 min-w-[220px]">
                    <div className="rounded-lg shadow-xl overflow-hidden border border-white/10" style={{ background: "#1E2822" }}>
                      {link.children.map(child => (
                        <a key={child.label} href={child.href}
                          className="block px-4 py-2.5 text-sm text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                          data-testid={`link-nav-${child.label.toLowerCase().replace(/\s+/g, '-')}`}>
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
              style={{ background: ORANGE }} data-testid="button-get-support">
              GET SUPPORT
            </a>
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="text-xs font-semibold tracking-wide transition-opacity hover:opacity-80"
              style={{ color: ORANGE }} data-testid="link-book-call">
              BOOK A CALL &rsaquo;
            </a>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileOpen(o => !o)} data-testid="button-mobile-menu">
            <Menu size={24} />
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-1 border-t border-white/10" style={{ background: DARK }}>
            {navLinks.map(link => (
              <div key={link.label}>
                <button
                  className="w-full flex items-center justify-between text-white/85 text-sm py-2.5 border-b border-white/10"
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
                        className="text-white/65 text-sm py-2 border-b border-white/5 hover:text-white/90 transition-colors">
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded text-white text-sm font-semibold text-center mt-3"
              style={{ background: ORANGE }}>
              GET SUPPORT
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <p className="text-white/60 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Treatment Options</p>
          <h1 className="text-white text-4xl md:text-5xl font-semibold leading-tight mb-6 max-w-2xl">
            Doro Compass
          </h1>
          <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-2xl">
            Expert guidance and steady support for families navigating serious mental illness — available nationwide.
          </p>
          <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }} data-testid="button-hero-cta">
            GET STARTED
          </a>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-lg leading-relaxed mb-5" style={{ color: DARK }}>
            Doro Compass offers families increased access to experts who provide scientifically informed care for loved ones with serious mental illness (SMI). Through Doro Compass, our team offers timely guidance and steady support to families nationwide.
          </p>
          <p className="text-lg leading-relaxed mb-5" style={{ color: DARK }}>
            Whether you're managing hospital transitions, seeking a Clozapine provider in your area, or trying to understand the next steps for care, Doro Compass can help.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: OLIVE }}>
            At Doro Mind, we understand that caregivers are essential partners in the recovery of your loved ones struggling with schizophrenia, psychosis, bipolar disorder, and related conditions. Our services are designed with families in mind, offering one-to-one personalized guidance, easy-to-schedule meetings, care option reviews, and much more.
          </p>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Overview of Doro Compass</p>
            <h2 className="text-3xl font-semibold text-white mb-5">Guidance for families, wherever you are.</h2>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              Doro Compass is for individuals and families looking to enhance the current SMI care with specialized support. Serious mental illnesses are complex, long-term conditions that often require more than routine care. They demand a coordinated, expert approach that addresses not just medication and symptoms but also the social, emotional, and practical challenges families face daily.
            </p>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              Our service is designed for families who need guidance anywhere in the U.S., even if you already have a provider.
            </p>
            <p className="text-white/75 text-sm leading-relaxed">
              Doro Compass offers a safe space where you can understand what's happening, explore treatment options, and make informed, thoughtful choices — with expert advice, local care coordination, and practical tools to help you move forward with confidence.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full flex items-center justify-center" style={{ background: MID }}>
              <Compass size={72} color="rgba(255,255,255,0.2)" strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT MAKES IT DIFFERENT ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>What Sets Us Apart</p>
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>What Makes Doro Compass Different</h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: OLIVE }}>
            Too often, care for serious mental illness is fragmented, hard to access, or burdened by social stigma. At Doro Mind, we want to change that by delivering expert guidance and family-centered support wherever you are.
          </p>
          <div className="flex flex-col gap-6">
            {differences.map(({ title, desc }) => (
              <div key={title} className="flex gap-5 items-start">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: DARK2 }}>
                  <Check size={15} color="white" strokeWidth={2.5} />
                </div>
                <div>
                  <p className="font-semibold mb-1" style={{ color: DARK }}>{title}</p>
                  <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl p-8" style={{ background: DARK2 }}>
            <p className="text-white/80 text-sm leading-relaxed">
              At Doro Mind, we believe that recovery is possible for serious mental illness. However, no one should have to manage the uncertainty, stress, and complexity of that journey alone. Through Doro Compass, we walk alongside you, offering expert guidance, practical tools, and compassionate support.
            </p>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold text-white mb-10">What Doro Members Are Saying</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-xl p-8" style={{ background: MID }}>
                <div className="text-4xl font-serif mb-4 leading-none" style={{ color: ORANGE }}>&ldquo;</div>
                <p className="text-white/90 text-sm leading-relaxed mb-5">{t.quote}</p>
                <p className="text-white/55 text-xs font-medium">— {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT WE OFFER ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Our Services</p>
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>What We Offer Through Doro Compass</h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: OLIVE }}>
            Through Doro Compass, you receive practical resources and compassionate support, making caring for an SMI diagnosis more manageable.
          </p>
          <div className="flex flex-col gap-0 border border-gray-200 rounded-2xl overflow-hidden">
            {offerings.map(({ title, desc }, i) => (
              <div key={title}
                className={`px-8 py-7 ${i < offerings.length - 1 ? "border-b border-gray-200" : ""}`}
                style={{ background: i % 2 === 0 ? "white" : CREAM }}>
                <h3 className="font-semibold mb-2" style={{ color: DARK }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO BENEFITS ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Is Doro Compass Right For You?</p>
          <h2 className="text-3xl font-semibold text-white mb-4">Who Benefits from Doro Compass</h2>
          <p className="text-white/70 text-base mb-10">
            Doro Compass is accessible from anywhere in the U.S. and is designed for families facing the complex realities of serious mental illness. Doro Compass is especially helpful if you are:
          </p>
          <div className="flex flex-col gap-4 mb-10">
            {whobenefits.map((item, i) => (
              <div key={i} className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-0.5" style={{ background: MID }}>
                  <Check size={15} color="white" strokeWidth={2.5} />
                </div>
                <p className="text-white/85 text-sm leading-relaxed pt-1">{item}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-8" style={{ background: MID }}>
            <p className="text-white/80 text-sm leading-relaxed">
              No matter where you are in the treatment journey, Doro Compass offers compassionate, evidence-based guidance and practical tools to help your loved one move forward.
            </p>
          </div>
        </div>
      </section>

      {/* ── HOW TO GET STARTED ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Getting Started</p>
            <h2 className="text-3xl font-semibold mb-5" style={{ color: DARK }}>How to Start with Doro Compass</h2>
            <p className="text-base leading-relaxed mb-5" style={{ color: OLIVE }}>
              Getting started with Doro Compass is simple. During your <strong style={{ color: DARK }}>first free session</strong>, you speak with one of our care guides who will learn more about your situation, answer your questions, and help determine whether Doro Compass is the right fit for your needs.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
              Doro Compass is a flexible, month-to-month membership designed to adapt as your needs evolve. You don't have to figure it all out alone — with Doro Compass, you will always have a trusted guide by your side.
            </p>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-get-started">
              GET STARTED
            </a>
          </div>
          <div className="flex flex-col gap-5">
            {[
              { n: "1", step: "Free First Session", desc: "Speak with one of our care guides who will learn about your situation and answer your questions." },
              { n: "2", step: "Complete Intake & Enroll", desc: "Complete a brief intake form and officially enroll in the flexible month-to-month membership." },
              { n: "3", step: "Meet Your Dedicated Guide", desc: "You'll be matched with a guide to navigate the challenges of serious mental illness with expert, coordinated support." },
            ].map(({ n, step, desc }) => (
              <div key={n} className="flex gap-4 items-start">
                <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm text-white" style={{ background: DARK2 }}>{n}</div>
                <div>
                  <p className="font-semibold mb-0.5" style={{ color: DARK }}>{step}</p>
                  <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold text-white mb-4">Contact Us to Get Started with Doro Compass</h2>
          <p className="text-white/70 text-base leading-relaxed mb-4">
            At Doro Mind, we understand how overwhelming and isolating it can feel to navigate serious mental illness, especially when you're trying to find the right care or make important decisions for a loved one.
          </p>
          <p className="text-white/70 text-base leading-relaxed mb-8">
            We created Doro Compass to offer clarity in uncertain moments, explore the right treatment options, and provide expert guidance when you need it most.
          </p>
          <div className="flex justify-center">
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-contact-cta">
              GET STARTED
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
                  style={{ background: ORANGE }}>
                  SEND
                </button>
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
