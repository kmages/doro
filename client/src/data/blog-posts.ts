export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorRole: string;
  authorBio?: string;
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
    slug: "a-care-team-in-your-pocket",
    title: "A Care Team in Your Pocket: Highlights from the Doro Mind App Walkthrough",
    excerpt: "Highlights and key takeaways from our live app walkthrough session, including how the Doro Mind platform keeps families connected to their care team around the clock.",
    date: "March 12, 2026",
    author: "Doro Mind Team",
    authorRole: "Doro Mind",
    category: "Care",
    readTime: "4 min read",
    content: [
      {
        type: "subheading",
        text: "A Heartfelt Thank You",
      },
      {
        type: "paragraph",
        text: "We want to extend a huge thank you to everyone who joined our discussion. Your contributions and lived experiences help us build better tools and support for every family. Special thanks to our host Stephanie Greer, Patrick Menard for the Q&A, and Brittany Troupe for moderating the chat.",
      },
      {
        type: "subheading",
        text: "Key Insights and Takeaways",
      },
      {
        type: "paragraph",
        text: "During the session, Stephanie emphasized that while our app is powerful, it remains a human-led experience. The technology is simply the bridge that keeps you connected to our experts, including Clinical Director Dr. Robert Laitman, our Nurse Practitioners, and our dedicated Guides.",
      },
      {
        type: "paragraph",
        text: "The conversation addressed the real world hurdles families face daily. Here are the highlights:",
      },
      {
        type: "bulletList",
        items: [
          "Trust as Progress: Engaging a hesitant loved one begins with building trust, which is a primary indicator of recovery that leads to shared treatment goals.",
          "Navigating In Between Moments: Serious mental illness is not 9 to 5, so the app allows you to share symptoms or questions immediately so your team can respond during monitored hours.",
          "HIPAA as a Tool for Partnership: We believe providers should use clinical judgment to facilitate family involvement, ensuring caregivers are partners in care rather than being shut out.",
          "Multiplayer Coordination: Group channels remove the burden of the messenger from the family, as the individual, family, and clinical team are all a part of the conversation simultaneously.",
          "Actionable AI Coaching: Our AI Coaches allow caregivers to role play difficult conversations like voices and beliefs using principles of CBT for psychosis.",
          "Groups: New moderated Groups allow members (both peers and caregivers) to connect safely and share lived experience with others on a similar path.",
        ],
      },
      {
        type: "subheading",
        text: "Sneak Peek: Future Features",
      },
      {
        type: "paragraph",
        text: "We also shared a feature coming soon to the Doro Mind browser experience: a visual recovery interface. Members will be able to track 10 factors of the Global Assessment of Functioning, such as social functioning and housing, alongside personalized recovery goals.",
      },
      {
        type: "subheading",
        text: "Ready to start your journey?",
      },
      {
        type: "paragraph",
        text: "We would love to learn more about your story and see how Doro Mind can support your family.",
      },
    ],
  },
  {
    slug: "beyond-psychosis-messy-middle-of-meaningful-recovery",
    title: "Beyond Psychosis: Moving Past the Messy Middle of Meaningful Recovery",
    excerpt: "A recap of our first YouTube Live session exploring the \"messy middle\" — a common and difficult phase of recovery where medication has stabilized symptoms but life has not yet fully reopened.",
    date: "February 2, 2026",
    author: "Doro Mind Team",
    authorRole: "Doro Mind",
    category: "Company",
    readTime: "5 min read",
    content: [
      {
        type: "paragraph",
        text: "Thank you to the 325+ attendees who joined us for our first YouTube Live session. It was an inspiring evening hosted by Patrick Menard and spent exploring the \"messy middle,\" a common and difficult phase of recovery where medication may have stabilized acute symptoms but life has not yet fully reopened.",
      },
      {
        type: "paragraph",
        text: "If you missed the live conversation or want to revisit the stories shared by our guests, you can watch the full replay at: https://www.youtube.com/live/xMISsWwBP2Q",
      },
      {
        type: "subheading",
        text: "Perspectives on the Journey",
      },
      {
        type: "paragraph",
        text: "Our panel brought together unique viewpoints to help name and understand this recovery plateau:",
      },
      {
        type: "bulletList",
        items: [
          "Gale: Representing lived experience and the family perspective as a mother and caregiver.",
          "Brittany Troupe: A Doro Guide and Family Coach who also brings her own lived experience as a caregiver.",
          "Hannah Bock: Representing the medical perspective as a Psychiatric Nurse Practitioner and Associate Clinical Director at Doro Mind.",
        ],
      },
      {
        type: "paragraph",
        text: "Special thanks to Stephanie Greer for moderating the audience participation and bringing in the voices of such a vibrant and engaged YouTube Live chat.",
      },
      {
        type: "subheading",
        text: "Patterns We Noticed Together",
      },
      {
        type: "paragraph",
        text: "Rather than providing a rigid roadmap, our guests shared several patterns that often emerge when families and individuals navigate this stage of recovery together:",
      },
      {
        type: "bulletList",
        items: [
          "The \"Push and Pull\" of Progress: Many families notice a natural tension between wanting to nudge a loved one toward the next step and the essential need to step back and allow for rest.",
          "The Weight of \"Negative\" Symptoms: It is common for energy and motivation to lag behind medical stability, which can feel like trying to \"trudge through concrete\" just to get through the day.",
          "The Shift from Sprinting to Hiking: We discussed moving away from a \"finish line\" mentality. Instead, recovery often looks like building endurance for a long journey and making plenty of space for recharging along the way.",
          "Validating the \"Baby Steps\": We saw a pattern of success in celebrating small, consistent victories, such as making the bed, noting that these are the true building blocks of confidence.",
          "Agency and Identity: A major theme was the importance of the individual regaining their own sense of agency while defining what a meaningful life looks like for them today.",
        ],
      },
      {
        type: "subheading",
        text: "Moving Forward Together",
      },
      {
        type: "paragraph",
        text: "During the session, we shared deeply personal reflections on releasing self-blame and recognizing that everyone involved is doing their best in a world they cannot fully control. Recovery is not a fixed point in time but a developing process. It is a shared journey of building a community that supports a full and resilient life.",
      },
      {
        type: "subheading",
        text: "Get Involved",
      },
      {
        type: "paragraph",
        text: "Your insights help us shape these conversations. If you are currently navigating the messy middle and looking for a supportive partner to walk with you, please know you do not have to do it alone. You can always reach out to our team of Guides at guides@doromind.com.",
      },
    ],
  },
  {
    slug: "2025-10-20-treatment-and-hope-event",
    title: "Our First Event Recap: Doro Mind's Treatment Philosophy and Proven Meaningful Recovery",
    excerpt: "A recap of Doro Mind's first community event in NYC, where our clinicians discussed Serious Mental Illness, treatment philosophy, and the evidence behind meaningful recovery.",
    date: "October 28, 2025",
    author: "Doro Mind Team",
    authorRole: "Doro Mind",
    category: "Company",
    readTime: "4 min read",
    content: [
      {
        type: "paragraph",
        text: "We held our first community event in NYC! Kelly Chiang led a panel discussion with our clinicians, Dr. Robert Laitman and Hannah Bock, to better understand Serious Mental Illness (SMI), and get their perspectives on treatment and hope. Our core message: we have a proven model that leads to meaningful recovery for those with schizophrenia, bipolar 1, and related psychotic disorders.",
      },
      {
        type: "subheading",
        text: "About the Panelists",
      },
      {
        type: "bulletList",
        items: [
          "Dr. Robert Laitman is the Clinical Director at Doro Mind, marathon runner, founder of Team Daniel (sponsored the film Into the Light), and published author (Meaningful Recovery from Schizophrenia & Serious Mental Illness with Clozapine). He is a fierce advocate who applies specialized knowledge, including the optimal use of clozapine, to raise the bar on treatment and family advocacy after navigating the system with his son.",
          "Hannah Bock is the Associate Clinical Director at Doro Mind. Hannah brings front-line expertise from Rikers, Bellevue and NYC shelters, and leverages her background in tech to build sustainable, innovative support systems for marginalized populations.",
        ],
      },
      {
        type: "paragraph",
        text: "The research and clinical data they presented during the discussion underscore both a critical gap in standard care and a powerful opportunity for genuine recovery.",
      },
      {
        type: "subheading",
        text: "Key Insights from the Discussion",
      },
      {
        type: "bulletList",
        items: [
          "The Power of Clozapine: Most effective antipsychotic, and the only FDA-indicated medication for suicide prevention (reducing risk by ~85%).",
          "Proof in the Protocol: 70%+ of schizophrenia patients under our care achieve meaningful recovery vs. the 14% national average.",
          "Family and caregiver advocacy is a key differentiator in successful treatment outcomes.",
          "Recovery is long-term (slow): Patience and a long-term outlook are required. Meaningful recovery is a process, not an immediate event.",
        ],
      },
      {
        type: "callout",
        text: "Let's continue to make meaningful recovery the new norm.",
      },
      {
        type: "paragraph",
        text: "A huge thank you to the 150+ attendees who joined us virtually and in NYC. Your participation drives awareness and hope.",
      },
    ],
  },
  {
    slug: "inspiring-stories-of-recovery-from-into-the-light",
    title: "Inspiring Stories of Recovery from Into The Light",
    excerpt: "The film \"Into the Light: Meaningful Recovery from Psychosis\" features Dr. Robert Laitman and offers powerful personal stories interwoven with insights from leading medical professionals.",
    date: "August 28, 2024",
    author: "Doro Mind Team",
    authorRole: "Doro Mind",
    category: "Care",
    readTime: "3 min read",
    content: [
      {
        type: "paragraph",
        text: "When it comes to SMI there is so much that science has proven about what works — yet the medical practice and patient access to treatment lag behind. The new film, Into the Light: Meaningful Recovery from Psychosis, will fill you with new hope for recovery and arm you with the hard evidence we need to make change. This is an eye opening exploration with powerful personal stories interwoven in with insights from leading medical professionals.",
      },
      {
        type: "paragraph",
        text: "The creation of Into The Light was sponsored by Team Daniel (a 501c3 non-profit). The film features Doro Mind medical director, Dr. Robert Laitman, as well as his son, Daniel Laitman who share details of families personal journey when Daniel was diagnosed with schizophrenia. They highlight the transformative power of finding proper treatment with clozapine and uncover the barriers that many other face in access to the right care. Following Daniel's recovery, Dr. Robert Laitman and his wife, Dr. Ann Mandel, have worked tirelessly to serve patients and families affected by psychosis with life saving new treatment approaches. This film is a chance to meet those families as well as learn from leading experts on the state-of-the-art approaches to psychosis treatment.",
      },
      {
        type: "paragraph",
        text: "Narrated by Brooke Adams and Tony Shalhoub, this is a message of hope and real help. The film features Xavier Amador Ph.D, the LEAP Method, and Author: I am Not Sick I Don't Need Help; Lisa Dixon MD, CUIMC; Ken Duckworth MD, CMO NAMI National, and Author: You Are Not Alone; Miriam Feldman, Co-Founder: SCZ: Three Moms in the Trenches and Author: He Came In With It; along with many other leading experts.",
      },
      {
        type: "callout",
        text: "Watch Into the Light: Meaningful Recovery from Psychosis at intothelightmeaningfulrecovery.com",
      },
    ],
  },
  {
    slug: "the-diagnosis-journey",
    title: "The Diagnosis Journey",
    excerpt: "Getting a psychiatric diagnosis for a loved one is rarely straightforward. Here's what you need to know about how diagnoses are made, why they matter, and when to seek a second opinion.",
    date: "August 27, 2024",
    author: "Deborah Beckwin",
    authorRole: "Content Strategist & Former Mental Health Worker",
    authorBio: "Deborah Beckwin is a content strategist based in Seattle, Washington, helping business owners and companies with crafting their content. Previously, Deborah worked as a mental health worker in Chicago, serving people with severe mental illness and substance use issues. She has also worked as a project manager at the Feinberg School of Medicine's Department of Psychiatry at Northwestern University, supporting mental health outcomes research for children in Illinois' child welfare system.",
    category: "Research",
    readTime: "6 min read",
    content: [
      {
        type: "paragraph",
        text: "Getting a psychiatric diagnosis for a loved one is not as straightforward as receiving a diagnosis for a physical illness, like strep throat or cancer, where there's a throat swab or blood work looking for a specific marker.",
      },
      {
        type: "paragraph",
        text: "Instead, psychiatrists rely on the Diagnostic and Statistical Manual of Mental Disorders (DSM), physical exams, and monitoring of symptoms over time.",
      },
      {
        type: "paragraph",
        text: "Plus, it's often the case that there are multiple diagnoses. In particular, depressive disorders tend to happen along with anxiety and substance use disorders. Recent research has found that there are genetic links between the following disorders: autism, attention deficit hyperactivity disorder (ADHD), bipolar disorder, major depressive disorder, and schizophrenia. Additionally, symptoms can overlap with various disorders, so finding the right diagnosis can be a challenge.",
      },
      {
        type: "heading",
        text: "Finding the Right Diagnosis",
      },
      {
        type: "paragraph",
        text: "Even though diagnosing a mental health disorder can be challenging, it's still worth finding the right diagnosis for your loved one. It can be initially emotionally hard to deal with a diagnosis. You and your loved one may be experiencing all kinds of emotions: grief, shock, anger, sadness, guilt, shame, and/or disbelief. And then, on top of that, ensuring that it is the correct diagnosis may take some time.",
      },
      {
        type: "paragraph",
        text: "And it's all a part of the journey.",
      },
      {
        type: "paragraph",
        text: "Getting the right diagnosis is important for several reasons. The right diagnosis can be a useful guide for treatment, because if you have the wrong diagnosis, it can send your loved one down the wrong path with tough consequences.",
      },
      {
        type: "paragraph",
        text: "For example, if your loved one has depression but is being treated for bipolar disorder, that misdiagnosis can cause them to be on the wrong medication or receive the wrong treatment — either can cause unintentional physical or emotional harm.",
      },
      {
        type: "paragraph",
        text: "Having the right diagnosis is also important for billing insurance for services because they require it. It's also important for getting Social Security disability insurance (SSDI).",
      },
      {
        type: "heading",
        text: "Questions to Consider",
      },
      {
        type: "paragraph",
        text: "Because psychiatric diagnoses are intricate and important for getting the right treatment and support, it's important that you and your loved one understand how diagnoses were made, what symptoms to expect, and how they've been assessed.",
      },
      {
        type: "paragraph",
        text: "Here are some questions to consider as you reflect on your loved one's diagnosis journey:",
      },
      {
        type: "bulletList",
        items: [
          "When was the initial diagnosis made?",
          "Have additional diagnoses been given over time?",
          "Has there been any re-evaluation since the initial diagnosis? By whom? When? How?",
          "What are the expected symptoms for each diagnosis?",
          "Are there overlapping symptoms for each diagnosis?",
          "Have the diagnoses changed over time? If so, what were the reasons given?",
          "Are there any symptoms that haven't been diagnosed or addressed?",
        ],
      },
      {
        type: "paragraph",
        text: "If your loved one has not had their diagnoses re-evaluated in a while, or you or your loved one does not feel the diagnoses fit, or treatment seems to have stalled, or there are new or unaddressed symptoms — it's probably time for your loved one to be re-evaluated.",
      },
      {
        type: "paragraph",
        text: "As their caregiver, you are one of your loved one's most powerful advocates. You should feel empowered to talk to your loved one's healthcare providers to have them take a more thorough look.",
      },
      {
        type: "paragraph",
        text: "If they aren't responsive or you don't feel your concerns are being heard or properly addressed, you should also feel empowered to find a second opinion and/or find new healthcare providers that will listen and respond.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "A diagnosis is part of the beginning of a journey of healing and recovery for your loved one. So it's important to revisit it, to make sure it still fits, that treatment still works, that your loved one is getting the care that they need.",
      },
      {
        type: "paragraph",
        text: "Having a correct diagnosis is an important part of an ongoing conversation that you and your loved one should have to ensure they're getting the best care and treatment available to them. So make sure you're keeping that conversation going and current and with the right people.",
      },
    ],
  },
  {
    slug: "understanding-a-loved-ones-recovery-from-mental-illness",
    title: "Understanding a Loved One's Recovery from Mental Illness",
    excerpt: "There may not be a cure for your loved one's illness, but there can be recovery — recovery to the point that people can live full, enjoyable lives. Here's what recovery actually looks like.",
    date: "August 27, 2024",
    author: "Deborah Beckwin",
    authorRole: "Content Strategist & Former Mental Health Worker",
    authorBio: "Deborah Beckwin is a content strategist based in Seattle, Washington, helping business owners and companies with crafting their content. Previously, Deborah worked as a mental health worker in Chicago, serving people with severe mental illness and substance use issues. She has also worked as a project manager at the Feinberg School of Medicine's Department of Psychiatry at Northwestern University, supporting mental health outcomes research for children in Illinois' child welfare system.",
    category: "Research",
    readTime: "8 min read",
    content: [
      {
        type: "paragraph",
        text: "As you take care of your loved one, you may have wondered if the current challenges they're facing (e.g., taking medication on time, doing their daily tasks, remaining sober) will ever change or lessen over time. Although every person's journey is unique, having a severe mental illness isn't the end. There is hope to be found.",
      },
      {
        type: "paragraph",
        text: "You may think that your caregiving just keeps them alive, but it's doing a lot more than that. You're helping them to create a stable life and future for themselves. The same goes for having good treatment and support from medical providers and others.",
      },
      {
        type: "paragraph",
        text: "There may not be a cure for your loved one's illness, but there can be recovery — recovery to the point that people can live full, enjoyable lives.",
      },
      {
        type: "heading",
        text: "Recovery as a Journey",
      },
      {
        type: "paragraph",
        text: "First let's talk about what recovery is like when we're talking about mental health.",
      },
      {
        type: "paragraph",
        text: "You've probably heard of recovery in terms of a substance use disorder, where you focus on a journey of wellbeing, not a destination like abstinence or being 'cured.' It allows for relapse being a part of the recovery process, not as a failure or detour.",
      },
      {
        type: "paragraph",
        text: "The same goes for mental health recovery. Instead of focusing on a life without a mental illness, the focus is on managing symptoms and living a fulfilled life. Your caregiving can be vital to your loved one's recovery journey.",
      },
      {
        type: "paragraph",
        text: "Research has shown that over time, people can recover from severe mental illness or have remission from their illness, and the likelihood grows as a person ages. Treatment for illnesses such as bipolar disorder, depression, and schizophrenia is effective at promoting recovery.",
      },
      {
        type: "paragraph",
        text: "Recovery rates vary and you may find these rates higher than you'd expect. With schizophrenia, studies have shown that it can range from between 46 to 84 percent of people recover. Treatment for depression typically helps 60 to 80 percent of patients. With bipolar disorder, it's been reported that 80 percent of people treated recover.",
      },
      {
        type: "heading",
        text: "Elements of Recovery",
      },
      {
        type: "paragraph",
        text: "Treatment is just one part of a stable life with a severe mental illness. The Substance Abuse and Mental Health Services Administration (SAMHSA) identified four life dimensions that support recovery:",
      },
      {
        type: "bulletList",
        items: [
          "Health – maintaining one's physical and emotional wellbeing through informed, healthy choices",
          "Home – a safe, stable place to live",
          "Purpose – having meaningful activities, such as volunteering, a job, or school; also involves having the resources, income, and independence to take part in society",
          "Community – supportive relationships such as family and friends, providing love and hope",
        ],
      },
      {
        type: "paragraph",
        text: "SAMHSA also provided 10 guiding principles of recovery that can guide your caregiving and support of your loved one:",
      },
      {
        type: "bulletList",
        items: [
          "Hope. Recovery as a journey has to be believed in, that things will get better. Hope is the foundation and activator of the recovery journey.",
          "Person-driven. The recovery journey is your loved one's and they're in the driver's seat of their life. You are a trusted companion and guide.",
          "Many pathways. There is not just one way to engage in a recovery journey. We're all different. What works for one person may not work for another.",
          "Holistic. Recovery is a comprehensive process, involving spirit, mind, body — as well as a community.",
          "Peers and allies. Peer support for both your loved one and yourself can be crucial for recovery.",
          "Relational. Community support from several sources — from family and friends, from support groups, from spiritual communities — can create a vital web of support.",
          "Culturally relevant. Treatment and support your loved one receives should be personalized to their cultural background, values, and traditions.",
          "Trauma-informed. The treatment and support your loved one receives should be trauma-informed, focusing on creating safety and trust.",
          "Strengths and responsibilities. We all have strengths that we can offer to each other and draw upon for resilience.",
          "Respect. Communities and families should respect, accept, and appreciate people like your loved one who is in recovery.",
        ],
      },
      {
        type: "heading",
        text: "A Picture of Recovery",
      },
      {
        type: "paragraph",
        text: "Recovery is not linear, and your loved one's journey may look different than anyone else's. It can look like three steps forward, two steps back, but progress is still being made. That could look like changes in medication, relationships, job status, health and wellbeing, or substance use.",
      },
      {
        type: "paragraph",
        text: "Ultimately, when recovery is going well, your loved one knows that they are safe, supported, loved, and accepted by not just you, but also by other friends and family. They live in a safe environment. They feel plugged into their communities through volunteering, working, playing, and/or making friends.",
      },
      {
        type: "paragraph",
        text: "Recovery does not happen in a straight line. With severe mental illness, you're most likely looking at a lifelong diagnosis. It does not mean it's the end of the story for your loved one.",
      },
      {
        type: "quote",
        text: "What it does mean is a new story emerges, springing from an old life. It's a new story of empowered, informed choices, of community acceptance, of self-confidence, and of love.",
      },
      {
        type: "paragraph",
        text: "Whatever recovery means for your loved one, it means their goals must be supported by hope that the recovery process does work. The journey may look like a squiggly line, but there is ultimately forward movement.",
      },
    ],
  },
  {
    slug: "5-things-you-can-do-if-someone-you-care-about-is-hearing-voices",
    title: "Hearing Voices: 5 Things You Can Do If Someone You Care About Is Hearing Voices",
    excerpt: "If your loved one tells you they are hearing voices, here are 5 tips to be supportive of their needs — from validating their experience to connecting them with the right professionals.",
    date: "August 27, 2024",
    author: "Matthew Montañez",
    authorRole: "Former Co-founder & CTO, Akin Mental Health",
    authorBio: "Matthew is the former Co-founder and CTO of Akin Mental Health. He is passionate about finding ways to support families navigating mental illness based on his own experience with his brother.",
    category: "Research",
    readTime: "7 min read",
    content: [
      {
        type: "paragraph",
        text: "I've spent countless hours trying to convince my brother that the voices in his head weren't real. Years later, he's convinced me that they are.",
      },
      {
        type: "paragraph",
        text: "It's normal to feel concerned when a loved one hears voices. You might fear that the voices, also known as auditory hallucinations, are a symptom of a lifelong severe mental illness. You might try to deny or explain away the experience for yourself and your loved one: maybe the TV was on in the other room, or maybe it was a dream. This is how I felt when I first learned that my brother was hearing voices.",
      },
      {
        type: "paragraph",
        text: "If your loved one tells you that they are hearing voices, here are 5 tips that you can follow to be supportive of their needs.",
      },
      {
        type: "heading",
        text: "1. Validate and Empathize",
      },
      {
        type: "paragraph",
        text: "When first learning about a loved one's voices, a common gut reaction is to deny their experience, or try convincing them that the voices aren't real. The problem is: the experience is very real to your loved one. When you try to convince them that it isn't, you may drive a wedge between the two of you and suggest to your loved one that they should hide or suppress what they're going through.",
      },
      {
        type: "paragraph",
        text: "Even though it's difficult to imagine what it's like to hear voices, it's important to show your loved one that you're willing to listen and try to understand what they're experiencing.",
      },
      {
        type: "paragraph",
        text: "Rather than fixate on what the voices are saying, try to empathize with the feelings that your loved one is expressing. If your loved one is expressing paranoia and is distressed by the voices, you can acknowledge that feeling, and offer to help them feel safer in their environment.",
      },
      {
        type: "callout",
        text: "The goal is for your loved one to feel comfortable reaching out to you for support if the voices become distressing.",
      },
      {
        type: "heading",
        text: "2. Be Curious",
      },
      {
        type: "paragraph",
        text: "If your loved one is open to it, ask them to describe the voices to you. Is it one voice or many? Who are they? When did they arrive? What do they like to talk about?",
      },
      {
        type: "paragraph",
        text: "The purpose isn't to interrogate your loved one or convince them that the voices aren't real, but to better understand what their experience is like. Having this discussion can help you gain better insight into the purpose that the voices serve in their lives. This also helps to make the experience of hearing voices feel less ominous, more manageable, and sometimes even valuable.",
      },
      {
        type: "heading",
        text: "3. Learn More About Voice Hearing",
      },
      {
        type: "paragraph",
        text: "It's estimated that 1 out of every 10 people will experience hearing voices at some point in their lives. Voices can be distressing or they can be positive. A person may hear voices once, for a period of time, or continuously throughout their lives.",
      },
      {
        type: "paragraph",
        text: "Voices are sometimes described as thoughts and emotions that are hard to cope with — like difficult feelings stemming from trauma — that our brains externalize for our own protection.",
      },
      {
        type: "paragraph",
        text: "The experience of hearing voices is often associated with a severe mental illness. However, it's not true that every person requires a diagnosis or medication to manage their voices. In fact, many people live well with voices. Many voice hearers find that the key to living well with voices is to change their relationship with the voices.",
      },
      {
        type: "heading",
        text: "4. Connect Your Loved One with Peers",
      },
      {
        type: "paragraph",
        text: "Learning from other voice hearers can be an incredibly powerful experience for you and your loved one.",
      },
      {
        type: "paragraph",
        text: "The Hearing Voices Network is a wonderful resource which offers peer support groups where voice hearers can share their experiences without judgment.",
      },
      {
        type: "paragraph",
        text: "Recently, I joined a Hearing Voices Network support group with my brother. He was able to ask others questions about their experiences. We discovered that voices have lots of variety: some seem to be spirits, others animals, others ancestors. This was a valuable insight for both of us.",
      },
      {
        type: "heading",
        text: "5. Connect Your Loved One with Professionals",
      },
      {
        type: "paragraph",
        text: "If your loved one is distressed, you can offer to connect them to a mental health professional who can assess whether or not a diagnosis and, therefore, treatment might be appropriate. Keep in mind that diagnoses are tools intended to support your loved one and guide their treatment.",
      },
      {
        type: "paragraph",
        text: "Diagnoses often change over time, and it's never helpful to identify your loved one solely by their psychiatric diagnosis. Some voice hearers benefit from medication that can be prescribed by a psychiatrist, but medication isn't the only option.",
      },
      {
        type: "paragraph",
        text: "CBT for psychosis (CBTp) and Compassion Focused Therapy are two types of therapy that can help a person learn to effectively manage auditory hallucinations.",
      },
      {
        type: "paragraph",
        text: "If your loved one has recently started hearing voices, you might investigate First Episode Psychosis programs in your area that can help evaluate your loved one. These programs often include family members in the treatment process.",
      },
      {
        type: "heading",
        text: "Conclusion",
      },
      {
        type: "paragraph",
        text: "It can be very difficult to accept that your loved one hears voices and to understand what that experience is like. I know, it took me over a decade to stop arguing with my brother and start listening. Once you accept that your loved one may be experiencing a reality different than yours, there are many ways that you can be supportive. At Doro Mind, we've developed a program to help friends and family members like you build the knowledge and skills to better support your loved one when mental health challenges arise.",
      },
    ],
  },
  {
    slug: "anosognosia-a-practical-explanation-for-families-navigating-schizophrenia",
    title: "Anosognosia: A Practical Explanation for Families Navigating Schizophrenia",
    excerpt: "Anosognosia — sometimes called \"lack of insight\" — affects about 50% of people diagnosed with schizophrenia. Understanding it can help families shift their perspective and focus on what actually helps.",
    date: "August 26, 2024",
    author: "Stephanie Greer, PhD",
    authorRole: "Director of Product Management, Doro Mind",
    authorBio: "Stephanie Greer holds a PhD in neuroscience from UC Berkeley, and has led development of evidence based digital health products at Apple health special projects and Hopelab. Stephanie is the former co-founder of Akin Mental Health where she worked with hundreds of families supporting loved ones with mental illness.",
    category: "Research",
    readTime: "10 min read",
    content: [
      {
        type: "heading",
        text: "What does anosognosia mean and where does it come from?",
      },
      {
        type: "paragraph",
        text: "Anosognosia is a medical term derived from a combination of Greek words — a (without), nosos (disease) and gnosis (knowledge). The literal translation is \"lack of knowledge of the disease,\" although Anosognosia is often referred to as \"lack of insight\".",
      },
      {
        type: "paragraph",
        text: "Anosognosia was originally used by neurologists. The neurologists were treating patients with brain damage and noticed a puzzling symptom. Some of the patients were unable to perceive their injuries. For example, someone with the condition may have a paralyzed leg yet continue to believe that their leg is normal and not paralyzed. When pressed about why they can't stand, move or lift their leg, they respond in one of two ways. Some may insist that they can move their leg, but don't want to at the moment. While others say they have moved their legs and become frustrated with people who tell them they haven't.",
      },
      {
        type: "paragraph",
        text: "Neurologists also use the term Anosognosia for changes in Alzheimer's disease when a person may be unaware that they are losing abilities and memories.",
      },
      {
        type: "heading",
        text: "Anosognosia and schizophrenia",
      },
      {
        type: "paragraph",
        text: "Anosognosia is a common problem in schizophrenia. Many people diagnosed with schizophrenia reject the diagnosis intensely and persistently even when there appears to be obvious evidence of the symptoms. Dr. Xavier Amador, psychologist and author of the book I'm Not Sick, I Don't Need Help, has led the way in building recognition and awareness of anosognosia in schizophrenia.",
      },
      {
        type: "paragraph",
        text: "Dr. Amador has lobbied successfully for its inclusion in notes on schizophrenia and schizoaffective disorder diagnoses in the Diagnostic and Statistical Manual (DSM). The DSM is the gold standard for diagnostic information in the U.S. In the DSM, \"low\" or \"absent insight\" can describe symptoms in many other diagnoses as well, including OCD, body dysmorphia, and bipolar, among others. Dr. Amador's research estimates that 50% of people with a schizophrenia diagnosis have persistent anosognosia that does not go away with medication.",
      },
      {
        type: "paragraph",
        text: "Dr. Amador knows personally about the struggles that families go through when a loved one has anosognosia. To help families, he has developed the LEAP method (which stands for listen, empathize, agree, and partner) for communicating with people experiencing anosognosia.",
      },
      {
        type: "heading",
        text: "Controversy over the application of anosognosia in schizophrenia",
      },
      {
        type: "paragraph",
        text: "While there is agreement among many experts that anosognosia is an appropriate term that applies to schizophrenia and psychosis — there is still considerable controversy over the use of this term among psychiatrists, mental health advocates, and people with schizophrenia. Many psychiatrists and psychologists with expertise in schizophrenia prefer to discuss \"lack of insight\" which can be on a spectrum and is also expected to change over time.",
      },
      {
        type: "paragraph",
        text: "A central problem in the controversy is that claiming someone has anosognosia can invalidate their own lived experience and be disempowering. Disempowering a person living with extreme experiences, like psychosis, may actively work against helping them to develop insight.",
      },
      {
        type: "paragraph",
        text: "There is now considerable evidence that it is possible for insight (and therefore anosognosia) to change over time. Work from Dr. Turkington in the UK shows that when surveyed overtime, a person with schizophrenia who typically denies the condition and any symptoms will have variability in their insight over the course of weeks or months.",
      },
      {
        type: "paragraph",
        text: "There are also specific therapies including cognitive behavioral therapy for psychosis (CBTp) that work to improve insight over time and help someone to connect their thoughts and behaviors to their goals and values. Dr. Paul Lysaker and colleagues have also developed a manualized treatment program called Metacognitive Reflection and Insight Therapy (MERIT) to address insight.",
      },
      {
        type: "callout",
        text: "Rather than seeing the adult brain as a fixed machine — we now know that the brain has the ability to change, adapt, and heal in dramatic ways long into adulthood.",
      },
      {
        type: "paragraph",
        text: "A key, and dangerous, issue in the controversy over the existence of anosognosia in schizophrenia is that it has been inappropriately used to justify the use of physical force, restraints and use of forced medication or sedation. These tactics can be traumatizing to anyone, regardless of the presence or absence of anosognosia. Research shows these tactics can cause long term damage and make recovery less likely.",
      },
      {
        type: "heading",
        text: "What does anosognosia feel like?",
      },
      {
        type: "paragraph",
        text: "Clearly, it is difficult to know firsthand what it is like to experience anosognosia. It is natural to assume that holding beliefs that conflict with everyone around you would be distressing, confusing, and isolating. We can learn a lot from the people whose insight changed over time and can reflect on times when they denied or disagreed with their diagnosis.",
      },
      {
        type: "paragraph",
        text: "Professor Elyn Saks shared her personal story in the American Journal of Psychiatry. She describes herself \"as a person with schizophrenia who denied for decades that she was ill, even in the face of many, many episodes of clear psychosis.\" In the article, she explains how her reasoning changed over time with new experiences. Professor Saks emphasizes the importance of being able to talk with others about her thought process for rejecting the diagnosis.",
      },
      {
        type: "heading",
        text: "How do I deal with anosognosia as a family member?",
      },
      {
        type: "paragraph",
        text: "At first, it can be a relief to learn the term 'anosognosia' and finally be able to put a name to what otherwise feels like dealing with a brick wall. It's natural for family members to start out assuming that symptoms of anosognosia are instead very hurtful behaviors such as: intentional lies, manipulation tactics, means of escaping responsibility, gaslighting tactics, or forms of denial.",
      },
      {
        type: "paragraph",
        text: "When you start to recognize anosognosia as an unintentional consequence of the condition, it can help you shift your perspective and focus on helping your loved one. Your own mental health will improve when you can make sense of something that has felt meaningless, bewildering, or hurtful.",
      },
      {
        type: "paragraph",
        text: "Still, as a family member, the recognition of anosognosia is not enough to help you with the day to day challenges. It is painful when you cannot share reality with someone that you care about. Parents will often feel a sense of ambiguous grief — yearning for their adult child to recognize and share their experience of the world together.",
      },
      {
        type: "quote",
        text: "In the face of different worlds, the goal for many families becomes: how can I work together with my loved one even when we see the world very differently?",
      },
      {
        type: "paragraph",
        text: "Just as insight and anosognosia are on a spectrum, so too is the kind of engagement that is possible with your loved one. With the right support, communication tools, and treatment, there are ways to work together even when you find yourself in different worlds.",
      },
    ],
  },
  {
    slug: "akin-mental-health-is-proudly-moving-to-doro-mind",
    title: "Akin Mental Health is Proudly Moving to Doro Mind",
    excerpt: "Today, Akin Mental Health is proudly moving to become part of Doro Mind — a mission- and values-aligned home to advance the vision of family support for serious mental illness.",
    date: "August 26, 2024",
    author: "Stephanie Greer, PhD",
    authorRole: "Director of Product Management, Doro Mind",
    authorBio: "Stephanie Greer holds a PhD in neuroscience from UC Berkeley, and has led development of evidence based digital health products at Apple health special projects and Hopelab. Stephanie is the former co-founder of Akin Mental Health where she worked with hundreds of families supporting loved ones with mental illness.",
    category: "Company",
    readTime: "9 min read",
    content: [
      {
        type: "paragraph",
        text: "Today, as we kick off mental health awareness month, I'm thrilled to announce that Akin Mental Health is proudly moving to become part of Doro Mind. The seeds of this transition began to take root many months ago and this newly forged partnership has taken a labor of love to bring together. I couldn't imagine a more mission- and values-aligned home for Akin than Doro Mind to advance our vision of family support for serious mental illness (SMI).",
      },
      {
        type: "paragraph",
        text: "For current members of Akin, please know that your accounts will remain active and you can take your time with the self-guided program. We'll be sending you member specific communications as the transition progresses over the months ahead.",
      },
      {
        type: "heading",
        text: "Akin's Story",
      },
      {
        type: "paragraph",
        text: "In the late summer of 2020 from a home office carved out of our living room/playroom/kitchen, in our San Francisco apartment, under COVID shelter-in-place, I reached out on a newly-minted Mental Health Startup Slack channel to ask a simple question: \"Does anyone else have experience as a family member to a loved one with serious mental illness like bipolar-1 or schizophrenia? Would you be willing to talk with me?\"",
      },
      {
        type: "paragraph",
        text: "One of the first responses I got was from a stranger, Matthew Montañez, who shared with me the winding road his family traveled as his brother navigated schizoaffective disorder over the preceding two decades. I shared my story too, and it began to dawn on me that I wasn't alone in my experiences. We didn't know it at the time but this would be the beginning of a deep partnership to build Akin Mental Health, with the mission to improve the well-being of families impacted by serious mental illness (SMI).",
      },
      {
        type: "paragraph",
        text: "I mention this origin story because it is at the core of what Akin has always been about: families impacted by SMI getting together to connect with each other, share learnings, build skills and work hard to improve the path for everyone.",
      },
      {
        type: "paragraph",
        text: "Over the next few months, we explored different ways to support families and crystallized our ideas about the company we wanted to build. We incorporated in May 2021, pitched investors and received our first company funding a year (to the day) from that first conversation about our own families' struggles.",
      },
      {
        type: "paragraph",
        text: "Akin's Family Program has now reached hundreds of families, our newsletter has grown to thousands of followers, and our relationships within our own families have taken on new depth. Our mighty team of six (at our peak) are the most genuine, whole-hearted and talented people I've ever had the pleasure of working with.",
      },
      {
        type: "paragraph",
        text: "The stories of the families I've walked beside as a co-founder and a Family Guide at Akin have touched my heart deeply. What I am most proud of when I think about this journey is this: no matter how much they engaged, families told us that Akin gave them hope. Over nearly 200 live workshops, that was the one word we heard most at the end of each session: hope.",
      },
      {
        type: "heading",
        text: "Turning to a New Chapter",
      },
      {
        type: "paragraph",
        text: "Many companies struggled with the financial realities that hit in 2023, and Akin was no exception. While we tried dozens of approaches to business model, investor pitches, and grant applications, ultimately we needed to cut down on costs and on what we were able to offer through Akin.",
      },
      {
        type: "paragraph",
        text: "As much as the financial outlook took center stage, there was a new worry keeping me up at night. I started to question whether our model of only engaging with the family members of people with SMI, would ever be enough to make the impact we wanted to see in the world. We would hear things like:",
      },
      {
        type: "bulletList",
        items: [
          "\"I hear you tell me that the evidence shows teams have treatment outcomes and we need to collaborate – but there is no team. No one else will help. I'm the only one left. Now what?\"",
          "\"My son came home after months, you would be proud of how I used the new communication skills and we had the best conversation we've had in years. I thought he might start seeing a doctor again but we couldn't set up any appointments in time, and then he left.\"",
          "\"I reached out to the psychiatrist like you taught me, shared that I wanted to help, and told them what is happening while my daughter is living with me. The only reply I got said that they would not read my emails and I shouldn't send any more.\"",
        ],
      },
      {
        type: "heading",
        text: "Recovery Happens in Collaboration",
      },
      {
        type: "paragraph",
        text: "In our workshops at Akin, we always started our sessions with a quick reminder of our four principles for family support: (1) Mental illness impacts the whole family; (2) Your response matters; (3) You matter; (4) Recovery happens in collaboration.",
      },
      {
        type: "paragraph",
        text: "Of all the family members I've met who have loved ones navigating SMI, I don't think I've met anyone who embodies that last principle \"recovery happens in collaboration\" as deeply as Mimi Liu and the team she has built at Doro Mind.",
      },
      {
        type: "callout",
        text: "I'm proud to have joined Doro Mind as Director of Product Management, and proud to be able to continue the work we started with Akin with another incredible team.",
      },
      {
        type: "heading",
        text: "What Happens Next?",
      },
      {
        type: "paragraph",
        text: "First, we would love to hear from you! Please don't hesitate to reach out to stephanie@doromind.com if you want to ask questions, share thoughts or give us input into how we should approach this next chapter. We want to collaborate!",
      },
      {
        type: "paragraph",
        text: "Second, if you are currently an Akin member with access to our self-guided program, your access will remain open. Akin members will receive separate email communication about potential changes to the account in future months.",
      },
      {
        type: "paragraph",
        text: "Finally, we invite you to explore what we are building at Doro Mind. If your family is looking for improved access to expert support navigating psychosis, check out Doro Consult. If you're looking for a new care team that understands recovery — stay tuned for the launch of Doro Care.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find(p => p.slug === slug);
}
