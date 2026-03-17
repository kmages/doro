export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole: string;
  category: string;
  readTime: string;
  content: BlogSection[];
}

export interface BlogSection {
  type: "paragraph" | "heading" | "subheading" | "bulletList" | "callout" | "quote";
  text?: string;
  items?: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "understanding-early-signs-of-psychosis",
    title: "Understanding the Early Signs of Psychosis",
    excerpt: "Recognizing psychosis early can dramatically change the course of treatment and recovery. Learn what warning signs to look for and why early intervention matters.",
    date: "March 10, 2026",
    author: "The Doro Mind Team",
    authorRole: "Clinical Editorial",
    category: "Education",
    readTime: "6 min read",
    content: [
      {
        type: "paragraph",
        text: "Psychosis is not a sudden event — it typically unfolds gradually over weeks or months. The earlier it is recognized and treated, the better the long-term outcomes. Yet for many families, the early warning signs are easy to miss or misattribute to stress, adolescence, or other life changes.",
      },
      {
        type: "heading",
        text: "What Is Psychosis?",
      },
      {
        type: "paragraph",
        text: "Psychosis is a symptom — not a diagnosis on its own — characterized by a break from reality. It can include hallucinations (hearing or seeing things others do not), delusions (strongly held false beliefs), and disorganized thinking or speech. Psychosis can occur in several conditions including schizophrenia, schizoaffective disorder, bipolar disorder, and severe depression.",
      },
      {
        type: "heading",
        text: "Early Warning Signs to Watch For",
      },
      {
        type: "paragraph",
        text: "The prodromal (pre-psychotic) phase often begins long before a full psychotic episode. Families frequently notice changes but struggle to name them. Common early signs include:",
      },
      {
        type: "bulletList",
        items: [
          "Social withdrawal and loss of interest in previously enjoyed activities",
          "Declining school or work performance",
          "Changes in sleep — sleeping too much, too little, or at irregular hours",
          "Increased suspiciousness or paranoia about others' intentions",
          "Unusual or magical thinking (e.g., believing in special powers or that everyday events have hidden meaning)",
          "Difficulty concentrating or following conversations",
          "Neglect of personal hygiene or self-care",
          "Flat or unusual emotional expression",
        ],
      },
      {
        type: "heading",
        text: "Why Early Intervention Matters",
      },
      {
        type: "paragraph",
        text: "Research consistently shows that the duration of untreated psychosis (DUP) is one of the strongest predictors of long-term outcomes. The longer psychosis goes untreated, the more disruption occurs to brain development, social functioning, and educational or vocational trajectories.",
      },
      {
        type: "callout",
        text: "Studies suggest that individuals treated within the first year of psychosis onset are significantly more likely to achieve full remission compared to those with longer delays in care.",
      },
      {
        type: "heading",
        text: "What Families Can Do",
      },
      {
        type: "paragraph",
        text: "If you notice a cluster of these warning signs — particularly if they appear suddenly or are worsening over time — it is important to seek a psychiatric evaluation promptly. You do not need to wait for a crisis.",
      },
      {
        type: "bulletList",
        items: [
          "Document specific behaviors, changes, and when they started",
          "Speak with a primary care physician as a first step",
          "Seek a referral to a psychiatrist who specializes in early psychosis",
          "Explore Coordinated Specialty Care (CSC) programs in your area",
          "Reach out to Doro Mind for guidance and support navigating next steps",
        ],
      },
      {
        type: "quote",
        text: "You are not overreacting. Trusting your instincts as a caregiver is one of the most powerful tools in early intervention.",
      },
      {
        type: "paragraph",
        text: "If you are worried about a loved one, we encourage you to reach out. Our team is here to help you navigate this process with clarity and compassion.",
      },
    ],
  },
  {
    slug: "how-family-support-affects-recovery",
    title: "How Family Support Affects Recovery from Schizophrenia",
    excerpt: "Decades of research confirm that family involvement is one of the most powerful predictors of long-term recovery. Here's what the evidence says — and what families can do.",
    date: "February 28, 2026",
    author: "The Doro Mind Team",
    authorRole: "Clinical Editorial",
    category: "Family & Caregiving",
    readTime: "7 min read",
    content: [
      {
        type: "paragraph",
        text: "When a loved one is diagnosed with schizophrenia, the entire family is affected. But families are not just bystanders — they are one of the most critical elements of recovery. Research accumulated over five decades confirms that family involvement dramatically improves outcomes for people with schizophrenia and related conditions.",
      },
      {
        type: "heading",
        text: "The Evidence Is Clear",
      },
      {
        type: "paragraph",
        text: "Family psychoeducation — a structured approach to teaching families about mental illness and how to support their loved ones — has been shown to reduce relapse rates by up to 50% compared to standard care alone. Programs like NAVIGATE, Multi-Family Group Psychoeducation (MFG), and the LEAP Institute approach have demonstrated lasting benefits in both research settings and real-world clinical practice.",
      },
      {
        type: "callout",
        text: "A landmark meta-analysis of over 50 randomized controlled trials found that family intervention reduced the likelihood of relapse more effectively than medication alone.",
      },
      {
        type: "heading",
        text: "What Family Support Actually Looks Like",
      },
      {
        type: "paragraph",
        text: "Effective family support is not about managing or controlling a loved one's behavior. It is about learning how to create a low-stress, structured home environment while maintaining healthy relationships. Key elements include:",
      },
      {
        type: "bulletList",
        items: [
          "Learning to recognize and respond to early warning signs of relapse",
          "Reducing expressed emotion — including criticism and over-involvement — which research links to higher relapse rates",
          "Supporting medication adherence without creating conflict",
          "Setting clear, compassionate limits around disruptive behaviors",
          "Taking care of your own mental health and wellbeing as a caregiver",
          "Connecting with other families who understand the journey",
        ],
      },
      {
        type: "heading",
        text: "The Caregiver Burden Problem",
      },
      {
        type: "paragraph",
        text: "Caregiving for someone with serious mental illness takes an enormous toll. Depression, anxiety, social isolation, and burnout are common among family caregivers — and when caregivers are struggling, their ability to provide consistent, helpful support diminishes.",
      },
      {
        type: "paragraph",
        text: "This is why Doro Mind's approach centers the entire family, not just the person with the diagnosis. We believe that supported caregivers produce better outcomes for everyone involved.",
      },
      {
        type: "heading",
        text: "How Doro Mind Partners with Families",
      },
      {
        type: "bulletList",
        items: [
          "Family-inclusive care planning from day one",
          "Psychoeducation to help families understand the illness and treatment",
          "Coaching on how to respond during difficult episodes",
          "Regular updates and communication between the care team and family members",
          "Dedicated support for caregiver wellbeing",
        ],
      },
      {
        type: "quote",
        text: "Recovery is a team sport. The starting point is family engagement.",
      },
      {
        type: "paragraph",
        text: "If you are caring for a loved one with schizophrenia or another serious mental illness, know that your role matters enormously — and that you deserve support too. We are here to help.",
      },
    ],
  },
  {
    slug: "what-is-clozapine-and-when-is-it-used",
    title: "What Is Clozapine — and When Is It Used?",
    excerpt: "Clozapine is the most effective antipsychotic medication available, yet it remains significantly underutilized. Learn what it is, how it works, and who it may help.",
    date: "February 14, 2026",
    author: "Dr. Robert Laitman, MD",
    authorRole: "Medical Director, Doro Mind",
    category: "Treatment",
    readTime: "8 min read",
    content: [
      {
        type: "paragraph",
        text: "Clozapine has been called the \"gold standard\" of antipsychotic treatment for good reason. It is the only medication approved by the FDA specifically for treatment-resistant schizophrenia, and it has the strongest evidence base for reducing suicidality among people with psychosis. Yet it is prescribed to only a small fraction of the people who could benefit from it.",
      },
      {
        type: "heading",
        text: "A Brief History",
      },
      {
        type: "paragraph",
        text: "Clozapine was developed in the 1950s and gained widespread use in Europe before being withdrawn in the 1970s following reports of a serious blood condition called agranulocytosis. It was reintroduced in the late 1980s with a mandatory blood monitoring requirement, which has since made it one of the most carefully managed medications in psychiatry.",
      },
      {
        type: "heading",
        text: "How Clozapine Works",
      },
      {
        type: "paragraph",
        text: "Clozapine works differently from most other antipsychotic medications. Rather than focusing primarily on dopamine D2 receptor blockade, it has a broad receptor profile that includes serotonin, histamine, and muscarinic receptors. This broader action is thought to account for its unique effectiveness — particularly for symptoms like negative symptoms (flat affect, social withdrawal, lack of motivation) and cognitive impairment that other medications often fail to address.",
      },
      {
        type: "heading",
        text: "Who Is a Candidate for Clozapine?",
      },
      {
        type: "paragraph",
        text: "Current clinical guidelines recommend considering Clozapine when:",
      },
      {
        type: "bulletList",
        items: [
          "A patient has had an inadequate response to at least two different antipsychotic medications at adequate doses and duration",
          "Symptoms remain severe and significantly impair daily functioning",
          "There is a history of suicidal behavior or persistent suicidal ideation",
          "Aggressive behavior has not responded to other treatments",
        ],
      },
      {
        type: "callout",
        text: "Research suggests that many patients wait years — sometimes a decade or more — before being offered Clozapine, despite meeting criteria far earlier. This delay is associated with worse long-term outcomes.",
      },
      {
        type: "heading",
        text: "Understanding the Risks and How They Are Managed",
      },
      {
        type: "paragraph",
        text: "The most serious risk of Clozapine is agranulocytosis — a significant drop in white blood cells that reduces the body's ability to fight infection. This risk is managed through a mandatory blood monitoring program (the REMS program in the US) that requires regular complete blood counts (CBCs).",
      },
      {
        type: "bulletList",
        items: [
          "Weekly blood monitoring for the first 6 months",
          "Biweekly monitoring from months 6–12",
          "Monthly monitoring after one year (if stable)",
          "Additional monitoring for weight, blood sugar, lipids, and cardiac function",
        ],
      },
      {
        type: "paragraph",
        text: "Other common side effects include sedation, weight gain, increased salivation, and constipation. These are manageable with the right support — and at Doro Mind, side-effect management is a core part of our Clozapine care approach.",
      },
      {
        type: "heading",
        text: "The EASE Protocol at Doro Mind",
      },
      {
        type: "paragraph",
        text: "Dr. Robert Laitman developed the EASE Protocol — a comprehensive, evidence-based framework for Clozapine initiation and management that minimizes side effects and maximizes therapeutic benefit. Our team guides families through every step, from the initial assessment to long-term monitoring and dose optimization.",
      },
      {
        type: "quote",
        text: "Clozapine is not a last resort — it is a first-choice medication for the right patient. Our job is to help families and clinicians recognize when that is.",
      },
      {
        type: "paragraph",
        text: "If you think Clozapine may be right for your loved one, or if you have been told they are treatment-resistant, we invite you to speak with our team.",
      },
    ],
  },
  {
    slug: "navigating-the-mental-health-system",
    title: "Navigating the Mental Health System: A Practical Guide for Caregivers",
    excerpt: "The mental health system can feel like a maze. This guide breaks down the key terms, steps, and strategies to help you get your loved one the care they need.",
    date: "January 30, 2026",
    author: "The Doro Mind Team",
    authorRole: "Clinical Editorial",
    category: "Family & Caregiving",
    readTime: "9 min read",
    content: [
      {
        type: "paragraph",
        text: "One of the most consistent things families tell us is that navigating the mental health system is itself exhausting and confusing — sometimes as hard as the illness itself. Waitlists, insurance denials, conflicting advice, and fragmented care make what should be a straightforward path into a frustrating obstacle course.",
      },
      {
        type: "paragraph",
        text: "This guide is not comprehensive, but it is a practical starting point for families who are trying to find their footing.",
      },
      {
        type: "heading",
        text: "Step 1: Understand the Landscape",
      },
      {
        type: "paragraph",
        text: "Mental health care is delivered through a fragmented patchwork of providers and settings. Knowing the difference between them helps you navigate more efficiently:",
      },
      {
        type: "bulletList",
        items: [
          "Psychiatrist — a medical doctor who can diagnose, prescribe medication, and provide psychotherapy. For serious mental illness, a psychiatrist is usually essential.",
          "Psychologist — a doctoral-level therapist who provides assessment and therapy but (in most states) cannot prescribe medication.",
          "LMHC / LCSW / LMFT — licensed therapists who provide counseling and therapy.",
          "Case Manager — coordinates services, insurance, housing, and other non-clinical needs.",
          "Peer Specialist — someone with lived experience of mental illness who provides support and coaching.",
          "PMHNP (Psychiatric Mental Health Nurse Practitioner) — advanced practice nurses who can diagnose and prescribe.",
        ],
      },
      {
        type: "heading",
        text: "Step 2: Get the Right Diagnosis",
      },
      {
        type: "paragraph",
        text: "A correct diagnosis is foundational. Schizophrenia, schizoaffective disorder, and bipolar disorder with psychosis can look similar in acute phases but require different long-term treatment approaches. If you have doubts about a diagnosis, seeking a second opinion — particularly from a specialist in psychotic disorders — is entirely reasonable and often valuable.",
      },
      {
        type: "heading",
        text: "Step 3: Understand Your Insurance",
      },
      {
        type: "bulletList",
        items: [
          "Request a list of in-network psychiatrists from your insurer — do not rely on general provider directories, which are often outdated.",
          "Know your benefits: most plans are required to cover mental health services at parity with medical care under the Mental Health Parity and Addiction Equity Act.",
          "If a service is denied, appeal — many initial denials are overturned on appeal.",
          "Community mental health centers often offer sliding-scale fees for the uninsured or underinsured.",
        ],
      },
      {
        type: "heading",
        text: "Step 4: Build Your Care Team",
      },
      {
        type: "paragraph",
        text: "The most effective care for serious mental illness is coordinated across a team — not siloed in one provider. Coordinated Specialty Care (CSC) programs are specifically designed for early psychosis and integrate psychiatric care, therapy, employment support, family education, and case management in one place.",
      },
      {
        type: "callout",
        text: "SAMHSA's Early Serious Mental Illness Treatment Locator (findtreatment.gov) can help you locate CSC programs in your area.",
      },
      {
        type: "heading",
        text: "Step 5: Know Your Rights",
      },
      {
        type: "bulletList",
        items: [
          "You have the right to participate in your loved one's care (with their consent, or in some states during a crisis).",
          "You can request a HIPAA-compliant \"right to know\" from their provider — this allows them to receive information from you without violating your loved one's privacy.",
          "If your loved one lacks insight into their illness (called anosognosia), Assisted Outpatient Treatment (AOT) programs may be available in your state.",
        ],
      },
      {
        type: "quote",
        text: "Being persistent, organized, and informed is often what separates families who find good care from those who remain stuck in the system.",
      },
      {
        type: "heading",
        text: "How Doro Mind Can Help",
      },
      {
        type: "paragraph",
        text: "Navigating these systems is part of what our Doro Guides do every day. If you are feeling overwhelmed or unsure where to start, our team can help you assess your options, connect with the right providers, and build a care plan that actually works for your family.",
      },
    ],
  },
  {
    slug: "meaningful-recovery-what-it-means",
    title: "Meaningful Recovery: What It Really Means for People with SMI",
    excerpt: "Recovery from serious mental illness is possible — but it looks different than many people expect. Here's how Doro Mind defines meaningful recovery and what the path forward looks like.",
    date: "January 15, 2026",
    author: "Mimi Liu & Brady Richards",
    authorRole: "Co-Founders, Doro Mind",
    category: "Recovery",
    readTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "When we started Doro Mind, one of the first things we did was try to define what we were actually working toward. \"Recovery\" is a word that gets used a lot in mental health — but what does it actually mean for someone living with schizophrenia, schizoaffective disorder, or another serious mental illness?",
      },
      {
        type: "heading",
        text: "Recovery Is Not the Absence of Symptoms",
      },
      {
        type: "paragraph",
        text: "The traditional medical model often defines recovery as symptom remission — and while that is an important goal, it is not the whole picture. Many people live with persistent symptoms while also working, maintaining relationships, and leading lives that are deeply meaningful to them.",
      },
      {
        type: "paragraph",
        text: "At Doro Mind, we define meaningful recovery as a holistic, goal-oriented restoration of quality of life and daily functioning — where an individual has a sense of purpose and self, the ability to form relationships, and a role as a productive member of their community.",
      },
      {
        type: "callout",
        text: "Meaningful recovery aims to produce vital individuals with optimal physical functioning, free from pain both physically and emotionally, enjoying long and fulfilling lives.",
      },
      {
        type: "heading",
        text: "What the Research Shows",
      },
      {
        type: "paragraph",
        text: "Recovery from schizophrenia is more common than most people believe. Long-term follow-up studies (including the WHO International Study of Schizophrenia) show that approximately 50–70% of people with schizophrenia can achieve significant improvement or full recovery when they receive the right care.",
      },
      {
        type: "paragraph",
        text: "The critical word is \"right.\" Not all care is equal. Access to early intervention, evidence-based treatments (including Clozapine when appropriate), family support, and integrated case management dramatically changes outcomes.",
      },
      {
        type: "heading",
        text: "The Personal Dimension",
      },
      {
        type: "paragraph",
        text: "Recovery is also deeply personal. For one person, it might mean returning to college. For another, it might be holding a part-time job, rebuilding a relationship with their children, or simply having days where they feel like themselves again.",
      },
      {
        type: "bulletList",
        items: [
          "Having a sense of identity beyond the diagnosis",
          "Pursuing goals that are meaningful to the individual — not just to their care team",
          "Building and sustaining relationships",
          "Contributing to family and community life",
          "Experiencing hope about the future",
        ],
      },
      {
        type: "heading",
        text: "How We Support Meaningful Recovery",
      },
      {
        type: "paragraph",
        text: "Everything at Doro Mind is built around this definition. Our clinical team is not just focused on medication management — we pay close attention to physical health, sleep, nutrition, side-effect burden, daily functioning, and social connectedness. Our Doro Guides walk alongside families to coordinate care and provide ongoing support between appointments.",
      },
      {
        type: "quote",
        text: "A diagnosis doesn't have to define a person. Nor does it define your role as a caregiver.",
      },
      {
        type: "paragraph",
        text: "If you are on this journey and wondering whether recovery is possible for your loved one — we want you to know that it is. And we want to help you get there.",
      },
    ],
  },
  {
    slug: "caring-for-yourself-as-a-caregiver",
    title: "Caring for Yourself While Caring for a Loved One with SMI",
    excerpt: "Caregiver burnout is real — and it affects the whole family. Learn why self-care isn't selfish, and practical steps to protect your own wellbeing on this journey.",
    date: "January 5, 2026",
    author: "The Doro Mind Team",
    authorRole: "Clinical Editorial",
    category: "Family & Caregiving",
    readTime: "6 min read",
    content: [
      {
        type: "paragraph",
        text: "If you are caring for a loved one with schizophrenia, bipolar disorder, or another serious mental illness, you are likely giving an enormous amount of yourself every day. Advocating at appointments, managing crises, monitoring medications, maintaining a stable home environment — the list is relentless.",
      },
      {
        type: "paragraph",
        text: "And yet, caregiver self-care is often the last thing families prioritize. This is a mistake — not because your needs matter more than your loved one's, but because your ability to provide consistent, compassionate support depends on your own reserves.",
      },
      {
        type: "heading",
        text: "Understanding Caregiver Burden",
      },
      {
        type: "paragraph",
        text: "Research consistently shows that caregivers of people with serious mental illness experience significantly higher rates of depression, anxiety, sleep problems, and physical health issues than the general population. They are also more likely to reduce or leave employment to provide care — with significant financial consequences.",
      },
      {
        type: "callout",
        text: "Studies estimate that over 60% of family caregivers of individuals with schizophrenia experience clinically significant levels of burden, with many meeting criteria for depression or anxiety disorders.",
      },
      {
        type: "heading",
        text: "Why Caregiver Wellbeing Matters for Recovery",
      },
      {
        type: "paragraph",
        text: "This is not just about you. Research on expressed emotion — the emotional climate within families — shows that high levels of stress, criticism, or over-involvement from caregivers are associated with higher relapse rates in people with schizophrenia. This is not a blame statement; it is a recognition that the whole family system matters.",
      },
      {
        type: "paragraph",
        text: "When caregivers are well-supported and emotionally regulated, they are better able to maintain the kind of calm, consistent presence that helps their loved one stabilize and recover.",
      },
      {
        type: "heading",
        text: "Practical Steps for Caregiver Wellbeing",
      },
      {
        type: "bulletList",
        items: [
          "Find your own therapist or counselor — someone you can speak to honestly without filtering for your loved one's feelings",
          "Connect with a peer support group for families of people with SMI (NAMI Family Support Group is a good starting point)",
          "Ask for help: delegate tasks to other family members, friends, or community resources",
          "Set boundaries around crisis communication — you do not need to be available 24/7",
          "Protect sleep as non-negotiable — sleep deprivation compounds stress and reduces resilience",
          "Do at least one thing each week that has nothing to do with caregiving",
          "Speak openly with your loved one's care team about your own wellbeing",
        ],
      },
      {
        type: "heading",
        text: "When to Seek Professional Support",
      },
      {
        type: "paragraph",
        text: "If you are experiencing persistent sadness, anxiety that does not lift, difficulty functioning at work or in relationships, or thoughts of hopelessness — please seek support for yourself. These are signs that you need care, not a sign of weakness.",
      },
      {
        type: "quote",
        text: "You cannot pour from an empty cup. Taking care of yourself is part of taking care of your loved one.",
      },
      {
        type: "heading",
        text: "How Doro Mind Supports Caregivers",
      },
      {
        type: "paragraph",
        text: "Caregiver support is built into both of our programs — Doro Care and Doro Compass. We work with the whole family, providing psychoeducation, regular communication, and dedicated attention to the wellbeing of those who show up day after day for their loved ones.",
      },
      {
        type: "paragraph",
        text: "You are not alone in this. Reach out to our team any time.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug);
}
