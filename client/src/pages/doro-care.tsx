import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { useSEO } from "@/hooks/use-seo";
import {
  Check, Menu, ChevronDown, MapPin, Phone, Users
} from "lucide-react";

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
  { label: "Resources", href: "#", children: [
    { label: "Blog", href: "/resources/blog" },
    { label: "Support Groups", href: "/resources/support-groups" },
  ]},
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

const advantages = [
  {
    title: "Clozapine Expertise with Proven Protocols",
    desc: "Our Medical Director, Dr. Robert Laitman, is internationally recognized for pioneering an evidence-based approach to SMI treatment with Clozapine. With decades of experience, Dr. Laitman has developed safe, effective strategies for using Clozapine to help people with SMI achieve lasting recovery.",
  },
  {
    title: "Deep Understanding of Complex Conditions",
    desc: "We specialize in the treatment of severe mental health illnesses like schizophrenia, psychosis, and related conditions. These complex conditions need more support than standard care; they demand clinical expertise, steady patience, and a nuanced understanding of the impact of everyday life.",
  },
  {
    title: "Compassionate, Whole-Person Care",
    desc: "We don't just manage the symptoms of SMI. We focus on improving the overall well-being of your loved one for sustained, meaningful recovery.",
  },
  {
    title: "Partnership with Families",
    desc: "We recognize that families play a vital role in the care of a loved one living with serious mental illness. That's why we collaborate closely with you as part of the core care team, valuing your perspective, honoring your experience, and providing the support you need.",
  },
  {
    title: "Flexible, Accessible Support",
    desc: "At Doro Mind, we remove the barriers to care with convenient virtual sessions that fit your schedule. Unlike many programs with long waitlists or narrow eligibility, we offer support when you need it.",
  },
];

const offerings = [
  {
    title: "Thorough Psychiatric Evaluations for a Complete Picture",
    desc: "Effective treatment begins with understanding the whole story, not just the immediate symptoms. Our team takes the time to learn about your loved one's medical history, understand the challenges they face, and recognize the strengths they carry. In addition to psychiatric assessments, this approach gives us the foundation we need to create meaningful and effective care plans.",
  },
  {
    title: "Develop & Manage Personalized Medication Plans",
    desc: "Treatment with medication is never one-size-fits-all. Through Doro Care, we develop medication plans suited to your loved one's individual needs. As circumstances and needs change, we stay engaged and responsive, fine-tuning treatment to maximize effectiveness while minimizing side effects.",
  },
  {
    title: "Provide Specialized Care with Clozapine Treatment",
    desc: "Clozapine can be an effective solution for severe mental health illnesses when other treatment options have not led to improvements. Dr. Laitman specializes in safely administering Clozapine, guided by evidence-based protocols and years of hands-on expertise. He ensures that those who need this powerful medication receive it with the close monitoring and support necessary for long-term success.",
  },
  {
    title: "Implement Strategies to Minimize Medication Side Effects",
    desc: "Like any treatment approach, mental health medications can cause side effects. We take a proactive, personalized approach to minimizing the impact of medication side effects. Our providers work to ease issues like weight gain, sedation, and other concerns that can hinder well-being, helping your loved one not just manage symptoms but feel more like themselves again.",
  },
  {
    title: "Help Navigate the Healthcare System to Utilize Resources",
    desc: "Navigating the healthcare system can feel overwhelming and confusing. Through Doro Care, we help you make sense of the process, coordinate with other providers, clarify treatment options, and connect you with resources that support caring for loved ones with SMI. From outpatient programs to community support, we ensure your loved one receives the continuity of care they need while you gain the confidence and clarity to support them.",
  },
];

const whobenefits = [
  {
    title: "Unsuccessful Previous Medication Trials",
    desc: "When past treatments have not brought the relief or stability you hoped for, we take a fresh, comprehensive approach.",
  },
  {
    title: "Transition from Inpatient Care",
    desc: "We work to create a plan that continues to support recovery at home. Our team collaborates with hospital staff and other providers to ensure a seamless transition, helping to establish clear, actionable steps for ongoing care.",
  },
  {
    title: "Difficulty Recognizing Illness (Anosognosia)",
    desc: "People living with SMI are often unaware of the severity of their condition or may resist treatment. We guide you in providing supportive care that is both effective and respectful of their boundaries, empowering you to offer help with empathy and understanding.",
  },
  {
    title: "Dual Diagnosis (Substance Use + Mental Illness)",
    desc: "Mental illness and substance use disorders often overlap, creating complex challenges for you and your loved one alike. At Doro Mind, we are equipped to address both conditions simultaneously for more complete and effective care.",
  },
];

const membershipTiers = [
  {
    name: "Stability",
    desc: "If you are in need of intensive guidance, the Stability tier provides flexible, on-demand intensive outpatient support. We work closely with you to manage crises, prevent extensive hospitalizations, and create a path toward stability.",
  },
  {
    name: "Alliance",
    desc: "The Alliance tier helps build a steady rhythm for consistent care. We focus on optimizing medications, strengthening therapeutic relationships, and laying the foundation for long-term recovery.",
  },
  {
    name: "Recovery",
    desc: "As part of the Recovery tier, we focus on sustaining progress and helping your loved one stay well with fewer appointments and more time to enjoy life.",
  },
];

const testimonials = [
  {
    quote: "The support and care from the Doro Mind team have been so valuable to our family. After five years of hitting so many obstacles and brick walls, we finally feel like there is hope for our son. Thank you!",
    name: "Family Member",
  },
  {
    quote: "Doro Mind is the only practice I trust as an NYC-based person with treatment-resistant schizophrenia. This is because Doro Mind's staff is trained by Dr. Robert Laitman and knows how to prescribe Clozapine. Doro Mind's staff is kind and respectful and upholds the highest positive regard for clients who need it most. They are also aware of the US regulations that impair the quality of life for people with TRS.",
    name: "Patient, NYC",
  },
];

export default function DoroCare() {
  useSEO({
    title: "Doro Care | Psychiatric Treatment for Serious Mental Illness | Doro Mind",
    description: "Doro Care provides expert psychiatric evaluation, medication management, and Clozapine treatment for schizophrenia, bipolar disorder, and psychosis in New York, New Jersey, Connecticut, and California.",
    canonical: "https://doromind.com/treatment-options/doro-care",
    ogTitle: "Doro Care | Expert SMI Treatment | Doro Mind",
    ogDescription: "Personalized psychiatric care and family support for serious mental illness in NY, NJ, CT, and CA.",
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
            Doro Care
          </h1>
          <p className="text-white/75 text-lg leading-relaxed mb-8 max-w-2xl">
            Expert psychiatric care and family support for serious mental illness — available in New York, New Jersey, Connecticut, and California.
          </p>
          <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }} data-testid="button-doro-care-cta">
            GET STARTED
          </a>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-lg leading-relaxed mb-5" style={{ color: DARK }}>
            The Doro Care program is designed to support families in New York, New Jersey, Connecticut, and California navigate care for serious mental illness (SMI). When you have a loved one living with SMIs, such as schizophrenia, psychosis, or bipolar disorder, it can feel like you're navigating a maze with no clear map.
          </p>
          <p className="text-lg leading-relaxed mb-5" style={{ color: DARK }}>
            At Doro Mind, we created Doro Care to offer a clear, supportive path forward. Our program provides expert counseling and medication management from providers who specialize in serious mental illness.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: OLIVE }}>
            Rooted in expertise and delivered with compassion, our Doro Care program ensures your loved one receives the treatment they need to move toward recovery — while empowering you with the guidance, resources, and support to care for your loved one with confidence.
          </p>
        </div>
      </section>

      {/* ── OVERVIEW ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Overview of Doro Care</p>
            <h2 className="text-3xl font-semibold text-white mb-5">Consistent support throughout the treatment journey.</h2>
            <p className="text-white/75 text-sm leading-relaxed mb-4">
              With the Doro Care program, we provide a dedicated treatment team that supports you in navigating psychosis, bipolar disorder, schizophrenia, and related conditions. Unlike traditional systems that require switching providers at different stages, your Doro Care team stays with you, offering consistent and flexible support throughout the treatment journey.
            </p>
            <p className="text-white/75 text-sm leading-relaxed">
              Our approach centers on whole-person care, meaningful recovery, and active family involvement. We combine advanced clinical expertise — including specialization in Clozapine treatment — with a commitment to improving physical health, quality of life, and long-term wellness.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full flex items-center justify-center" style={{ background: MID }}>
              <Users size={72} color="rgba(255,255,255,0.2)" strokeWidth={1} />
            </div>
          </div>
        </div>
      </section>

      {/* ── ADVANTAGES ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>What Sets Us Apart</p>
          <h2 className="text-3xl font-semibold mb-10" style={{ color: DARK }}>Advantages Offered by Doro Care</h2>
          <p className="text-base mb-10" style={{ color: OLIVE }}>
            Doro Care is available to families in New York, New Jersey, Connecticut, and California. Here's what sets our program apart.
          </p>
          <div className="flex flex-col gap-6">
            {advantages.map(({ title, desc }) => (
              <div key={title} className="flex gap-5 items-start" data-testid={`item-advantage-${title.replace(/\s+/g, '-').toLowerCase().slice(0, 30)}`}>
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
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>What We Offer Through Doro Care</h2>
          <p className="text-base leading-relaxed mb-10" style={{ color: OLIVE }}>
            Through Doro Care, we offer steady, whole-person care for your loved one and also equip you with guidance, insight, and unwavering support.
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
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Is Doro Care Right For You?</p>
          <h2 className="text-3xl font-semibold text-white mb-4">Who Benefits from Doro Care</h2>
          <p className="text-white/70 text-base mb-10">
            Doro Care is designed for families navigating challenging aspects of caring for a loved one with serious mental illness. We specialize in supporting people facing situations like:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {whobenefits.map(({ title, desc }) => (
              <div key={title} className="rounded-xl p-7" style={{ background: MID }}>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO GET STARTED ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Getting Started</p>
            <h2 className="text-3xl font-semibold mb-5" style={{ color: DARK }}>How to Get Started with Doro Care</h2>
            <p className="text-base leading-relaxed mb-5" style={{ color: OLIVE }}>
              Seeking help for serious mental illness can feel daunting, especially when it's compounded by social stigma, fragmented systems, and the uncertainty of where to turn for the right support.
            </p>
            <p className="text-base leading-relaxed mb-5" style={{ color: OLIVE }}>
              Our expert-led program is designed to meet your loved one exactly where they are, while offering you the support you need as a caregiver through our membership plans.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: DARK }}>
              During your <strong>first free session</strong>, we listen to your concerns, answer your questions, and understand how we can help your family. We will then send you a membership proposal outlining the next steps.
            </p>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-get-started">
              GET STARTED
            </a>
          </div>
          <div className="flex flex-col gap-5">
            {[
              { n: "1", step: "Reach Out", desc: 'Fill out our online form or click Get Started to connect with our care team.' },
              { n: "2", step: "Free First Session", desc: "We listen to your concerns, answer your questions, and understand how we can help." },
              { n: "3", step: "Receive Your Proposal", desc: "We send you a personalized membership proposal outlining your next steps." },
              { n: "4", step: "Meet Your Guide", desc: "You'll be introduced to your dedicated guide — your consistent point of contact throughout care." },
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

      {/* ── MEMBERSHIP PLANS ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Plans</p>
          <h2 className="text-3xl font-semibold text-white mb-4">Our Membership Plans</h2>
          <p className="text-white/65 text-base mb-10">We offer three tiers of care depending on your loved one's current needs.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {membershipTiers.map(({ name, desc }, i) => (
              <div key={name} className="rounded-xl p-8 flex flex-col" style={{ background: i === 1 ? MID : DARK2 }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center mb-4 text-sm font-bold" style={{ background: ORANGE, color: "white" }}>{i + 1}</div>
                <h3 className="text-xl font-semibold text-white mb-3">{name} Tier</h3>
                <p className="text-white/70 text-sm leading-relaxed flex-1">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 rounded-xl p-8" style={{ background: MID }}>
            <p className="text-white/80 text-sm leading-relaxed">
              Once you join Doro Care, you'll be introduced to your dedicated guide, who will serve as your consistent point of contact. Your guide will help navigate care, coordinate with other providers, track progress, and ensure that both you and your loved one always feel supported and never alone.
            </p>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>Contact Us to Get Started with Doro Care</h2>
          <p className="text-base leading-relaxed mb-4" style={{ color: OLIVE }}>
            At Doro Mind, we provide expert clinical care and unwavering support throughout your journey. Whether you're exploring options for the first time or seeking a fresh approach after previous treatments haven't worked, we are here to guide you.
          </p>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            Our team employs clear communication, personalized care, and consistent support to ensure you are never alone in navigating the complexities of serious mental illness.
          </p>
          <div className="flex justify-center">
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-get-started-contact">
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
