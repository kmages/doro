import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import drLaitman from "@assets/Dr._Rob_Laitman_1773788577208.jpg";
import { Menu, ChevronDown, MapPin, Phone, BookOpen, Award, GraduationCap } from "lucide-react";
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
      { label: "Support Groups", href: "/resources/support-groups" },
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

const education = [
  "Fellowship, Montefiore Medical Center, Nephrology, 1986–1988",
  "Residency, Jacobi Medical Center, Internal Medicine, 1984–1986",
  "Washington University School of Medicine, 1983",
];

const recognition = [
  "Top Doctors: New York Metro Area (book series): 6th–18th Edition",
  "Top Doctors New York Metro Area (digital guide): 2016–2023",
  "New York Magazine: Top Doctors: 2021, 2022, 2023, 2024",
  "Westchester Magazine: Top Doctors: 2022, 2023, 2024",
];

export default function MedicalDirector() {
  useSEO({
    title: "Our Clinical Director — Dr. Robert Laitman, MD | Doro Mind",
    description: "Dr. Robert Laitman is a psychiatric internist and Clinical Director at Doro Mind, specializing in Clozapine management and the treatment of serious mental illness.",
    canonical: "https://doromind.com/about/medical-director",
    ogTitle: "Dr. Robert Laitman, MD | Doro Mind",
    ogDescription: "Meet Dr. Robert Laitman — internationally recognized expert in Clozapine management and Clinical Director at Doro Mind.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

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
              className="px-5 py-2 rounded-full text-xs font-bold tracking-wide uppercase border transition-colors"
              style={{ border: "1.5px solid rgba(255,255,255,0.3)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-book-call-header">BOOK A CALL</a>
          </div>

          {/* Mobile hamburger */}
          <button className="lg:hidden p-2 rounded-lg" style={{ color: "#fff" }}
            onClick={() => setMobileOpen(!mobileOpen)} data-testid="button-mobile-menu">
            <Menu size={22} />
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t" style={{ borderColor: "rgba(255,255,255,0.08)", background: DARK2 }}>
            <div className="px-6 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <button className="w-full flex items-center justify-between py-2.5 text-xs font-semibold tracking-wide uppercase"
                    style={{ color: "rgba(255,255,255,0.82)", fontFamily: "'Montserrat', sans-serif" }}
                    onClick={() => setMobileExpanded(mobileExpanded === link.label ? null : link.label)}>
                    {link.label}
                    {link.children && <ChevronDown size={12} className={mobileExpanded === link.label ? "rotate-180" : ""} style={{ transition: "transform 0.2s" }} />}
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
            Meet Our Clinical Director
          </p>
          <h1 className="text-5xl md:text-6xl mb-3" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>
            Dr. Robert Laitman,
          </h1>
          <h2 className="text-2xl md:text-3xl mb-6" style={{ fontFamily: "'PT Serif', serif", color: OLIVE, fontWeight: 400, fontStyle: "italic" }}>
            MD &middot; Psychiatric Internist
          </h2>
          <div className="w-16 h-0.5 rounded-full" style={{ background: ORANGE }} />
        </div>
      </section>

      {/* ── BIO SECTION ── */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-14 items-start">

          {/* Photo */}
          <div className="md:col-span-2 flex justify-center md:justify-start">
            <div className="w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-xl flex-shrink-0">
              <img src={drLaitman} alt="Dr. Robert Laitman, MD" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          {/* Bio text */}
          <div className="md:col-span-3 flex flex-col gap-5">
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              Dr. Robert Laitman is a psychiatric internist whose life and practice were forever changed by his family's personal journey with schizophrenia. Trained initially in nephrology, Dr. Laitman turned his focus to mental health after his son, Daniel, was diagnosed with schizophrenia in 2006.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              Facing a fragmented and often ineffective system, his family found hope and healing through the right diagnosis, scientifically-backed care, and the introduction of Clozapine. This medication not only helped Daniel achieve lasting recovery but also inspired a new purpose in Dr. Laitman's career.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              Over the past decade, Dr. Laitman has built a specialized practice dedicated to treating psychotic disorders, with a particular emphasis on the transformative role of Clozapine. He is also the author of <em>Meaningful Recovery from Schizophrenia &amp; Serious Mental Illness with Clozapine</em>. This informative book outlines his family's personal story while also providing scientific insight into treating serious mental illnesses (SMIs) with Clozapine.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              A passionate advocate for reforming the way SMIs are treated, Dr. Laitman serves on the Board of Directors for the Schizophrenia and Related Disorders Alliance of America (SARDAA) and is a board member of the National Alliance on Mental Illness (NAMI)–New York.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              Driven by both compassion and lived experience, Dr. Laitman is a voice of hope for families navigating the challenges of SMI and a leader in advancing access to effective, evidence-based care.
            </p>

            {/* Book callout */}
            <div className="flex items-start gap-4 p-5 rounded-xl mt-2" style={{ background: CREAM }}>
              <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center" style={{ background: MID }}>
                <BookOpen size={18} color="#fff" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-[0.15em] uppercase mb-1" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>Book</p>
                <p className="text-sm font-semibold leading-snug" style={{ color: DARK, fontFamily: "'PT Serif', serif" }}>
                  Meaningful Recovery from Schizophrenia &amp; Serious Mental Illness with Clozapine
                </p>
                <p className="text-sm mt-1" style={{ color: OLIVE }}>by Dr. Robert Laitman</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EDUCATION & RECOGNITION ── */}
      <section className="py-16 px-6" style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: MID }}>
                <GraduationCap size={18} color="#fff" />
              </div>
              <h3 className="text-2xl" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>Education</h3>
            </div>
            <ul className="flex flex-col gap-4">
              {education.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                  <span className="text-sm leading-relaxed" style={{ color: OLIVE }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recognition */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: MID }}>
                <Award size={18} color="#fff" />
              </div>
              <h3 className="text-2xl" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>Recognition</h3>
            </div>
            <ul className="flex flex-col gap-4">
              {recognition.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                  <span className="text-sm leading-relaxed" style={{ color: OLIVE }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6" style={{ background: DARK2 }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE, fontFamily: "'Montserrat', sans-serif" }}>
            Work with Dr. Robert Laitman's team
          </p>
          <h2 className="text-3xl md:text-4xl mb-6 text-white" style={{ fontFamily: "'PT Serif', serif", fontWeight: 400 }}>
            Compassionate care grounded in clinical expertise and personal experience.
          </h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: "rgba(255,255,255,0.7)" }}>
            If your loved one is living with schizophrenia or a related disorder, Dr. Robert Laitman offers compassionate care grounded in both clinical expertise and personal experience. Whether you're seeking guidance on Clozapine treatment or navigating the complexities of a new diagnosis, our team at Doro Mind, lead by Dr. Laitman can help you find clarity, stability, and hope.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase transition-opacity hover:opacity-90"
              style={{ background: ORANGE, color: "#fff", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-book-call-cta">
              BOOK A CALL
            </a>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full text-sm font-bold tracking-wide uppercase border transition-opacity hover:opacity-90"
              style={{ border: "1.5px solid rgba(255,255,255,0.35)", color: "rgba(255,255,255,0.85)", fontFamily: "'Montserrat', sans-serif" }}
              data-testid="button-get-started-cta">
              GET STARTED
            </a>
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
                {[["Our Story", "/about/story"], ["Our Clinical Director", "/about/medical-director"], ["Careers", "/about/careers"], ["For Providers", "/for-providers"], ["Blog", "/resources/blog"]].map(([label, href]) => (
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
                <button className="w-full py-2 rounded-lg text-xs font-bold tracking-wide uppercase transition-opacity hover:opacity-90"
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
