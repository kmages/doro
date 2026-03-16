import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, ChevronRight, MapPin, Phone, Plus, Minus } from "lucide-react";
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

const inPageNav = [
  { label: "Understanding", href: "#understanding" },
  { label: "Symptoms", href: "#symptoms" },
  { label: "Stages", href: "#stages" },
  { label: "Early Signs", href: "#early-signs" },
  { label: "Causes", href: "#causes" },
  { label: "Diagnosis", href: "#diagnosis" },
  { label: "Treatment", href: "#treatment" },
];

const symptomDomains = [
  {
    title: "Delusions",
    intro: "Delusions are strong beliefs that are not based on reality. Your loved one may firmly believe something even when there is clear evidence to the contrary, and they may not recognize that anything is wrong.",
    types: [
      { name: "Persecutory", desc: "Your loved one might believe they are being spied on, followed, or targeted somehow, making them feel unsafe or suspicious of others." },
      { name: "Referential", desc: "Everyday events — a TV commercial, a song, a stranger's conversation — might seem specifically directed at them." },
      { name: "Grandiose", desc: "Your loved one may believe they have exceptional abilities, fame, or importance far beyond what is real." },
      { name: "Erotomanic", desc: "Your loved one may believe that someone, often a stranger or celebrity, is in love with them." },
      { name: "Nihilistic", desc: "Your loved one may believe the world is ending, that they are already dead, or that parts of their body no longer exist." },
      { name: "Somatic", desc: "Your loved one may believe they have a serious illness despite no medical evidence supporting that belief." },
    ],
  },
  {
    title: "Hallucinations",
    intro: "Hallucinations are perceived experiences that feel completely real but happen without an external stimulus causing them. These symptoms are not imagined — they are part of a real mental health condition.",
    types: [
      { name: "Auditory", desc: "The most common type, especially in schizophrenia — hearing voices others can't hear, usually perceived as coming from outside their head." },
      { name: "Visual", desc: "Seeing things that aren't there. More common in conditions like Lewy body dementia or severe alcohol withdrawal." },
      { name: "Tactile", desc: "Feeling sensations on the skin — like bugs crawling or being touched — without a physical cause." },
      { name: "Olfactory", desc: "Smelling things others don't smell, often an unpleasant scent." },
      { name: "Gustatory", desc: "Tasting something without eating anything." },
      { name: "Proprioceptive", desc: "Feeling unusual sensations about the position or movement of the body, even when nothing is actually happening." },
    ],
  },
  {
    title: "Disorganized Thinking",
    intro: "Disorganized thinking affects how your loved one speaks and communicates, often making their speech difficult to follow or understand. In healthy thinking, speech is logical and goal-directed — this pattern can break down in several ways.",
    types: [
      { name: "Loose Associations", desc: "Jumping from one idea to another that isn't clearly connected." },
      { name: "Tangential Speech", desc: "Including too many unnecessary details and taking a long time to get to the point — or never reaching it." },
      { name: "Derailment", desc: "Straying from the topic completely and never returning to the main idea." },
      { name: "Word Salad", desc: "Randomly mixing words that do not make sense together." },
      { name: "Neologisms", desc: "Making up new words that don't exist, or that have meaning only to your loved one." },
      { name: "Perseveration", desc: "Repeating the same word, idea, or phrase again and again." },
    ],
  },
  {
    title: "Disorganized Behavior",
    intro: "Disorganized behavior refers to actions or emotional responses that don't seem to make sense and interfere with daily life.",
    types: [
      { name: "Goal-Directed Difficulty", desc: "Struggling to complete everyday tasks because their actions aren't purposeful or organized." },
      { name: "Inappropriate Affect", desc: "Showing emotional responses that seem out of place — laughing during a serious moment or reacting with anger without a clear reason." },
      { name: "Impulsivity", desc: "Acting without thinking, sometimes in ways that feel inappropriate or confusing to others." },
      { name: "Catatonia", desc: "A specific type involving a dramatic decrease in movement or response — remaining very still and unresponsive (immobility or rigidity), or repeating the same movement." },
    ],
  },
  {
    title: "Negative Symptoms",
    intro: "Negative symptoms are a decrease or loss of normal functioning in behavior, speech, or emotional expression. These can sometimes look like depression but are part of conditions like schizophrenia.",
    types: [
      { name: "Flat Affect", desc: "Limited facial expressions or emotional responses." },
      { name: "Alogia", desc: "Minimal speech or difficulty starting and sustaining conversations." },
      { name: "Avolition", desc: "Low motivation or trouble starting or finishing tasks, even basic ones." },
      { name: "Anhedonia", desc: "Lack of interest in activities that used to bring joy." },
      { name: "Inattention", desc: "Trouble concentrating or staying engaged in daily life." },
    ],
  },
];

const stages = [
  {
    name: "Prodrome",
    label: "Early Stage",
    desc: "Subtle changes in thoughts, feelings, or behavior — withdrawal from others, mood shifts, trouble focusing, or unusual thoughts. Signs can be vague and are often challenging to recognize. Early identification can make a meaningful difference in treatment and outcomes.",
  },
  {
    name: "Acute",
    label: "Active Stage",
    desc: "Symptoms become more evident and disruptive — delusions, disorganized thinking, or unusual behavior may be clearly observable. This is often the point at which professional support should be sought.",
  },
  {
    name: "Recovery",
    label: "Recovery Stage",
    desc: "With treatment, your loved one may experience relief from symptoms and regain stability. This phase focuses on healing, rebuilding daily functioning, and preventing relapse. Ongoing support over time remains important.",
  },
];

const earlySigns = [
  "Growing suspicious of others or developing paranoid thoughts",
  "Difficulty thinking clearly or logically",
  "Withdrawing from social life or spending more time alone",
  "Expressing unusual ideas or showing very strong or very flat emotions",
  "Neglecting personal hygiene or self-care",
  "Trouble sleeping or not sleeping much",
  "Confusing fantasy with reality",
  "Trouble expressing thoughts or communicating clearly",
  "Sudden drop in school or job performance",
  "Emotional ups and downs",
  "Heightened anxiety",
  "Low motivation or energy",
  "Difficulty managing daily responsibilities",
];

const causes = [
  "Genetic vulnerability",
  "Changes in brain development or function",
  "Exposure to stress or trauma",
  "Substance use",
  "Sleep deprivation",
  "Head trauma",
  "Age-related illnesses (Parkinson's, Alzheimer's)",
  "Schizophrenia",
  "Bipolar disorder",
  "Severe depression",
];

const diagnosisHistory = [
  "When symptoms started and how they've progressed",
  "Previous psychiatric conditions or hospitalizations",
  "Current and past medical issues",
  "Medications (psychiatric and non-psychiatric)",
  "Substance use history",
  "Social and family background",
  "Exposure to trauma",
  "Suicidal thoughts or previous attempts",
  "Hallucinations or unusual perceptions",
];

const diagnosisObserve = [
  "Appearance and behavior",
  "Speech and communication",
  "Mood and emotional expression",
  "Thought patterns and content",
  "Insight and judgment",
];

const diagnosisTests = [
  "Urine toxicology screening",
  "Blood work (CBC, metabolic panel, liver/thyroid function, vitamin B12)",
  "HIV testing",
  "Brain imaging (CT scan or MRI)",
  "EEG (to assess brain activity)",
  "Lumbar puncture (if indicated)",
  "Autoimmune or rheumatologic testing",
];

const treatments = [
  {
    title: "Medication Management",
    desc: "Antipsychotic medications are often a core part of treatment. Since each person responds differently, our providers work closely with you to find the most effective medication with the fewest side effects. Adjunct medications like antidepressants or mood stabilizers may also be considered.",
  },
  {
    title: "Cognitive Behavioral Therapy (CBT)",
    desc: "CBT helps your loved one better understand and manage distressing thoughts or perceptions, build coping strategies, and improve insight into their condition — empowering them to actively participate in their own recovery.",
  },
  {
    title: "Clozapine Treatment",
    desc: "Clozapine is a proven antipsychotic for those who have not responded to other medications. Dr. Robert Laitman specializes in Clozapine-based treatment, providing personalized, closely monitored care to ensure it's administered safely and responsibly.",
  },
  {
    title: "Coordinated Specialty Care",
    desc: "Doro Mind embraces a team-based, recovery-oriented model of care. We involve you and existing providers in treatment planning to achieve better long-term outcomes.",
  },
  {
    title: "Inpatient or Crisis Support When Needed",
    desc: "When short-term hospitalization or intensive care may be necessary, our team offers support to ensure a smooth transition between levels of care and continues to guide you throughout the recovery process.",
  },
  {
    title: "Support for Underlying Conditions",
    desc: "Your loved one may also experience co-occurring conditions such as substance use, trauma, anxiety, or mood disorders. Our team helps address these through integrated care.",
  },
];

function AccordionItem({ domain, isOpen, onToggle }: {
  domain: typeof symptomDomains[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b" style={{ borderColor: "rgba(0,0,0,0.08)" }}>
      <button
        className="w-full flex items-center justify-between py-5 text-left gap-4 group"
        onClick={onToggle}
        aria-expanded={isOpen}
        data-testid={`accordion-${domain.title.toLowerCase().replace(/\s+/g, '-')}`}>
        <span className="text-base font-semibold" style={{ color: DARK }}>{domain.title}</span>
        <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors"
          style={{ background: isOpen ? ORANGE : DARK2 }}>
          {isOpen
            ? <Minus size={13} color="white" strokeWidth={2.5} />
            : <Plus size={13} color="white" strokeWidth={2.5} />}
        </span>
      </button>
      {/* Content always in the DOM for search engine indexing — CSS only controls visibility */}
      <div style={{
        maxHeight: isOpen ? "2000px" : "0",
        overflow: "hidden",
        transition: "max-height 0.35s ease",
      }}>
        <div className="pb-6">
          <p className="text-sm leading-relaxed mb-5" style={{ color: OLIVE }}>{domain.intro}</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {domain.types.map(({ name, desc }) => (
              <div key={name} className="rounded-lg p-4" style={{ background: DARK2 }}>
                <p className="text-xs font-bold tracking-wide text-white mb-1.5">{name}</p>
                <p className="text-xs leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Psychosis() {
  useSEO({
    title: "Psychosis: Symptoms, Causes, Stages & Treatment | Doro Mind",
    description: "Learn about psychosis — including delusions, hallucinations, disorganized thinking, early warning signs, stages, causes, and evidence-based treatment options. Expert care from Doro Mind.",
    canonical: "https://doromind.com/conditions/psychosis",
    ogTitle: "Understanding Psychosis | Doro Mind",
    ogDescription: "Expert information on psychosis symptoms, causes, stages, and treatment — from the clinical team at Doro Mind.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [openDomain, setOpenDomain] = useState<string | null>("Delusions");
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
        <div className="max-w-5xl mx-auto px-6 pt-16 pb-12">
          <div className="flex items-center gap-2 text-white/40 text-xs mb-6">
            <a href="/" className="hover:text-white/70 transition-colors">Home</a>
            <ChevronRight size={12} />
            <span className="text-white/60">Conditions</span>
            <ChevronRight size={12} />
            <span style={{ color: ORANGE }}>Psychosis</span>
          </div>
          <div className="max-w-2xl">
            <h1 className="text-white text-5xl md:text-6xl font-semibold leading-tight mb-6">Psychosis</h1>
            <p className="text-white/70 text-lg leading-relaxed">
              A group of symptoms that disrupt how the mind processes information, leading to a loss of contact with reality. Understanding what psychosis looks like — and how to help — can make all the difference.
            </p>
          </div>
        </div>

        {/* In-page nav */}
        <div style={{ background: DARK2, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
          <div className="max-w-5xl mx-auto px-6 overflow-x-auto">
            <div className="flex gap-0 min-w-max">
              {inPageNav.map(({ label, href }) => (
                <a key={label} href={href}
                  className="px-4 py-3.5 text-xs font-semibold tracking-wide text-white/50 hover:text-white border-b-2 border-transparent hover:border-orange-400 transition-all whitespace-nowrap"
                  style={{ borderBottomColor: undefined }}
                  onMouseEnter={e => (e.currentTarget.style.borderBottomColor = ORANGE)}
                  onMouseLeave={e => (e.currentTarget.style.borderBottomColor = "transparent")}>
                  {label.toUpperCase()}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── UNDERSTANDING ── */}
      <section id="understanding" style={{ background: "white", scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ color: ORANGE }}>Understanding Psychosis</p>
            <p className="text-base leading-relaxed mb-4" style={{ color: DARK }}>
              Psychosis refers to a cluster of psychological symptoms that result in a disrupted sense of reality. While only about 1.5 to 3.5 percent of people may meet the diagnostic criteria for a psychotic disorder, many others may experience at least one psychotic symptom at some point in their lives.
            </p>
            <p className="text-base leading-relaxed mb-4" style={{ color: OLIVE }}>
              These symptoms are not limited to a single diagnosis — psychosis can appear across a wide range of psychiatric, neuropsychiatric, neurodevelopmental, and medical conditions. It is one of the main symptoms of the schizophrenia spectrum and related disorders.
            </p>
            <p className="text-base leading-relaxed" style={{ color: OLIVE }}>
              The impact of psychosis is often far-reaching, deeply affecting not only those experiencing it but also their families and caregivers. Due to its complex and usually distressing nature, psychosis remains a primary focus of our comprehensive mental health care and treatment programs.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="rounded-xl p-6 text-center" style={{ background: DARK2 }}>
              <p className="text-3xl font-bold text-white mb-1">1.5–3.5<span className="text-lg">%</span></p>
              <p className="text-white/55 text-xs leading-snug">of people meet the full diagnostic criteria for a psychotic disorder</p>
            </div>
            <div className="rounded-xl p-6" style={{ background: CREAM }}>
              <p className="text-xs font-bold tracking-wide mb-2" style={{ color: ORANGE }}>DEFINED BY THE DSM-5</p>
              <p className="text-xs leading-relaxed" style={{ color: OLIVE }}>Psychotic disorders are defined by abnormalities in at least one of five core symptom domains, which can occur across primary or medically-induced conditions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SYMPTOMS ── */}
      <section id="symptoms" style={{ background: CREAM, scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>The 5 Core Symptom Domains</p>
          <h2 className="text-3xl font-semibold mb-2" style={{ color: DARK }}>Recognizing the Symptoms</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            According to the DSM-5, psychotic disorders are defined by abnormalities in at least one of five core symptom domains. Select each to learn more.
          </p>
          <div className="bg-white rounded-2xl px-8 py-2">
            {symptomDomains.map(domain => (
              <AccordionItem
                key={domain.title}
                domain={domain}
                isOpen={openDomain === domain.title}
                onToggle={() => setOpenDomain(openDomain === domain.title ? null : domain.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── STAGES ── */}
      <section id="stages" style={{ background: DARK2, scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>The Journey</p>
          <h2 className="text-3xl font-semibold text-white mb-3">Stages of Psychosis</h2>
          <p className="text-white/65 text-base mb-10">
            Psychosis typically unfolds in three stages. Understanding them can help guide timely and appropriate care.
          </p>
          <div className="grid md:grid-cols-3 gap-0 relative">
            {/* connecting line */}
            <div className="hidden md:block absolute top-8 left-[16.67%] right-[16.67%] h-0.5" style={{ background: "rgba(255,255,255,0.1)" }} />
            {stages.map(({ name, label, desc }, i) => (
              <div key={name} className="flex flex-col items-center text-center px-6 pb-6">
                <div className="relative z-10 w-16 h-16 rounded-full flex flex-col items-center justify-center mb-5 border-2"
                  style={{ background: i === 1 ? ORANGE : MID, borderColor: i === 1 ? ORANGE : "rgba(255,255,255,0.15)" }}>
                  <span className="text-white font-bold text-lg">{i + 1}</span>
                </div>
                <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: i === 1 ? ORANGE : "rgba(255,255,255,0.4)" }}>{label}</p>
                <h3 className="text-lg font-semibold text-white mb-3">{name}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EARLY SIGNS ── */}
      <section id="early-signs" style={{ background: "white", scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>What to Watch For</p>
          <h2 className="text-3xl font-semibold mb-3" style={{ color: DARK }}>Early Signs of Psychosis</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            Your loved one may show changes in behavior before any signs of psychosis begin. Recognizing these warning signs early can make a meaningful difference.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-8">
            {earlySigns.map((sign, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg p-4" style={{ background: CREAM }}>
                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: ORANGE }} />
                <p className="text-sm leading-relaxed" style={{ color: DARK }}>{sign}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-6" style={{ background: DARK2 }}>
            <p className="text-white/80 text-sm leading-relaxed">
              In some cases, psychosis can lead to behavior that is unpredictable or alarming. It's important to understand that with effective management and meaningful support, the risk of harm to oneself or others can be significantly reduced.
            </p>
          </div>
        </div>
      </section>

      {/* ── CAUSES ── */}
      <section id="causes" style={{ background: CREAM, scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>Origins</p>
            <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>Causes of Psychosis</h2>
            <p className="text-base leading-relaxed mb-6" style={{ color: OLIVE }}>
              Psychosis does not have a single cause. Instead, it often results from a complex mix of biological, psychological, and environmental factors. Since the causes vary widely, a thorough medical and psychological evaluation is necessary to determine the underlying factors for effective treatment.
            </p>
            <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
              className="inline-block px-7 py-2.5 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }}>
              GET SUPPORT
            </a>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {causes.map(cause => (
              <span key={cause} className="px-4 py-2 rounded-full text-sm font-medium"
                style={{ background: DARK2, color: "rgba(255,255,255,0.8)" }}>
                {cause}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIAGNOSIS ── */}
      <section id="diagnosis" style={{ background: "white", scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>Assessment</p>
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>Diagnosis of Psychosis</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            Your loved one may not fully understand or accept that something is wrong — a condition known as anosognosia. This is not denial; it's a clinical symptom that makes it difficult for them to recognize the signs of their condition. At Doro Mind, we guide you to gently encourage open conversations about treatment and offer support in scheduling and attending appointments.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl p-6" style={{ background: CREAM }}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: DARK }}>History We Gather</p>
              <ul className="flex flex-col gap-2">
                {diagnosisHistory.map(item => (
                  <li key={item} className="text-xs leading-snug flex gap-2" style={{ color: OLIVE }}>
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl p-6" style={{ background: CREAM }}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: DARK }}>What We Observe</p>
              <ul className="flex flex-col gap-2">
                {diagnosisObserve.map(item => (
                  <li key={item} className="text-xs leading-snug flex gap-2" style={{ color: OLIVE }}>
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl p-6" style={{ background: CREAM }}>
              <p className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: DARK }}>Tests to Rule Out Medical Causes</p>
              <ul className="flex flex-col gap-2">
                {diagnosisTests.map(item => (
                  <li key={item} className="text-xs leading-snug flex gap-2" style={{ color: OLIVE }}>
                    <span className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── TREATMENT ── */}
      <section id="treatment" style={{ background: DARK, scrollMarginTop: "120px" }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-2" style={{ color: ORANGE }}>Our Approach</p>
          <h2 className="text-3xl font-semibold text-white mb-4">Managing Psychosis</h2>
          <p className="text-white/65 text-base leading-relaxed mb-10">
            At Doro Mind, we recognize that every patient's experience with psychosis is unique, and so is the path to healing. Our approach is compassionate, collaborative, and rooted in evidence-based care. The treatment plan we recommend is tailored to the underlying cause — whether medical, psychiatric, or substance-related.
          </p>
          <div className="grid md:grid-cols-2 gap-4 mb-10">
            {treatments.map(({ title, desc }) => (
              <div key={title} className="rounded-xl p-6" style={{ background: DARK2 }}>
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl p-8" style={{ background: MID }}>
            <p className="text-white/80 text-sm leading-relaxed mb-6">
              At Doro Mind, our team supports you and your loved one throughout every stage of recovery by providing clear guidance, thoughtful care, and hope for a stable and meaningful life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/treatment-options/doro-care"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-white text-sm font-semibold transition-opacity hover:opacity-90"
                style={{ background: ORANGE }}>
                Explore Doro Care <ChevronRight size={15} />
              </a>
              <a href="/treatment-options/doro-compass"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded text-sm font-semibold transition-opacity hover:opacity-90 border border-white/25 text-white hover:bg-white/10">
                Explore Doro Compass <ChevronRight size={15} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-3xl mx-auto px-6 py-14 text-center">
          <h2 className="text-3xl font-semibold mb-4" style={{ color: DARK }}>Get Trusted Care for Psychosis</h2>
          <p className="text-base leading-relaxed mb-8" style={{ color: OLIVE }}>
            At Doro Mind, we understand how overwhelming and confusing it can be to care for your loved one with psychosis. Our compassionate team can guide your family through each stage of recovery, offering expert evaluation, evidence-based treatment, and ongoing support tailored to individual needs.
          </p>
          <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }}>
            GET STARTED
          </a>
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
