import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import drLaitman from "@assets/Dr._Rob_Laitman_1773788577208.jpg";
import { Menu, ChevronDown, MapPin, Phone } from "lucide-react";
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
    label: "Resources", href: "#",
    children: [
      { label: "Blog", href: "/resources/blog" },
    ],
  },
  { label: "For Providers", href: "/for-providers" },
  {
    label: "About Doro Mind", href: "#",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Clinical Director", href: "/about/medical-director" },
      { label: "The Doro Team", href: "/about/team" },
      { label: "Careers", href: "/about/careers" },
    ],
  },
];

interface Clinician {
  name: string;
  credentials: string;
  title: string;
  initials: string;
  avatarColor: string;
  bio: string[];
  isDirector?: boolean;
}

const clinicians: Clinician[] = [
  {
    name: "Dr. Robert Laitman",
    credentials: "MD",
    title: "Founding Clinical Director",
    initials: "RL",
    avatarColor: MID,
    isDirector: true,
    bio: [
      "Dr. Robert Laitman is a pioneering physician in psychiatric internal medicine and the Founding Clinical Director at Doro Mind. He is nationally recognized for his leadership in treating serious mental illness with evidence-based, compassionate care — shaped by both decades of clinical expertise and his lived experience as a father of a son diagnosed with schizophrenia.",
    ],
  },
  {
    name: "Dr. Hannah Bock",
    credentials: "DNP, PMHNP-BC",
    title: "Associate Clinical Director",
    initials: "HB",
    avatarColor: "#4a6358",
    bio: [
      "Dr. Hannah Bock, DNP, PMHNP-BC is the Associate Clinical Director at Doro Mind, where she leads with both clinical insight and strategic focus. As a psychiatric nurse practitioner, Hannah provides direct care to individuals and families navigating serious mental illness, combining deep empathy with medical precision. Her work at Doro Mind reflects her commitment to patient-centered care and her belief that recovery and dignity should be within reach for all. Whether she's supporting a young adult in early psychosis or guiding a family through complex treatment decisions, Hannah is known for her presence, clarity, and compassion.",
      "Dr. Bock holds a Doctor of Nursing Practice and a Master of Science in Nursing from Columbia University, where she trained as a psychiatric mental health nurse practitioner. She brings rich experience from some of New York's most challenging psychiatric settings. At Project Renewal, she has provided psychiatric care and medication management to individuals experiencing homelessness and severe mental illness. At Bellevue Hospital and Rikers Island Correctional Center, she worked with incarcerated individuals as a psychiatric intern, developing treatment plans and conducting evaluations. She also supported community-based care through her work as a registered nurse with Care for the Homeless, delivering street outreach and primary care. These roles have shaped her whole-person, trauma-informed approach to care.",
      "As both a clinician and systems thinker, Hannah is trusted by colleagues and patients alike for her integrity, warmth, and commitment to reimagining mental health care.",
    ],
  },
  {
    name: "Clare Jibb",
    credentials: "MSN, PMHNP-BC",
    title: "Nurse Practitioner",
    initials: "CJ",
    avatarColor: "#5a7060",
    bio: [
      "Clare Jibb, MSN, PMHNP-BC is a nurse practitioner at Doro Mind, where she brings decades of experience in psychiatric care, both in the U.S. and the U.K., to her work with individuals and families facing serious mental illness. Clare's practice is grounded in compassionate, trauma-informed care and her ability to meet patients where they are — whether that means de-escalating a crisis, helping a young person build trust in treatment, or coaching a caregiver through a difficult transition. At Doro Mind, she provides psychiatric evaluations, medication management, and care planning.",
      "Clare began her career in the United Kingdom working in youth development and residential care for young people in the foster system. These formative years taught her the value of therapeutic relationships, creative expression, and strong interprofessional collaboration. She later trained as a nurse in the U.S., working across behavioral health units, partial hospitalization programs, youth shelters, and residential treatment centers. She has held positions at Four Winds Hospital, Nyack Hospital, the Center for Discovery, and Haven House, among others — providing care in acute inpatient settings, admissions coordination, community outreach, and clinical education.",
      "Clare earned her Master of Science in Nursing from Stony Brook University and is board-certified as a psychiatric mental health nurse practitioner. She is known among colleagues and families alike for her warmth, creativity, and relentless advocacy.",
    ],
  },
  {
    name: "Jenna DelSordo",
    credentials: "MSN, FNP-BC",
    title: "Family Nurse Practitioner",
    initials: "JD",
    avatarColor: "#3d5c4a",
    bio: [
      "Jenna DelSordo, MSN, FNP-BC is a nurse practitioner at Doro Mind, where she brings a wealth of pediatric and interdisciplinary experience to her work with individuals and families impacted by complex medical and psychiatric conditions. With a background in both nursing and speech-language pathology, Jenna is uniquely positioned to care for young people with nuanced needs across developmental, emotional, and medical domains.",
      "Jenna began her career in speech-language pathology, treating children with feeding and swallowing challenges, cognitive-communication impairments, and behavioral conditions, including those resulting from traumatic brain injuries. Her early work emphasized collaborative, family-centered care in both hospital and early intervention settings. Transitioning to nursing, Jenna served as a registered nurse and later a nurse practitioner in complex pediatric environments, including Franciscan Children's and Children's Specialized Hospital. There, she managed care for medically fragile children, many of whom required tracheostomy support, ventilators, and multidisciplinary coordination.",
      "Jenna holds a Master of Science in Nursing from Simmons University and is board-certified as a family nurse practitioner. Known for her thoughtful communication, clinical versatility, and deep dedication to families, Jenna embodies Doro Mind's mission of delivering person-centered, integrated care.",
    ],
  },
  {
    name: "Dr. Shayna Feuer",
    credentials: "DNP, MSN, RN",
    title: "Nurse Practitioner",
    initials: "SF",
    avatarColor: "#486055",
    bio: [
      "Dr. Shayna Feuer, DNP, MSN, RN is a nurse practitioner at Doro Mind, where she brings her experience as a board-certified psychiatric nurse practitioner specializing in integrative, evidence-based care for individuals across the lifespan. She earned her Bachelor's degree from New York University and her MSN and DNP from Columbia University, and has clinical experience in both inpatient and outpatient settings. Dr. Feuer provides psychotherapy and medication management within a warm, nonjudgmental, and trauma-informed framework, tailoring care to each person's unique goals and needs. She brings strong experience in research, teaching, and mental health advocacy, especially for adolescents, families, and underserved communities.",
    ],
  },
  {
    name: "Dr. John Mackenzie",
    credentials: "DNP, MAOL, FNP, RN",
    title: "Nurse Practitioner",
    initials: "JM",
    avatarColor: "#526858",
    bio: [
      "Dr. John Mackenzie, DNP, MAOL, FNP, RN, a retired member of the Armed Forces, is a nurse practitioner at Doro Mind, where he brings decades of leadership in behavioral health as a psychiatric nurse, supervisor, and interim inpatient director. He is a nationally recognized speaker on patients' rights, mental health parity, telemedicine, emergency psychiatric care, and modernizing mental health law. John serves as President of the Solano County chapter of NAMI and is completing his certification as a Psychiatric Mental Health Nurse Practitioner, with a primary focus on serious mental illness.",
    ],
  },
];

export default function DoroTeam() {
  useSEO({
    title: "The Doro Team | Doro Mind Clinical Team",
    description: "Meet the Doro Mind clinical team — a group of psychiatric nurse practitioners and physicians dedicated to evidence-based, compassionate care for serious mental illness.",
    canonical: "https://doromind.com/about/team",
    ogTitle: "The Doro Team | Doro Mind",
    ogDescription: "Meet the clinicians at Doro Mind — bringing expertise, lived experience, and deep compassion to families navigating serious mental illness.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [footerForm, setFooterForm] = useState({ name: "", email: "", message: "" });

  return (
    <div className="min-h-screen font-sans" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 35%, ${CREAM} 100%)` }}>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50 backdrop-blur-md" style={{ background: "rgba(37,46,41,0.97)" }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <a href="/" className="flex-shrink-0" data-testid="link-logo">
            <img src={doroLogo} alt="Doro Mind" className="h-7 w-auto" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" onMouseLeave={() => setActiveDropdown(null)}>
            {navLinks.map((link) => (
              <div key={link.label} className="relative"
                onMouseEnter={() => link.children ? setActiveDropdown(link.label) : setActiveDropdown(null)}>
                <a href={link.href}
                  className="flex items-center gap-1 px-3 py-2 text-xs font-semibold tracking-wide uppercase rounded transition-colors"
                  style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}>
                  {link.label}
                  {link.children && <ChevronDown size={12} />}
                </a>
                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 mt-1 rounded-xl shadow-xl overflow-hidden z-50 min-w-[200px]"
                    style={{ background: DARK2 }}>
                    {link.children.map((child) => (
                      <a key={child.label} href={child.href}
                        className="block px-5 py-3 text-xs font-semibold tracking-wide uppercase transition-colors"
                        style={{ color: "rgba(255,255,255,0.78)", fontFamily: "'Montserrat', sans-serif", letterSpacing: "0.08em" }}
                        onMouseEnter={e => { (e.target as HTMLElement).style.color = "#fff"; (e.target as HTMLElement).style.background = MID; }}
                        onMouseLeave={e => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.78)"; (e.target as HTMLElement).style.background = "transparent"; }}>
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase transition-colors"
              style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-get-support-header">GET SUPPORT</a>
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase border"
              style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-book-call-header">BOOK A CALL</a>
          </div>

          <button className="lg:hidden p-2 rounded-lg" style={{ color: "#fff" }}
            onClick={() => setMobileOpen(!mobileOpen)} data-testid="button-mobile-menu">
            <Menu size={22} />
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t" style={{ borderColor: "rgba(255,255,255,0.08)", background: DARK2 }}>
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <button className="w-full flex items-center justify-between py-2.5 text-xs font-semibold tracking-wide uppercase"
                    style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'Montserrat', sans-serif" }}
                    onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}>
                    {link.label}
                    {link.children && <ChevronDown size={12} />}
                  </button>
                  {link.children && mobileExpanded === link.label && (
                    <div className="pl-4 flex flex-col gap-1 mb-1">
                      {link.children.map((child) => (
                        <a key={child.label} href={child.href}
                          className="py-2 text-xs font-semibold tracking-wide uppercase"
                          style={{ color: "rgba(255,255,255,0.6)", fontFamily: "'Montserrat', sans-serif" }}>
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex flex-col gap-3 mt-3 pt-3 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
                <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
                  className="text-center py-2.5 rounded-full text-xs font-bold tracking-wide uppercase"
                  style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}>GET SUPPORT</a>
                <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
                  className="text-center py-2.5 rounded-full text-xs font-bold tracking-wide uppercase border"
                  style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}>BOOK A CALL</a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="pt-20 pb-16 px-6" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 100%)` }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>
            About Doro Mind
          </p>
          <h1 className="text-5xl md:text-6xl mb-5" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>
            The Doro Team
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl" style={{ color: OLIVE }}>
            Our clinicians bring deep psychiatric expertise, lived experience, and an unwavering commitment to the families we serve. Every member of the Doro Mind team is here because they believe meaningful recovery is possible.
          </p>
          <div className="w-16 h-0.5 rounded-full mt-8" style={{ background: ORANGE }} />
        </div>
      </section>

      {/* ── CLINICIANS ── */}
      <section className="py-6 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-10" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>
            Meet Our Clinicians
          </p>

          <div className="flex flex-col gap-1">
            {clinicians.map((person, idx) => (
              <div key={person.name}>
                <div className="py-12 grid md:grid-cols-4 gap-10 items-start">

                  {/* Avatar */}
                  <div className="md:col-span-1 flex flex-col items-center md:items-start gap-4">
                    <div className="w-28 h-28 rounded-full overflow-hidden shadow-md flex-shrink-0">
                      {person.isDirector ? (
                        <img src={drLaitman} alt={person.name} className="w-full h-full object-cover object-top" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white text-2xl font-semibold"
                          style={{ background: person.avatarColor, fontFamily: "'PT Serif', serif" }}>
                          {person.initials}
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-base font-semibold leading-snug" style={{ fontFamily: "'PT Serif', serif", color: DARK }}>
                        {person.name}
                      </p>
                      <p className="text-xs mt-0.5 mb-1" style={{ color: OLIVE }}>{person.credentials}</p>
                      <p className="text-xs font-bold tracking-[0.12em] uppercase" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>
                        {person.title}
                      </p>
                    </div>
                  </div>

                  {/* Bio */}
                  <div className="md:col-span-3 flex flex-col gap-4">
                    {person.bio.map((para, i) => (
                      <p key={i} className="text-sm leading-relaxed" style={{ color: OLIVE }}>
                        {para}
                      </p>
                    ))}
                    {person.isDirector && (
                      <a href="/about/medical-director"
                        className="inline-flex items-center gap-1.5 text-sm font-bold tracking-wide uppercase mt-1 hover:underline"
                        style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}
                        data-testid="link-learn-more-laitman">
                        LEARN MORE ABOUT DR. LAITMAN &rsaquo;
                      </a>
                    )}
                  </div>
                </div>

                {/* Divider between clinicians */}
                {idx < clinicians.length - 1 && (
                  <div className="border-t" style={{ borderColor: "rgba(86,107,94,0.12)" }} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 mt-8" style={{ background: DARK2 }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>
            Ready to get started?
          </p>
          <h2 className="text-3xl md:text-4xl mb-6 text-white" style={{ fontFamily: "'PT Serif', serif", fontWeight: 400 }}>
            Connect with our team today.
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            If your family is navigating serious mental illness, we're here to help. Book a free welcome call and find out how Doro Mind can support your loved one's recovery journey.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase hover:opacity-90 transition-opacity"
              style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-book-call-cta">BOOK A CALL</a>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase border hover:opacity-90 transition-opacity"
              style={{ border: "1.5px solid rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-get-started-cta">GET STARTED</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div className="md:col-span-1">
              <img src={doroLogo} alt="Doro Mind" className="h-7 w-auto mb-4" />
              <p className="text-xs leading-relaxed mb-4" style={{ color: "rgba(255,255,255,0.45)" }}>
                Partnering with families to treat schizophrenia, bipolar, and related brain disorders.
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex items-start gap-2">
                  <MapPin size={12} style={{ color: ORANGE, marginTop: 2, flexShrink: 0 }} />
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>418 Broadway, #5249, Albany, NY 12207</p>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={12} style={{ color: ORANGE, flexShrink: 0 }} />
                  <p className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>(888) 535-3676</p>
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Treatment</p>
              <div className="flex flex-col gap-2.5">
                {[["Doro Care", "/treatment-options/doro-care"], ["Doro Compass", "/treatment-options/doro-compass"]].map(([label, href]) => (
                  <a key={label} href={href} className="text-xs hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Company</p>
              <div className="flex flex-col gap-2.5">
                {[["Our Story", "/about/story"], ["Our Clinical Director", "/about/medical-director"], ["The Doro Team", "/about/team"], ["Careers", "/about/careers"], ["For Providers", "/for-providers"], ["Blog", "/resources/blog"]].map(([label, href]) => (
                  <a key={label} href={href} className="text-xs hover:text-white transition-colors" style={{ color: "rgba(255,255,255,0.4)" }}>{label}</a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: "rgba(255,255,255,0.5)" }}>Contact Us</p>
              <div className="flex flex-col gap-2.5">
                <input placeholder="Name" value={footerForm.name} onChange={e => setFooterForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-xs outline-none"
                  style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.12)" }} />
                <input placeholder="Email" value={footerForm.email} onChange={e => setFooterForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-xs outline-none"
                  style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.12)" }} />
                <textarea placeholder="Message" rows={3} value={footerForm.message} onChange={e => setFooterForm(f => ({ ...f, message: e.target.value }))}
                  className="w-full px-3 py-2 rounded-lg text-xs outline-none resize-none"
                  style={{ background: "rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.8)", border: "1px solid rgba(255,255,255,0.12)" }} />
                <button className="w-full py-2 rounded-lg text-xs font-bold tracking-wide uppercase hover:opacity-90 transition-opacity"
                  style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}>SEND</button>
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
