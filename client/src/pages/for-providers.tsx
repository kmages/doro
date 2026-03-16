import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, MapPin, Phone, CheckCircle2, Stethoscope, Users, Pill, Video } from "lucide-react";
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
      { label: "Our Medical Director", href: "/about/medical-director" },
      { label: "The Doro Team", href: "/about/team" },
      { label: "Careers", href: "/about/careers" },
    ],
  },
];

const services = [
  { icon: Pill, title: "Expert Clozapine Therapy", body: "Slow titration protocols, side-effect management, and ongoing bloodwork monitoring — led by Dr. Robert Laitman, a nationally recognized Clozapine specialist." },
  { icon: Users, title: "Integrated, Comprehensive Care", body: "Psychiatric medication management, peer recovery coaching, case management, therapy, and family advocacy — coordinated across a cross-disciplinary team." },
  { icon: Video, title: "Hybrid In-Person & Telehealth", body: "In-person care in the Greater New York area with telehealth available nationwide through Doro Compass — meeting your patients wherever they are." },
  { icon: Stethoscope, title: "Caregiver & Family Support", body: "Ongoing support for caregivers and families — because we know that when caregivers are strong, recovery is more possible." },
];

const conditions = [
  "Psychosis",
  "Schizophrenia",
  "Schizoaffective Disorder",
  "Bipolar I Disorder",
  "Related Serious Mental Illnesses",
];

type FormState = {
  providerName: string;
  providerEmail: string;
  providerPhone: string;
  practice: string;
  specialty: string;
  patientName: string;
  patientDob: string;
  diagnosis: string;
  notes: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

const EMPTY: FormState = {
  providerName: "", providerEmail: "", providerPhone: "",
  practice: "", specialty: "", patientName: "",
  patientDob: "", diagnosis: "", notes: "",
};

export default function ForProviders() {
  useSEO({
    title: "For Providers | Refer a Patient | Doro Mind",
    description: "Partner with Doro Mind to refer patients with serious mental illness. We specialize in Clozapine management, schizophrenia, bipolar disorder, and psychosis — in-person in Greater NY and telehealth nationwide.",
    canonical: "https://doromind.com/for-providers",
    ogTitle: "For Providers | Doro Mind",
    ogDescription: "Refer patients with SMI to Doro Mind's expert psychiatric team. Clozapine specialists, integrated care, and caregiver support.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  function set(field: keyof FormState, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    setErrors(e => ({ ...e, [field]: undefined }));
  }

  function validate(): boolean {
    const e: Partial<FormState> = {};
    if (!form.providerName.trim()) e.providerName = "Required";
    if (!form.providerEmail.trim() || !/\S+@\S+\.\S+/.test(form.providerEmail)) e.providerEmail = "Valid email required";
    if (!form.providerPhone.trim()) e.providerPhone = "Required";
    if (!form.practice.trim()) e.practice = "Required";
    if (!form.patientName.trim()) e.patientName = "Required";
    if (!form.diagnosis.trim()) e.diagnosis = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/referrals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      setForm(EMPTY);
    } catch {
      setStatus("error");
    }
  }

  const inputClass = (field: keyof FormState) =>
    `w-full px-4 py-2.5 rounded-lg border text-sm outline-none transition-colors ${
      errors[field]
        ? "border-red-400 bg-red-50 focus:border-red-500"
        : "border-gray-200 bg-white focus:border-orange-400"
    }`;

  const labelClass = "block text-xs font-semibold mb-1.5 tracking-wide uppercase";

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
                  className={`flex items-center gap-1 text-sm transition-colors px-3 py-2 rounded ${link.label === "For Providers" ? "text-white font-semibold" : "text-white/85 hover:text-white"}`}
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
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
          <p className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase mb-4">Referring Providers</p>
          <h1 className="text-white text-5xl md:text-6xl font-semibold leading-tight mb-6 max-w-2xl">
            Partner With Us
          </h1>
          <p className="text-white/75 text-xl leading-relaxed max-w-2xl mb-8">
            Healing from serious mental illness takes a team effort. At Doro Mind, collaboration is at the heart of what we do — working closely with referring providers to ensure patients with SMI receive the comprehensive, compassionate support they deserve.
          </p>
          <a href="#referral-form"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}>
            MAKE A REFERRAL
          </a>
        </div>
      </section>

      {/* ── WHAT WE TREAT ── */}
      <section style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Conditions We Treat</p>
            <h2 className="text-3xl font-semibold mb-5" style={{ color: DARK }}>Expert Care for Complex SMI</h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: OLIVE }}>
              We look forward to partnering with you to provide expert care for patients navigating serious mental illness.
            </p>
            <div className="flex flex-col gap-3">
              {conditions.map(c => (
                <div key={c} className="flex items-center gap-3">
                  <CheckCircle2 size={18} color={ORANGE} strokeWidth={2} />
                  <span className="text-base font-medium" style={{ color: DARK }}>{c}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl p-8" style={{ background: DARK2 }}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: ORANGE }}>Our Medical Director</p>
            <h3 className="text-2xl font-semibold text-white mb-4">Dr. Robert Laitman, MD</h3>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Dr. Laitman is an expert in Clozapine management and leads our clinical care. He specializes in slow titration protocols, side-effect management, and whole-person care — ensuring patients receive highly personalized and closely monitored treatment, with medication plans tailored to their unique needs.
            </p>
            <div className="border-t border-white/10 pt-4 mt-2">
              <p className="text-white/45 text-xs font-semibold tracking-wide uppercase">Specialty</p>
              <p className="text-white/70 text-sm mt-1">Clozapine Management · SMI Psychiatry · 20+ Years Experience</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3 text-center" style={{ color: ORANGE }}>What We Offer</p>
          <h2 className="text-3xl font-semibold text-center mb-10" style={{ color: DARK }}>Our Services</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {services.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl p-7 flex gap-5 items-start bg-white shadow-sm">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: DARK2 }}>
                  <Icon size={18} color={ORANGE} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-semibold mb-2" style={{ color: DARK }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── REFERRAL FORM ── */}
      <section id="referral-form" style={{ background: DARK2 }} className="scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Provider Portal</p>
          <h2 className="text-3xl font-semibold text-white mb-2">Make a Referral</h2>
          <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xl">
            Complete the form below and our care coordination team will follow up within one business day to confirm receipt and outline next steps.
          </p>

          {status === "success" ? (
            <div className="rounded-2xl p-10 flex flex-col items-center text-center gap-5" style={{ background: MID }}>
              <CheckCircle2 size={48} color={ORANGE} strokeWidth={1.5} />
              <h3 className="text-2xl font-semibold text-white">Referral Received</h3>
              <p className="text-white/65 text-sm leading-relaxed max-w-sm">
                Thank you. Our care coordination team will reach out to you within one business day to confirm the referral and discuss next steps.
              </p>
              <button onClick={() => setStatus("idle")}
                className="mt-2 text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ color: ORANGE }}>
                Submit another referral
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}>

                {/* Provider info */}
                <div className="p-8 border-b border-white/10">
                  <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-6">Your Information</p>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Your Full Name <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-provider-name" type="text" value={form.providerName}
                        onChange={e => set("providerName", e.target.value)}
                        className={inputClass("providerName")} placeholder="Dr. Jane Smith" />
                      {errors.providerName && <p className="text-red-400 text-xs mt-1">{errors.providerName}</p>}
                    </div>
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Practice / Organization <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-practice" type="text" value={form.practice}
                        onChange={e => set("practice", e.target.value)}
                        className={inputClass("practice")} placeholder="NYC Community Psychiatry" />
                      {errors.practice && <p className="text-red-400 text-xs mt-1">{errors.practice}</p>}
                    </div>
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Email <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-provider-email" type="email" value={form.providerEmail}
                        onChange={e => set("providerEmail", e.target.value)}
                        className={inputClass("providerEmail")} placeholder="you@practice.com" />
                      {errors.providerEmail && <p className="text-red-400 text-xs mt-1">{errors.providerEmail}</p>}
                    </div>
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Phone <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-provider-phone" type="tel" value={form.providerPhone}
                        onChange={e => set("providerPhone", e.target.value)}
                        className={inputClass("providerPhone")} placeholder="(212) 555-0100" />
                      {errors.providerPhone && <p className="text-red-400 text-xs mt-1">{errors.providerPhone}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>Your Specialty (optional)</label>
                      <input data-testid="input-specialty" type="text" value={form.specialty}
                        onChange={e => set("specialty", e.target.value)}
                        className={inputClass("specialty")} placeholder="e.g. Psychiatry, Internal Medicine, Social Work" />
                    </div>
                  </div>
                </div>

                {/* Patient info */}
                <div className="p-8">
                  <p className="text-white/50 text-xs font-bold tracking-[0.2em] uppercase mb-6">Patient Information</p>
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Patient Name <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-patient-name" type="text" value={form.patientName}
                        onChange={e => set("patientName", e.target.value)}
                        className={inputClass("patientName")} placeholder="First and last name" />
                      {errors.patientName && <p className="text-red-400 text-xs mt-1">{errors.patientName}</p>}
                    </div>
                    <div>
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>Date of Birth (optional)</label>
                      <input data-testid="input-patient-dob" type="date" value={form.patientDob}
                        onChange={e => set("patientDob", e.target.value)}
                        className={inputClass("patientDob")} />
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>
                        Diagnosis / Reason for Referral <span style={{ color: ORANGE }}>*</span>
                      </label>
                      <input data-testid="input-diagnosis" type="text" value={form.diagnosis}
                        onChange={e => set("diagnosis", e.target.value)}
                        className={inputClass("diagnosis")} placeholder="e.g. Schizophrenia, Clozapine initiation, First episode psychosis" />
                      {errors.diagnosis && <p className="text-red-400 text-xs mt-1">{errors.diagnosis}</p>}
                    </div>
                    <div className="md:col-span-2">
                      <label className={labelClass} style={{ color: "rgba(255,255,255,0.55)" }}>Additional Notes (optional)</label>
                      <textarea data-testid="input-notes" value={form.notes}
                        onChange={e => set("notes", e.target.value)}
                        rows={4}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm outline-none focus:border-orange-400 transition-colors resize-none"
                        placeholder="Any relevant clinical history, urgency, or context that would help our team..." />
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-6 gap-4 flex-wrap">
                    <p className="text-white/40 text-xs">
                      By submitting, you confirm this referral is made with patient consent as appropriate.
                    </p>
                    <button data-testid="button-submit-referral" type="submit"
                      disabled={status === "submitting"}
                      className="px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90 disabled:opacity-60 flex items-center gap-2"
                      style={{ background: ORANGE }}>
                      {status === "submitting" ? (
                        <>
                          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                          </svg>
                          Sending…
                        </>
                      ) : "SUBMIT REFERRAL"}
                    </button>
                  </div>
                  {status === "error" && (
                    <p className="text-red-400 text-sm mt-4">Something went wrong. Please try again or call us at (888) 535-3676.</p>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* ── CONTACT STRIP ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-lg mb-1">Have questions before referring?</p>
            <p className="text-white/55 text-sm">Our care coordination team is available Monday – Friday, 9 am – 5 pm ET.</p>
          </div>
          <div className="flex items-center gap-3">
            <Phone size={18} color={ORANGE} />
            <a href="tel:+18885353676" className="text-white font-semibold text-lg hover:opacity-80 transition-opacity">(888) 535-3676</a>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 pt-2 pb-16">
          <div className="border-t border-white/10 pt-12 grid md:grid-cols-3 gap-12 mb-12">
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
