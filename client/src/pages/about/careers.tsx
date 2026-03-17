import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, MapPin, Phone, Users, ChevronUp, Mail, Stethoscope, Briefcase } from "lucide-react";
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

const teamMembers = [
  {
    role: "Medical Director",
    name: "Robert Laitman, MD",
    bio: "Dr. Robert Laitman is a psychiatric internist dedicated to changing the treatment paradigm for psychosis. He is the author of \"Meaningful Recovery from Schizophrenia & Serious Mental Illness with Clozapine\" which outlines his family's personal story supporting his son through schizophrenia and pioneering a novel evidence-based approach to psychosis treatment with Clozapine.",
  },
  {
    role: "Doro Nurse Practitioner",
    name: "Hannah Bock, PMHNP-BC",
    bio: "Hannah Bock is a doctoral level (Columbia University) psychiatric nurse practitioner who provides medication management, therapy and advocacy. Her goal is to ensure clients have access to the personalized care they need, including Clozapine, and to reduce systemic barriers to care. She specializes in treating PTSD, schizophrenia, trauma symptoms, depression, anxiety, and substance use.",
  },
  {
    role: "Doro Nurse Practitioner",
    name: "Clare Jibb, PMHNP-BC",
    bio: "Clare Jibb, PMHNP-BC (SUNY Stonybrook) has dedicated her career to supporting youth and young adults with disabilities and other unique challenges. After establishing her career in the UK and seeing first hand the power of effective psychosis care, Clare continued her professional development in the US to become a registered nurse and later a nurse practitioner. Clare has spent the last eight years working with Four Winds Hospital serving individuals in need of intensive psychiatric care.",
  },
];

const approachPillars = [
  {
    n: "1",
    title: "Recovery oriented",
    body: "Your diagnosis doesn't define you. Meaningful recovery means getting back to the things that are important to you. Let us be your partners in pursuing your goals.",
  },
  {
    n: "2",
    title: "Supportive of individuals and families",
    body: "We partner with families from day one because decades of research show that family support is critical to recovery.",
  },
  {
    n: "3",
    title: "Cross-disciplinary team based",
    body: "Recovery is a team sport. From expert Clozapine management to peer coaching — our team is built to flexibly and conveniently meet your changing needs.",
  },
];

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-col gap-2 mt-2 mb-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2 text-sm leading-relaxed" style={{ color: OLIVE }}>
          <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-bold tracking-[0.2em] uppercase mb-2 mt-5" style={{ color: DARK }}>
      {children}
    </p>
  );
}

function JobAccordion({ job }: { job: typeof jobs[number] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(86,107,94,0.15)" }}>
      {/* Summary row */}
      <button
        className="w-full text-left p-7 flex items-start justify-between gap-4 bg-white hover:bg-gray-50 transition-colors"
        onClick={() => setOpen(o => !o)}
        aria-expanded={open}
        data-testid={`button-job-${job.slug}`}
      >
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-bold tracking-[0.2em] uppercase" style={{ color: ORANGE }}>{job.category}</span>
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: DARK }}>{job.title}</h3>
          <div className="flex flex-wrap gap-4 text-xs" style={{ color: OLIVE }}>
            <span className="flex items-center gap-1">
              <MapPin size={12} /> United States
            </span>
            <span className="flex items-center gap-1">
              <Briefcase size={12} /> {job.type}
            </span>
          </div>
          {!open && (
            <p className="mt-3 text-sm leading-relaxed line-clamp-2" style={{ color: OLIVE }}>{job.summary}</p>
          )}
        </div>
        <div className="flex-shrink-0 mt-1">
          {open
            ? <ChevronUp size={20} color={ORANGE} />
            : <ChevronDown size={20} color={OLIVE} />}
        </div>
      </button>

      {/* Full content */}
      {open && (
        <div className="border-t px-7 pb-8 pt-6 bg-white" style={{ borderColor: "rgba(86,107,94,0.1)" }}>

          {/* About Doro Mind */}
          <SectionTitle>About Doro Mind</SectionTitle>
          <p className="text-sm leading-relaxed mb-3" style={{ color: OLIVE }}>
            Together, we are on a mission to make recovery the norm for people affected by serious mental illness (SMI). We believe that recovery is a team sport and the starting point is family engagement. Our mission originates from the lived experiences of our team and is fueled by the many who partner with us, invest in us, and believe in us.
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: OLIVE }}>
            Doro Mind is building a new care delivery platform and team that offers those living with SMI and their loved ones access to services that have been proven to lead to meaningful recovery. We believe that technology is a critical ingredient to scaling these services to provide quality care to the widest range of people in need.
          </p>
          <p className="text-sm leading-relaxed mb-3" style={{ color: OLIVE }}>
            Doro Mind is led by co-founders and co-CEOs Mimi Liu and Brady Richards, who each bring decades of experience transforming healthcare systems to reduce barriers and improve outcomes. They're also fueled by their own journeys with their own families. Their approach highlights collaboration at every level of the system.
          </p>

          {/* Role */}
          <SectionTitle>The Role</SectionTitle>
          <p className="text-sm leading-relaxed mb-3" style={{ color: OLIVE }}>{job.roleDescription}</p>

          {/* Responsibilities */}
          <SectionTitle>Responsibilities</SectionTitle>
          {job.responsibilities.map((section, i) => (
            <div key={i}>
              {section.heading && (
                <p className="text-sm font-semibold mt-3 mb-1" style={{ color: DARK }}>{section.heading}</p>
              )}
              <BulletList items={section.items} />
            </div>
          ))}

          {/* Required qualifications */}
          <SectionTitle>Required Qualifications</SectionTitle>
          <BulletList items={job.required} />

          {/* Preferred qualifications */}
          {job.preferred && job.preferred.length > 0 && (
            <>
              <SectionTitle>Preferred Qualifications</SectionTitle>
              <BulletList items={job.preferred} />
            </>
          )}

          {/* Who you are */}
          {job.whoYouAre && job.whoYouAre.length > 0 && (
            <>
              <SectionTitle>Who You Are</SectionTitle>
              <BulletList items={job.whoYouAre} />
            </>
          )}

          {/* Bonus skills */}
          {job.bonusSkills && job.bonusSkills.length > 0 && (
            <>
              <SectionTitle>Bonus Skills</SectionTitle>
              <BulletList items={job.bonusSkills} />
            </>
          )}

          {/* Compensation */}
          {job.compensation && (
            <>
              <SectionTitle>Compensation</SectionTitle>
              <p className="text-sm leading-relaxed mb-3" style={{ color: OLIVE }}>{job.compensation}</p>
            </>
          )}

          {/* Equal opportunity */}
          <SectionTitle>Equal Opportunity</SectionTitle>
          <p className="text-sm leading-relaxed mb-5" style={{ color: OLIVE }}>
            Persons with disabilities have the right to request and receive reasonable accommodation. Doro Mind is an affirmative-action, equal-opportunity employer and is committed to achieving excellence through cultural diversity. Doro Mind actively encourages applications and/or nominations of women, persons of color, veterans, and persons with disabilities.
          </p>

          {/* Apply */}
          <SectionTitle>How to Apply</SectionTitle>
          <div className="flex items-center gap-3 pt-2 border-t" style={{ borderColor: "rgba(86,107,94,0.12)" }}>
            <a
              href="mailto:careers@doromind.com"
              className="inline-flex items-center gap-2 px-7 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
              style={{ background: ORANGE }}
              data-testid={`button-apply-${job.slug}`}
            >
              <Mail size={15} />
              APPLY NOW
            </a>
            <p className="text-xs" style={{ color: OLIVE }}>
              Send your resume and a brief note to <span className="font-semibold">careers@doromind.com</span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

const jobs = [
  {
    slug: "doro-guide",
    category: "Clinical & Guide Team",
    title: "Doro Guide",
    type: "Full-time or Part-time",
    summary: "Work directly with individuals with psychosis and serious mental illness (SMI) as well as their families to support and coordinate their care journey. For licensed mental health professionals (LMHC, LMFT, LCSW, etc.).",
    roleDescription: "This role is an exciting opportunity to join our team at its foundation. In this role as a Doro Guide you will work directly with individuals with psychosis and serious mental illness (SMI) as well as their families to support and coordinate their care journey. In addition to providing member services, you will work with the Doro Mind internal team to contribute to laying the groundwork for the development of our Guide practice at Doro Mind.\n\nWe are looking for a candidate with a deep passion for working with families and patients affected by SMI, particularly psychotic disorders. Ideal candidates will have personal experience as a family caregiver to a loved one with schizophrenia or other psychotic illness. Family peer work may include sharing one's own personal journey to encourage and inspire others as they continue on their own recovery journey.\n\nThe Guide's primary responsibility is to coordinate and facilitate the connection between our members and the clinical team providing care. Doro Guides work directly with prospective and active members to answer questions, track progress on important goals and provide personalized support to members. Strong organizational skills, customer-centric attitude and flexibility are all essential to the role.\n\nThis is a remote telework role. Both full-time and part-time arrangements are available. This role requires some evening and weekend hours to support members at convenient times.\n\nDoro Mind prioritizes hiring people who represent diverse identities, perspectives, and backgrounds. Black, Indigenous, and other People of Color, transgender and gender expansive individuals, neurodiverse or disabled people, and applicants with other minoritized identities are strongly encouraged to apply.",
    responsibilities: [
      {
        heading: "",
        items: [
          "Answer inbound calls, emails, and messages and resolve member and family concerns or requests efficiently and compassionately",
          "Act as a liaison to support members in connecting the internal Doro Mind clinical team with outside providers, programs, pharmacies and other points of care",
          "Identify gaps in engagement and proactively work with members to support treatment plan engagement",
          "Communicate and organize care plans and tasks between Doro Mind clinicians and members",
          "Manage member schedules, scheduling and rescheduling appointments as needed",
          "Monitor in-bound messages to provide in-the-moment support to members",
          "Manage clerical duties to ensure client charts, labwork, and prescriptions are accurately requested and filed",
          "Contribute to organizing and maintaining a nationwide database of psychiatrists, outpatient programs, and inpatient residential resources to support member care navigation",
          "Assist members in insurance benefits navigation",
        ],
      },
    ],
    required: [
      "Experience (professional or personal) navigating complex mental health and social services systems for people affected by serious mental illness",
      "Licensed to provide mental health services (e.g. LMHC, LMFT, LCSW, etc.)",
      "Experience working directly with families and patients with SMI",
      "Committed and passionate about developing competency and ethical practice to serve families and communities impacted by SMI",
      "Excellent organizational skills",
      "Excellent communication skills",
      "Proficiency and comfort with technical systems (e.g. Google Suite, task management software) and aptitude for learning new technology",
      "Consistent access to secure and stable internet, computer, and teleconferencing ability",
      "A private space available for confidential online meetings",
      "Interest and aptitude for working at a startup and building a practice from the ground up",
    ],
    preferred: [
      "Lived experience as the primary caregiver, sibling, offspring, or similar relationship with an individual with SMI",
      "Expertise in family psychoeducation for SMI (e.g. multi-family groups, NAVIGATE family FPE, or similar)",
      "Experience with Crisis Intervention or Crisis Response (hotlines, coaching, etc.)",
      "Experience working in telehealth and a virtual-first care delivery company",
    ],
    whoYouAre: [],
    bonusSkills: [],
    compensation: "$65k – $95k annual salary depending on qualifications and experience.",
  },
  {
    slug: "marketing-events-manager",
    category: "Product & Marketing",
    title: "Marketing & Events Manager",
    type: "Full-time or Part-time",
    summary: "Build awareness of Doro Mind's services and grow our community — both online and offline. Lead content strategy across LinkedIn, Instagram, and YouTube, organize events for our community, and shape how we communicate our brand.",
    roleDescription: "We're looking for a mission-driven Marketing & Events Manager to build awareness of Doro Mind's services and grow our community — both online and offline. You'll lead content strategy and execution across social media platforms (LinkedIn, Instagram, YouTube), organize events for our community (virtual and in-person in the Greater New York Area), and shape how we communicate our brand, our mission, and the voices of those we serve. We're looking for someone with both the operating and execution expertise to manage content end to end.\n\nThis is a rare opportunity to build something from 0→1 with a deeply meaningful mission and a team that cares.",
    responsibilities: [
      {
        heading: "Manage Community Events",
        items: [
          "Plan and coordinate regular events (online webinars, support gatherings, educational sessions) and in-person events in the Greater New York Area",
          "Work closely with the care and product teams to design events that are welcoming, valuable, and well-attended",
          "Manage logistics, promotion, and follow-up for each event",
        ],
      },
      {
        heading: "Further Develop Doro Mind's Unique Brand and Voice",
        items: [
          "Help evolve and maintain Doro Mind's brand voice and identity particularly for prospective members",
          "Maintain monthly email newsletters to share updates on Doro Mind activities",
          "Identify opportunities for speaking events and earned media",
        ],
      },
      {
        heading: "Content Marketing & Social Media",
        items: [
          "Collaborate with our team (including designers, founders, and clinical leads) to produce videos, posts, and thought leadership pieces",
          "Track and analyze performance metrics to grow engagement and refine strategy",
          "Develop and execute content strategies for LinkedIn, Instagram, and YouTube",
          "Create, curate, and schedule engaging content that resonates with our core audiences: individuals with psychosis, family caregivers — and builds our domain authority in the space",
          "Write compelling, emotionally resonant copy that reflects the voices and stories of those with lived experience",
        ],
      },
    ],
    required: [
      "3–5+ years of experience in content marketing, community building, or brand marketing",
      "Proven success growing social media presence (especially Instagram, LinkedIn, and YouTube) including experience using AI tools to enhance workflows",
      "Proficiency using AI tools (e.g., ChatGPT, Descript) to ideate, draft, and accelerate content creation and project management",
      "Experience organizing community events or webinars",
      "Strong writing and editing skills",
      "Basic design/video editing skills (e.g., Canva, Adobe, or similar tools)",
      "Email marketing experience, including list building, segmentation, and campaign creation",
    ],
    preferred: [],
    whoYouAre: [
      "Deeply aligned with our mission and values",
      "Strong storyteller who can write and create across multiple formats",
      "Organized, self-starting, and comfortable wearing many hats in a fast-moving environment",
      "Confident project manager who can drive content calendars, campaigns, and events from start to finish",
      "Deeply empathetic — especially toward families and individuals navigating mental illness",
      "Bonus: You have lived experience (personal or family) with serious mental illness, including schizophrenia or bipolar disorder with psychosis",
    ],
    bonusSkills: [
      "Experience working with mental health or health-related brands",
      "SEO content strategy experience",
      "Partnerships or grassroots campaign experience",
    ],
    compensation: "",
  },
];

const jobCategories = [
  {
    label: "Clinical & Guide Team",
    description: "The Doro Care team combines extensive experience with heartfelt dedication, united in our belief that quality recovery care should be available to all.",
    jobs: ["doro-guide"],
  },
  {
    label: "Product & Marketing",
    description: "The Doro Product & Marketing team supports core functions of the organization to drive engagement and community for individuals and families impacted by SMI.",
    jobs: ["marketing-events-manager"],
  },
];

export default function Careers() {
  useSEO({
    title: "Careers | Join the Doro Mind Team",
    description: "Join Doro Mind's mission to make meaningful recovery the norm for people with serious mental illness. See open roles including Doro Guide and Marketing & Events Manager.",
    canonical: "https://doromind.com/about/careers",
    ogTitle: "Careers at Doro Mind",
    ogDescription: "Join a forward-thinking team dedicated to revolutionizing mental health care for people with serious mental illness. Open roles available.",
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
        <div className="max-w-5xl mx-auto px-6 py-20 md:py-24">
          <p className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase mb-4">About Doro Mind</p>
          <h1 className="text-white text-5xl md:text-6xl font-semibold leading-tight mb-6 max-w-2xl">
            Join our team
          </h1>
          <div className="max-w-2xl border-l-4 pl-6 mb-8" style={{ borderColor: ORANGE }}>
            <p className="text-white/80 text-lg leading-relaxed">
              At Doro Mind, we believe that meaningful work begins with a supportive and inspiring environment. Joining our team means becoming part of a forward-thinking company dedicated to revolutionizing mental health care through innovative technology and compassionate care.
            </p>
          </div>
          <p className="text-white/60 text-base leading-relaxed max-w-xl">
            Come be a part of our mission to make recovery the norm for people affected by serious mental illness.
          </p>
        </div>
      </section>

      {/* ── JOB POSTINGS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Open Roles</p>
          <h2 className="text-3xl font-semibold mb-10" style={{ color: DARK }}>Current Openings</h2>

          {jobCategories.map(cat => {
            const catJobs = jobs.filter(j => cat.jobs.includes(j.slug));
            return (
              <div key={cat.label} className="mb-12">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: DARK2 }}>
                    {cat.label.includes("Clinical") ? <Stethoscope size={14} color={ORANGE} /> : <Briefcase size={14} color={ORANGE} />}
                  </div>
                  <h3 className="text-lg font-semibold" style={{ color: DARK }}>{cat.label}</h3>
                </div>
                <p className="text-sm leading-relaxed mb-5 ml-11" style={{ color: OLIVE }}>{cat.description}</p>
                <div className="flex flex-col gap-4">
                  {catJobs.map(job => (
                    <JobAccordion key={job.slug} job={job} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── MEET SOME OF THE TEAM ── */}
      <section style={{ background: "white" }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Who You'll Work With</p>
          <h2 className="text-3xl font-semibold mb-3" style={{ color: DARK }}>Meet some of the Doro Care team</h2>
          <p className="text-base leading-relaxed mb-10 max-w-2xl" style={{ color: OLIVE }}>
            The Doro Care team brings together decades of expertise with deep compassion. Each team member is fueled by personal conviction that everyone deserves a path to meaningful recovery.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {teamMembers.map(member => (
              <div key={member.name} className="rounded-2xl overflow-hidden border" style={{ borderColor: "rgba(86,107,94,0.12)" }}>
                <div className="h-2" style={{ background: ORANGE }} />
                <div className="p-6">
                  <div className="w-16 h-16 rounded-full mb-4 flex items-center justify-center shadow-sm" style={{ background: "linear-gradient(135deg, #c4a080 0%, #8a6040 100%)" }}>
                    <Users size={24} color="rgba(255,255,255,0.7)" strokeWidth={1.5} />
                  </div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase mb-1" style={{ color: ORANGE }}>{member.role}</p>
                  <h3 className="text-lg font-semibold mb-3" style={{ color: DARK }}>{member.name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPROACH PILLARS ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Our Approach</p>
          <h2 className="text-3xl font-semibold text-white mb-10">Learn about the Doro Mind approach</h2>
          <p className="text-white/65 text-base leading-relaxed mb-10 max-w-2xl">
            We believe that everyone impacted by psychosis (including family caregivers) deserves world-class care that supports meaningful recovery.
          </p>
          <div className="grid md:grid-cols-3 gap-5">
            {approachPillars.map(pillar => (
              <div key={pillar.n} className="rounded-xl p-7" style={{ background: MID }}>
                <p className="text-3xl font-bold mb-3" style={{ color: ORANGE }}>{pillar.n}</p>
                <h3 className="text-base font-semibold text-white mb-3">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── APPLY CTA ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-xl mb-1">Ready to join us?</p>
            <p className="text-white/55 text-sm">Send your resume and a brief note about your interest to our team.</p>
          </div>
          <a href="mailto:careers@doromind.com"
            className="flex items-center gap-2 px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90 flex-shrink-0"
            style={{ background: ORANGE }}
            data-testid="button-apply-cta">
            <Mail size={16} />
            careers@doromind.com
          </a>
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
