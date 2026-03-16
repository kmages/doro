import { useState, useEffect } from "react";
import { useSEO } from "@/hooks/use-seo";
import heroImage from "@assets/Hero-image-homepage2x_1773696220635.png";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import {
  Brain, Scale, Activity, Pill, Users, Check, X, Menu, ChevronDown,
  MapPin, Phone, ChevronLeft, ChevronRight, Heart, Shield, Clock,
  Star, Info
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
      { label: "Dual Diagnosis", href: "/conditions/dual-diagnosis" },
      { label: "Clozapine", href: "/conditions/clozapine" },
    ],
  },
  {
    label: "Resources",
    href: "#",
    children: [
      { label: "Understanding Clozapine", href: "/resources/understanding-clozapine" },
      { label: "Blog", href: "/resources/blog" },
    ],
  },
  {
    label: "For Providers",
    href: "/for-providers",
  },
  {
    label: "About Doro Mind",
    href: "#",
    children: [
      { label: "Our Story", href: "/about/story" },
      { label: "Our Medical Director", href: "/about/medical-director" },
      { label: "The Doro Team", href: "/about/team" },
      { label: "Our Founders", href: "/about/founders" },
      { label: "Careers", href: "/about/careers" },
    ],
  },
];

const conditions = [
  { icon: Brain, label: "Psychosis" },
  { icon: Brain, label: "Schizophrenia" },
  { icon: Scale, label: "Weight\nManagement" },
  { icon: Activity, label: "Bipolar\nDisorder" },
  { icon: Pill, label: "Clozapine" },
  { icon: Users, label: "Family\nCoaching" },
];

const testimonials = [
  {
    quote: "Doro Mind is the only practice I trust, as a NYC-based person with treatment-resistant schizophrenia. This is because DoroMind's staff are trained by Dr. Robert Laitman, and they know how to prescribe Clozapine. Doro Mind's staff are kind and respectful, and uphold highest positive regard for clients who need it most. They are also aware of US regulations which impair quality of life for people with TRS.",
    name: "Patient, NYC",
  },
  {
    quote: "The support and care from the Doromind Team has been so valuable to our family. After five years of hitting so many obstacles and brick walls, we finally feel like there is hope for our son.",
    name: "Family Member",
  },
  {
    quote: "Doro mind was the first real human care that we received since we were plunged into this tragedy. We had been hitting every wall with lack of communication and lack of availability and resources. We were so alone and clueless. We so appreciate being able to speak with knowledgeable, hopeful, caring people who infused hope into the situation. We are so grateful.",
    name: "Family Member",
  },
  {
    quote: "The Doromind team is very knowledgeable about schizophrenia, medications and the many challenges that come along with this condition. It has been invaluable having a team to provide advice on a more in-depth basis than is usually available for our loved ones.",
    name: "Family Member",
  },
  {
    quote: "The staff are not only Clozapine experts but kind, compassionate, and accessible. The support groups and resources are wonderful. The only issue is that some providers don't want to work with Doro Mind (or disregard their input when they do connect).",
    name: "Family Member",
  },
];

const stats = [
  { value: "50%-60%", desc: "of people with serious mental illness receive no treatment at all", icon: Heart },
  { value: "1 in 20", desc: "U.S. adults experience serious mental illness each year", icon: Users },
  { value: "50%", desc: "of all lifetime mental illness begins by age 14, and 75% by age 24", icon: Brain },
];

const pillars = [
  {
    icon: Heart,
    title: "Built by people with lived experience.",
    desc: "We're here to help you with direct support and provide you with experts you can talk to directly.",
  },
  {
    icon: Clock,
    title: "We are here for you.",
    desc: "We understand that life happens at any moment. We're here when you need us.",
  },
  {
    icon: Shield,
    title: "Made for your needs, today.",
    desc: "Our tailored approach empowers your family every step of the way.",
  },
];

const helpFeatures = [
  { title: "Include the Family", sub: "as Part of the Core Care Team" },
  { title: "Whole-Person Focus,", sub: "Side-Effects Management, & Attention to Physical Health" },
  { title: "Flexible Support", sub: "When You Need It & How You Need It" },
  { title: "Deep Experience with Clozapine Management", sub: "using EASE Protocol" },
  { title: "Expertise in Complex Conditions:", sub: "Schizophrenia, Psychosis, & Related Conditions" },
];

const careBullets = [
  "Thorough psychiatric evaluations for a complete picture.",
  "Family coaching and recovery coaching.",
  "Employ specialized knowledge of Clozapine treatment protocols.",
  "Implement strategies to minimize medication side effects, including weight gain.",
  "Navigate the system to unlock support designed specifically for you.",
];

const compassBullets = [
  "Augment current provider's care with our specialized expertise.",
  "Help you locate a knowledgeable Clozapine provider in your area.",
  "Coordinate medication management and treatment plans.",
  "Family coaching and recovery coaching.",
  "On-demand support in the Doro Mind app for help between visits.",
];

const tableRows = [
  { feature: "Psychiatric medication management", standard: "check", compass: "info", care: "check" },
  { feature: "Medication management for side effects & physical health", standard: "x", compass: "info", care: "check" },
  { feature: "Full family inclusion & family coaching", standard: "x", compass: "check", care: "check" },
  { feature: "Dedicated care guide — There when you need them", standard: "x", compass: "check", care: "check" },
  { feature: "Consultation with outside providers & care navigation support", standard: "x", compass: "star", care: "check" },
  { feature: "On-demand messaging with your care team between visits", standard: "x", compass: "check", care: "check" },
  { feature: "One monthly payment for full team support", standard: "x", compass: "check", care: "check" },
  { feature: "Accessibility", standard: "dash", compass: "virtual", care: "states" },
];

const howItWorks = [
  { n: 1, title: "GET IN TOUCH", desc: "Complete our simple request form. We'll assess your needs and send a personalized membership proposal." },
  { n: 2, title: "MEET YOUR TEAM", desc: "Join the program, share your story, and connect with your dedicated care guide and expert clinician." },
  { n: 3, title: "TAKE STEPS TO MEANINGFUL RECOVERY", desc: "We'll be with you through the ups and downs — from crisis to recovery." },
];

const faqs = [
  { q: "What is the difference between Doro Care and Doro Compass?", a: "Doro Care is a full psychiatric treatment team including medication management, available in NY, NJ, CT, and CA. Doro Compass provides expert guidance, family support, and care coordination — available nationwide to anyone who needs help navigating the system." },
  { q: "How much does Doro Mind cost? Do you take insurance?", a: "We offer membership-based plans. Contact us to learn about current pricing and insurance options. We work with families to find solutions that fit their situation." },
  { q: "How do we get started?", a: "Simply click 'Get Support' or visit app.doromind.com/start. Our team will reach out to assess your needs and explain your options." },
  { q: "Can you work directly with me as the parent/spouse/family member?", a: "Yes. Family inclusion is a core part of our approach. We believe that involving the family as part of the care team leads to better outcomes for everyone." },
  { q: "Do you only work with patients needing Clozapine?", a: "No. While we have deep expertise in Clozapine management, we support individuals with a wide range of serious mental health conditions including schizophrenia, psychosis, and bipolar disorder." },
  { q: "What if our situation is very complex or we've struggled with many other treatments?", a: "Complex cases are our specialty. Our team — including Dr. Robert Laitman — has extensive experience with treatment-resistant conditions and will not give up when others have." },
  { q: "Is this a crisis service? What if we need help immediately?", a: "Doro Mind is not a crisis hotline. If you are in immediate danger, call 911 or 988 (Suicide & Crisis Lifeline). For urgent but non-emergency situations, our care team is available through the Doro Mind app." },
];

function TableCell({ type }: { type: string }) {
  if (type === "check") return <Check className="mx-auto" size={20} color={ORANGE} strokeWidth={2.5} />;
  if (type === "x") return <X className="mx-auto" size={18} color="#888" strokeWidth={2} />;
  if (type === "dash") return <span className="text-gray-400 text-lg">—</span>;
  if (type === "info") return (
    <div className="flex flex-col items-center gap-0.5">
      <Info size={14} color="rgba(255,255,255,0.6)" />
      <span className="text-[10px] text-white/60 text-center leading-tight">Guidance on<br/>Medication</span>
    </div>
  );
  if (type === "star") return (
    <div className="flex flex-col items-center gap-0.5">
      <Star size={13} color={ORANGE} fill={ORANGE} />
      <span className="text-[10px] text-white/70 text-center leading-tight">Core Service</span>
    </div>
  );
  if (type === "virtual") return <span className="text-[11px] text-white/80 text-center block leading-tight">Virtual Access to<br/>Experts Nationwide</span>;
  if (type === "states") return <span className="text-[11px] text-white/90 text-center block leading-tight font-medium">Available in<br/>NY, NJ, CT and CA</span>;
  return null;
}

export default function Home() {
  useSEO({
    title: "Doro Mind | Treatment for Schizophrenia, Bipolar & Psychosis",
    description: "Doro Mind partners with families to treat schizophrenia, psychosis, bipolar disorder, and related serious mental illnesses. Expert psychiatric care in NY, NJ, CT — plus nationwide virtual support.",
    canonical: "https://doromind.com/",
    ogTitle: "Doro Mind | Mental Health Treatment for Families",
    ogDescription: "Expert psychiatric care and family support for serious mental illness — serving NY, NJ, CT with virtual support nationwide.",
  });

  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", message: "", mailing: true });
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: true });

  useEffect(() => {
    const t = setInterval(() => setTestimonialIdx(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const prevTestimonial = () => setTestimonialIdx(i => (i - 1 + testimonials.length) % testimonials.length);
  const nextTestimonial = () => setTestimonialIdx(i => (i + 1) % testimonials.length);

  return (
    <div className="min-h-screen font-sans" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 35%, ${CREAM} 100%)` }}>

      {/* ── HEADER ── */}
      <header className="sticky top-0 z-50" style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 flex-shrink-0" data-testid="link-logo">
            <img src={doroLogo} alt="Doro Mind" className="h-9 w-9 object-contain" />
            <span className="text-white font-bold tracking-[0.2em] text-lg uppercase">Doro Mind</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <div key={link.label} className="relative"
                onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}>
                <a
                  href={link.href}
                  className="flex items-center gap-1 text-white/85 hover:text-white text-sm transition-colors px-3 py-2 rounded"
                  data-testid={`link-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={e => link.children && e.preventDefault()}>
                  {link.label}
                  {link.children && <ChevronDown size={13} className="opacity-60 mt-0.5" />}
                </a>

                {link.children && activeDropdown === link.label && (
                  <div className="absolute top-full left-0 pt-1 min-w-[220px]">
                    <div className="rounded-lg shadow-xl overflow-hidden border border-white/10"
                      style={{ background: "#1E2822" }}>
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

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden px-6 pb-5 flex flex-col gap-1 border-t border-white/10" style={{ background: DARK }}>
            {navLinks.map(link => (
              <div key={link.label}>
                <button
                  className="w-full flex items-center justify-between text-white/85 text-sm py-2.5 border-b border-white/10"
                  onClick={() => {
                    if (link.children) setMobileExpanded(mobileExpanded === link.label ? null : link.label);
                    else window.location.href = link.href;
                  }}
                  data-testid={`button-mobile-nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <span>{link.label}</span>
                  {link.children && <ChevronDown size={14} className={`transition-transform ${mobileExpanded === link.label ? 'rotate-180' : ''}`} />}
                </button>
                {link.children && mobileExpanded === link.label && (
                  <div className="pl-4 flex flex-col gap-0">
                    {link.children.map(child => (
                      <a key={child.label} href={child.href}
                        className="text-white/65 text-sm py-2 border-b border-white/5 hover:text-white/90 transition-colors"
                        data-testid={`link-mobile-nav-${child.label.toLowerCase().replace(/\s+/g, '-')}`}>
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="px-5 py-2 rounded text-white text-sm font-semibold text-center mt-3"
              style={{ background: ORANGE }} data-testid="button-mobile-get-support">
              GET SUPPORT
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ background: `linear-gradient(180deg, ${DARK} 0%, ${MID} 50%, ${DARK} 100%)` }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-0 items-center" style={{ minHeight: "600px" }}>

          {/* Left: text — vertically centered */}
          <div className="relative z-10 py-16">
            <p className="text-white/70 text-lg mb-3">We partner with families to treat</p>
            <h1 className="text-white text-4xl md:text-5xl font-semibold leading-tight mb-8">
              schizophrenia, psychosis and related conditions.
            </h1>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-hero-cta">
              GET SUPPORT
            </a>
          </div>

          {/* Right: image — right edge aligned with container boundary */}
          <div className="relative flex items-end justify-end self-stretch">
            {/* Gradient blending left edge of image into dark bg */}
            <div className="absolute inset-y-0 left-0 w-32 pointer-events-none z-10"
              style={{ background: `linear-gradient(to right, ${DARK}, transparent)` }} />
            <img
              src={heroImage}
              alt="Family using the Doro Mind app together"
              className="relative w-full object-contain object-bottom"
              style={{ maxHeight: "600px" }}
              data-testid="img-hero"
            />
          </div>

        </div>
      </section>

      {/* ── WE HELP WITH ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-4 gap-8 items-start">
          <div className="relative">
            <div className="absolute -bottom-4 -left-4 w-20 h-20 rounded-full opacity-25" style={{ background: "#4A8C6A" }} />
            <div className="absolute top-8 -left-2 w-12 h-12 rounded-full opacity-15" style={{ background: ORANGE }} />
            <h2 className="text-3xl font-semibold relative z-10" style={{ color: DARK }}>We Help With</h2>
          </div>
          <div className="md:col-span-3 grid grid-cols-3 gap-6">
            {conditions.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-3 text-center" data-testid={`item-condition-${label.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: DARK2 }}>
                  <Icon size={26} color="white" strokeWidth={1.5} />
                </div>
                <span className="text-sm font-medium whitespace-pre-line" style={{ color: DARK }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WE OFFER ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 pb-16">
          <div className="relative inline-block mb-10 w-full text-center">
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full opacity-20" style={{ background: ORANGE }} />
            <h2 className="relative z-10 text-2xl font-medium" style={{ color: DARK }}>We Offer</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-0 text-center">
            <div className="py-8 px-10 border-r border-[#d0cbc0]">
              <h3 className="text-2xl font-bold tracking-[0.15em] uppercase mb-3" style={{ color: DARK }}>Doro Care</h3>
              <p className="text-sm" style={{ color: OLIVE }}>Full psychiatric treatment team including medication management.</p>
              <p className="text-xs mt-1 font-medium" style={{ color: OLIVE }}>Available in NY, NJ, CT and CA</p>
            </div>
            <div className="py-8 px-10">
              <h3 className="text-2xl font-bold tracking-[0.15em] uppercase mb-3" style={{ color: DARK }}>Doro Compass</h3>
              <p className="text-sm" style={{ color: OLIVE }}>Expert guidance, family support and care coordination.</p>
              <p className="text-xs mt-1 font-medium" style={{ color: OLIVE }}>Available nationwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ background: `linear-gradient(180deg, ${DARK2} 0%, ${DARK} 100%)` }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-10 items-center">
            <div>
              <h2 className="text-3xl font-semibold text-white leading-snug">Hear From<br />Real Families</h2>
            </div>
            <div className="md:col-span-2 relative">
              <div className="rounded-xl p-8 relative overflow-hidden" style={{ background: MID }}>
                <div className="text-5xl font-serif mb-4 leading-none" style={{ color: ORANGE }}>&ldquo;</div>
                {/* All quotes stacked in same grid cell — box stays the height of the longest one */}
                <div style={{ display: "grid" }}>
                  {testimonials.map((t, i) => (
                    <div key={i} style={{ gridArea: "1/1", visibility: i === testimonialIdx ? "visible" : "hidden" }}>
                      <p className="text-white/90 text-sm leading-relaxed mb-6">{t.quote}</p>
                      <p className="text-white/60 text-xs font-medium">— {t.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4 mt-5 justify-between">
                <button onClick={prevTestimonial} className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors" data-testid="button-testimonial-prev">
                  <ChevronLeft size={16} />
                </button>
                <div className="flex gap-2">
                  {testimonials.map((_, i) => (
                    <button key={i} onClick={() => setTestimonialIdx(i)}
                      className="w-2 h-2 rounded-full transition-all"
                      style={{ background: i === testimonialIdx ? ORANGE : "rgba(255,255,255,0.3)" }}
                      data-testid={`button-testimonial-dot-${i}`} />
                  ))}
                </div>
                <button onClick={nextTestimonial} className="w-9 h-9 rounded-full flex items-center justify-center border border-white/20 text-white hover:bg-white/10 transition-colors" data-testid="button-testimonial-next">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: `linear-gradient(180deg, ${DARK} 0%, ${DARK2} 100%)` }}>
        <div className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-3 gap-10 text-center">
          {stats.map(({ value, desc, icon: Icon }) => (
            <div key={value} className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "#EDE8D8" }}>
                <Icon size={30} style={{ color: DARK }} strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-3xl font-bold text-white mb-1">{value}</div>
                <div className="text-white/65 text-sm leading-relaxed">{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINDING SUPPORT ── */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex-1 h-px bg-gray-200" />
            <h2 className="text-2xl font-semibold whitespace-nowrap" style={{ color: DARK }}>Finding the Right Support Can Be Challenging</h2>
            <div className="flex-1 h-px bg-gray-200" />
          </div>
          <p className="text-gray-500 mb-6">Our experts specialize in complex situations.</p>
          <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
            className="text-sm font-bold tracking-wide uppercase hover:underline block mb-4"
            style={{ color: ORANGE }} data-testid="link-explore-steps">
            EXPLORE YOUR NEXT STEPS &rsaquo;
          </a>
          <a href="https://app.doromind.com/quiz" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: ORANGE }} data-testid="button-take-quiz">
            TAKE OUR QUIZ
          </a>
        </div>
      </section>

      {/* ── MEET OUR TEAM (Medical Director + Founders grouped) ── */}
      <section className="bg-white">
        {/* Medical Director */}
        <div className="max-w-5xl mx-auto px-6 pb-16 pt-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Meet Our Medical Director</p>
            <h2 className="text-4xl md:text-5xl mb-2" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>Robert Laitman,</h2>
            <p className="text-lg font-light tracking-wide mb-5" style={{ color: OLIVE }}>MD &middot; Psychiatric Internist</p>
            <p className="text-sm leading-relaxed mb-4" style={{ color: OLIVE }}>
              Dr. Laitman is dedicated to transforming the treatment paradigm for psychosis. He is an internationally recognized expert in Clozapine management, driven by his family's personal journey supporting his son through schizophrenia.
            </p>
            <p className="text-sm italic leading-relaxed mb-5 pl-4 border-l-2" style={{ color: MID, borderColor: ORANGE }}>
              &ldquo;Recovery is not only possible — it's achievable with the right care.&rdquo;
            </p>
            <a href="#" className="text-sm font-bold tracking-wide uppercase hover:underline"
              style={{ color: ORANGE }} data-testid="link-meet-dr-laitman">
              MEET DR. LAITMAN &rsaquo;
            </a>
          </div>
          <div className="flex justify-center">
            <div className="w-56 h-56 rounded-full overflow-hidden flex items-center justify-center shadow-lg" style={{ background: "#c4a080" }}>
              <div className="w-full h-full rounded-full" style={{ background: "linear-gradient(135deg, #c4a080 0%, #8a6040 100%)" }} />
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="max-w-4xl mx-auto px-6">
          <div className="border-t" style={{ borderColor: "rgba(86,107,94,0.12)" }} />
        </div>

        {/* Founders */}
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full overflow-hidden shadow-lg" style={{ background: "linear-gradient(135deg, #e8e0d4 0%, #d4c8b8 100%)" }}>
              <div className="w-full h-full rounded-full flex items-center justify-center">
                <Users size={64} color="rgba(61,82,69,0.3)" strokeWidth={1} />
              </div>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Meet Our Founders</p>
            <h2 className="text-4xl md:text-5xl mb-2" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>Growing from a</h2>
            <h2 className="text-4xl md:text-5xl italic mb-4" style={{ fontFamily: "'PT Serif', serif", color: DARK, fontWeight: 400 }}>lived experience.</h2>
            <p className="text-sm italic mb-5 pl-4 border-l-2" style={{ color: OLIVE, borderColor: ORANGE }}>&ldquo;Beyond expertise, there's empathy.&rdquo;</p>
            <p className="text-sm leading-relaxed mb-2" style={{ color: OLIVE }}>
              Brady and Mimi founded Doro Mind with over 38 years in healthcare tech and a shared understanding of mental health recovery — both having supported their siblings. This firsthand understanding fuels our mission.
            </p>
            <p className="text-sm font-semibold mb-6" style={{ color: DARK }}>To close the gap in accessible, effective, and truly compassionate care.</p>
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="flex flex-col gap-0.5">
                <p className="text-base font-semibold" style={{ fontFamily: "'PT Serif', serif", color: DARK }}>Mimi Liu</p>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: ORANGE }}>Co-founder</p>
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-base font-semibold" style={{ fontFamily: "'PT Serif', serif", color: DARK }}>Brady Richards</p>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase" style={{ color: ORANGE }}>Co-founder</p>
              </div>
            </div>
            <a href="/about/story" className="text-sm font-bold tracking-wide uppercase hover:underline"
              style={{ color: ORANGE }} data-testid="link-meet-founders">
              MEET OUR FOUNDERS &rsaquo;
            </a>
          </div>
        </div>
      </section>

      {/* ── FEATURE PILLARS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
          {pillars.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex flex-col items-center text-center gap-4">
              <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: "#f0ece0" }}>
                <Icon size={30} style={{ color: DARK2 }} strokeWidth={1.5} />
              </div>
              <h3 className="font-semibold text-base" style={{ color: DARK }}>{title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── HELP THAT IS HELPFUL ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 pb-16">
          <div className="rounded-2xl overflow-hidden grid md:grid-cols-2" style={{ background: MID }}>
            <div className="p-10 flex flex-col justify-center">
              <h2 className="text-3xl font-semibold text-white mb-4">Help that is Helpful</h2>
              <p className="text-white/70 text-sm leading-relaxed mb-8">
                Leaving the hospital with a paper prescription note and a pat on the back isn't going to cut it. Your life doesn't pause because a loved one is struggling. We understand that you need real help.
              </p>
              <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
                className="inline-block px-6 py-2.5 rounded text-white text-sm font-semibold w-fit transition-opacity hover:opacity-90"
                style={{ background: ORANGE, border: `2px solid ${ORANGE}` }} data-testid="button-help-get-started">
                GET STARTED
              </a>
            </div>
            <div className="p-10 flex flex-col gap-5">
              {helpFeatures.map(({ title, sub }) => (
                <div key={title} className="flex gap-4 items-start">
                  <div className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center border border-white/25">
                    <Check size={15} color="rgba(255,255,255,0.85)" strokeWidth={2.5} />
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">
                    <span className="font-semibold text-white">{title}</span> {sub}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DORO CARE ── */}
      <section className="bg-white">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full overflow-hidden" style={{ background: "radial-gradient(circle, #f0c080 0%, #e8956a 60%, #c87040 100%)" }}>
              <div className="w-full h-full flex items-center justify-center">
                <div className="w-40 h-40 rounded-full" style={{ background: "linear-gradient(135deg, rgba(45,74,56,0.6) 0%, rgba(45,74,56,0.2) 100%)" }} />
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <img src={doroLogo} alt="Doro Mind" className="h-7 w-7 object-contain" />
              <h2 className="text-2xl font-bold tracking-[0.15em] uppercase" style={{ color: DARK }}>Doro Care</h2>
            </div>
            <p className="text-sm font-semibold mb-1" style={{ color: OLIVE }}>Available in NY, NJ, CT &amp; CA</p>
            <p className="text-gray-600 text-sm mb-5">Your care team from stabilization to recovery.</p>
            <div className="flex flex-col gap-3 mb-6">
              {careBullets.map(b => (
                <div key={b} className="flex gap-3 items-start">
                  <Check size={16} style={{ color: ORANGE }} className="mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
            <a href="#" className="text-sm font-bold tracking-wide uppercase hover:underline"
              style={{ color: ORANGE }} data-testid="link-explore-doro-care">
              EXPLORE DORO CARE &rsaquo;
            </a>
          </div>
        </div>
      </section>

      {/* ── DORO COMPASS ── */}
      <section className="bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <img src={doroLogo} alt="Doro Mind" className="h-7 w-7 object-contain" />
              <h2 className="text-2xl font-bold tracking-[0.15em] uppercase" style={{ color: DARK }}>Doro Compass</h2>
            </div>
            <p className="text-gray-600 text-sm mb-1">Navigation, answers, and direction when you need it.</p>
            <div className="flex flex-col gap-3 mb-6 mt-5">
              {compassBullets.map(b => (
                <div key={b} className="flex gap-3 items-start">
                  <Check size={16} style={{ color: ORANGE }} className="mt-0.5 flex-shrink-0" strokeWidth={2.5} />
                  <span className="text-sm text-gray-700">{b}</span>
                </div>
              ))}
            </div>
            <a href="#" className="text-sm font-bold tracking-wide uppercase hover:underline"
              style={{ color: ORANGE }} data-testid="link-explore-doro-compass">
              EXPLORE DORO COMPASS &rsaquo;
            </a>
          </div>
          <div className="flex justify-center">
            <div className="w-64 h-64 rounded-full overflow-hidden" style={{ background: "radial-gradient(circle, #f0c080 0%, #e8956a 60%, #c87040 100%)" }}>
              <div className="w-full h-full flex items-center justify-center">
                <Users size={72} color="rgba(255,255,255,0.4)" strokeWidth={1} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE DORO MIND DIFFERENCE ── */}
      <section style={{ background: `linear-gradient(180deg, ${DARK2} 0%, ${MID} 50%, ${DARK2} 100%)` }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-semibold text-white mb-2">The Doro Mind Difference</h2>
            <p className="text-white/60 text-sm">Choose a partner dedicated to expert, compassionate, and family-integrated care.</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr>
                  <th className="text-left py-4 pr-6 text-white/50 font-normal w-2/5" />
                  <th className="py-4 px-4 text-center rounded-t-xl" style={{ background: "rgba(255,255,255,0.08)" }}>
                    <span className="text-white font-semibold text-xs block leading-tight">Standard<br/>Outpatient<br/>Psychiatry</span>
                  </th>
                  <th className="py-4 px-4 text-center rounded-t-xl" style={{ background: "#3D6652" }}>
                    <span className="text-white font-bold tracking-[0.12em] text-xs uppercase block">Doro<br/>Compass</span>
                  </th>
                  <th className="py-4 px-4 text-center rounded-t-xl" style={{ background: "#2E4E3C" }}>
                    <span className="text-white font-bold tracking-[0.12em] text-xs uppercase block">Doro<br/>Care</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className="border-t border-white/10">
                    <td className="py-4 pr-6 text-white/75 text-sm leading-snug">{row.feature}</td>
                    <td className="py-4 px-4 text-center" style={{ background: "rgba(255,255,255,0.04)" }}>
                      <TableCell type={row.standard} />
                    </td>
                    <td className="py-4 px-4 text-center" style={{ background: "rgba(61,102,82,0.4)" }}>
                      <TableCell type={row.compass} />
                    </td>
                    <td className="py-4 px-4 text-center" style={{ background: "rgba(46,78,60,0.5)" }}>
                      <TableCell type={row.care} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section style={{ background: `linear-gradient(180deg, ${DARK2} 0%, ${DARK} 100%)` }}>
        <div className="max-w-5xl mx-auto px-6 py-16 relative">
          <div className="text-center mb-12">
            <div className="flex items-center gap-4 justify-center">
              <div className="flex-1 max-w-xs h-px" style={{ background: "rgba(240,147,67,0.4)" }} />
              <h2 className="text-3xl font-semibold text-white">How it Works</h2>
              <div className="flex-1 max-w-xs h-px" style={{ background: "rgba(240,147,67,0.4)" }} />
            </div>
          </div>

          <div className="absolute left-6 bottom-0 w-48 h-48 rounded-full opacity-15" style={{ background: "radial-gradient(circle, #4A8C6A 0%, transparent 70%)" }} />
          <div className="absolute right-0 top-20 w-36 h-36 rounded-full opacity-10" style={{ background: ORANGE }} />

          <div className="flex flex-col gap-8 relative z-10 max-w-2xl mx-auto">
            {howItWorks.map(({ n, title, desc }) => (
              <div key={n} className="flex gap-6 items-start">
                <div className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-bold border-2"
                  style={{ borderColor: ORANGE, color: ORANGE, background: "transparent" }}>
                  {n}
                </div>
                <div>
                  <p className="text-white font-bold text-sm tracking-wide uppercase mb-1">{title}</p>
                  <p className="text-white/65 text-sm leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APP DOWNLOAD ── */}
      <section style={{ background: `linear-gradient(180deg, ${DARK} 0%, ${MID} 50%, ${DARK2} 100%)` }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-semibold text-white mb-3 leading-snug">
              Wondering how Doro Mind can support your family?
            </h2>
            <p className="text-white/70 text-sm mb-8">Download the mobile app to start your personalized conversation today.</p>
            <div className="flex gap-4 flex-wrap">
              <a href="https://apps.apple.com/us/app/doro-mind/id6670178468" target="_blank" rel="noopener noreferrer"
                className="px-6 py-2.5 rounded border-2 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.5)" }} data-testid="button-download-ios">
                DOWNLOAD FOR iOS
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.doromind.app" target="_blank" rel="noopener noreferrer"
                className="px-6 py-2.5 rounded border-2 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
                style={{ borderColor: "rgba(255,255,255,0.5)" }} data-testid="button-download-android">
                DOWNLOAD FOR ANDROID
              </a>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-52 bg-white rounded-3xl shadow-2xl overflow-hidden" style={{ aspectRatio: "9/18" }}>
              <div className="h-6 rounded-t-3xl flex items-center justify-center" style={{ background: "#1a1a1a" }}>
                <div className="w-16 h-1.5 rounded-full bg-gray-700" />
              </div>
              <div className="flex-1 h-full p-3 flex flex-col gap-2" style={{ background: "#f5f5f5" }}>
                <div className="flex items-center gap-2 bg-white rounded-xl p-2 shadow-sm">
                  <img src={doroLogo} alt="Doro Mind" className="h-5 w-5 object-contain" />
                  <span className="text-xs font-semibold" style={{ color: DARK }}>Doro Mind</span>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm ml-auto max-w-[75%]">
                  <p className="text-xs text-gray-700">Hello! Thank you for getting in touch. Let's get started talking about your situation...</p>
                </div>
                <div className="rounded-xl p-3 max-w-[80%]" style={{ background: "#3D5245" }}>
                  <p className="text-xs text-white">I'm concerned about my son's recent hospitalization. How can you help?</p>
                </div>
                <div className="bg-white rounded-xl p-3 shadow-sm ml-auto max-w-[85%]">
                  <p className="text-xs text-gray-700">Is this his first hospitalization for psychosis? We have a range of services that can help...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT US ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-start">
          <div className="flex justify-center pt-8">
            <div className="w-64 h-64 rounded-full overflow-hidden" style={{ background: "radial-gradient(circle, #f0c080 0%, #e8956a 60%, #c87040 100%)" }}>
              <div className="w-full h-full flex items-center justify-center">
                <Heart size={72} color="rgba(255,255,255,0.4)" strokeWidth={1} />
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-semibold mb-6" style={{ color: DARK }}>Contact Us</h2>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-gray-500 block mb-1">First Name *</label>
                <input type="text" value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })}
                  className="w-full border-b border-gray-400 bg-transparent py-1.5 text-sm focus:outline-none focus:border-gray-700"
                  style={{ color: DARK }} data-testid="input-first-name" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Last Name *</label>
                <input type="text" value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })}
                  className="w-full border-b border-gray-400 bg-transparent py-1.5 text-sm focus:outline-none focus:border-gray-700"
                  style={{ color: DARK }} data-testid="input-last-name" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs text-gray-500 block mb-1">Email *</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                  className="w-full border-b border-gray-400 bg-transparent py-1.5 text-sm focus:outline-none focus:border-gray-700"
                  style={{ color: DARK }} data-testid="input-email" />
              </div>
              <div>
                <label className="text-xs text-gray-500 block mb-1">Phone *</label>
                <input type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                  className="w-full border-b border-gray-400 bg-transparent py-1.5 text-sm focus:outline-none focus:border-gray-700"
                  style={{ color: DARK }} data-testid="input-phone" />
              </div>
            </div>
            <div className="mb-5">
              <label className="text-xs text-gray-500 block mb-1">Message *</label>
              <input type="text" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full border-b border-gray-400 bg-transparent py-1.5 text-sm focus:outline-none focus:border-gray-700"
                style={{ color: DARK }} data-testid="input-message" />
            </div>
            <label className="flex items-center gap-2 mb-5 cursor-pointer">
              <input type="checkbox" checked={form.mailing} onChange={e => setForm({ ...form, mailing: e.target.checked })}
                className="w-4 h-4 rounded" style={{ accentColor: ORANGE }} data-testid="checkbox-mailing" />
              <span className="text-sm text-gray-600">Join our mailing list</span>
            </label>
            <button className="px-7 py-2.5 rounded text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: ORANGE }} data-testid="button-contact-send">
              SEND
            </button>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-white">
        <div className="max-w-3xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold text-center mb-10" style={{ color: DARK }}>Frequently Asked Questions</h2>
          <div className="flex flex-col divide-y divide-gray-200">
            {faqs.map((faq, i) => (
              <div key={i}>
                <button
                  className="w-full flex items-center justify-between py-4 text-left gap-4 hover:opacity-80 transition-opacity"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  data-testid={`button-faq-${i}`}>
                  <span className="text-sm font-medium" style={{ color: DARK }}>{faq.q}</span>
                  <div className="w-7 h-7 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                    style={{ borderColor: "#ccc" }}>
                    {openFaq === i
                      ? <ChevronDown size={14} color="#888" />
                      : <span className="text-gray-400 text-lg leading-none pb-0.5">+</span>}
                  </div>
                </button>
                {openFaq === i && (
                  <div className="pb-5 pr-10">
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR LOCATION ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold mb-5" style={{ color: DARK }}>Our Location</h2>
            <p className="font-bold text-sm mb-1" style={{ color: DARK }}>DORO MIND</p>
            <p className="text-gray-600 text-sm mb-4">83 South Bedford Rd, Suite 201<br />Mt. Kisco, New York (NY) 10549</p>
            <p className="text-gray-600 text-sm">Visit us in person in the Greater NY area<br />or connect virtually nationwide.</p>
          </div>
          <div className="rounded-xl overflow-hidden shadow-md h-56 flex items-center justify-center" style={{ background: "#e8e0d0" }}>
            <div className="text-center">
              <MapPin size={32} style={{ color: OLIVE }} className="mx-auto mb-2" />
              <p className="text-sm text-gray-500">83 South Bedford Rd, Suite 201</p>
              <p className="text-xs text-gray-400">Mt. Kisco, NY 10549</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: `linear-gradient(180deg, ${DARK2} 0%, ${DARK} 40%)` }}>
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
                    <a href={link.href} className="text-white/70 text-sm hover:text-white transition-colors"
                      data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                      {link.label}
                    </a>
                    {link.children && (
                      <div className="mt-1 ml-3 flex flex-col gap-1">
                        {link.children.map(child => (
                          <a key={child.label} href={child.href}
                            className="text-white/40 text-xs hover:text-white/70 transition-colors"
                            data-testid={`link-footer-${child.label.toLowerCase().replace(/\s+/g, '-')}`}>
                            {child.label}
                          </a>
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
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                      data-testid="input-footer-name" />
                  </div>
                  <div>
                    <label className="text-xs text-white/40 block mb-1">Email *</label>
                    <input type="email" value={footerForm.email} onChange={e => setFooterForm({ ...footerForm, email: e.target.value })}
                      className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                      data-testid="input-footer-email" />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Phone *</label>
                  <input type="tel" value={footerForm.phone} onChange={e => setFooterForm({ ...footerForm, phone: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                    data-testid="input-footer-phone" />
                </div>
                <div>
                  <label className="text-xs text-white/40 block mb-1">Message *</label>
                  <input type="text" value={footerForm.message} onChange={e => setFooterForm({ ...footerForm, message: e.target.value })}
                    className="w-full border-b border-white/20 bg-transparent py-1 text-sm text-white focus:outline-none focus:border-white/50"
                    data-testid="input-footer-message" />
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={footerForm.mailing} onChange={e => setFooterForm({ ...footerForm, mailing: e.target.checked })}
                    className="w-4 h-4" style={{ accentColor: ORANGE }} data-testid="checkbox-footer-mailing" />
                  <span className="text-sm text-white/60">Join our mailing list</span>
                </label>
                <button className="px-6 py-2 rounded text-white text-sm font-semibold w-fit transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }} data-testid="button-footer-send">
                  SEND
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-white/35 text-xs">2026 All Rights Reserved</p>
            <div className="flex gap-4">
              <a href="#" className="text-white/35 text-xs hover:text-white/60 transition-colors" data-testid="link-privacy">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="#" className="text-white/35 text-xs hover:text-white/60 transition-colors" data-testid="link-terms">Terms and Conditions</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
