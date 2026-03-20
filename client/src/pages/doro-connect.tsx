import { useState } from "react";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { useSEO } from "@/hooks/use-seo";
import { MessageCircle, Users, Clock, Shield, Brain, Zap, Heart } from "lucide-react";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const coaches = [
  {
    icon: Brain,
    name: "Voices & Beliefs Coach",
    when: "For when your loved one talks about voices, delusions, or unusual beliefs.",
    method: "Based on CBT for psychosis principles.",
    example: "\"The neighbors are watching me through the walls — I can hear them planning against me\"",
  },
  {
    icon: Zap,
    name: "Engagement Coach",
    when: "For when your loved one doesn't see the illness or resists treatment.",
    method: "Based on Motivational Interviewing principles.",
    example: "\"I don't have schizophrenia — the doctors are wrong and you're all conspiring against me\"",
  },
  {
    icon: Heart,
    name: "Motivation Coach",
    when: "For when your loved one struggles with energy and motivation.",
    method: "Based on Behavioral Activation — helps you plan out small steps over time.",
    example: "\"I haven't been able to get out of bed or do basic chores in weeks — I just don't have the energy\"",
  },
];

const pillars = [
  {
    icon: Shield,
    title: "Available Nationwide",
    desc: "Accessible to you and your family across every corner of America, regardless of where each of you call home.",
  },
  {
    icon: Clock,
    title: "24/7 Access",
    desc: "Your AI coaches and community support are always there — ever present and ever patient to work at your pace whenever you need support.",
  },
  {
    icon: MessageCircle,
    title: "Specialized Coaches",
    desc: "Three expert coaches trained in proven methods: Voices & Beliefs, Engagement, and Motivation — each designed for specific conversation challenges.",
  },
  {
    icon: Users,
    title: "Safe Practice Space",
    desc: "Practice your hardest conversations in a private, judgment-free environment before having them in real life.",
  },
];

const faqs = [
  {
    section: "Getting Started",
    q: "I don't see the 'Coach' tab, how do I get to it?",
    a: "The 'Coach' tab is in the bottom navigation bar of the app. Choose the coach that is best suited for your needs. You may also resume conversations from the 'Coach' tab.",
  },
  {
    section: "Membership and Pricing",
    q: "How do I subscribe?",
    a: "Quick steps:\n1. Go to the \"Coach\" tab and start a conversation with an AI coach\n2. You'll be redirected to sign into our account management portal\n3. Sign in with the same email you use for the Doro Mind app\n4. Choose a subscription of your choice\n5. Input a payment method to start your free trial — you may cancel anytime in the account management portal\n\nVisit the Member Portal Guide for step-by-step guidance.",
  },
  {
    section: "Membership and Pricing",
    q: "Can I cancel anytime?",
    a: "Yes, memberships are month-to-month with no long-term commitment.",
  },
];

export default function DoroConnect() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useSEO({
    title: "Doro Connect | Family Caregiver Support | Doro Mind",
    description: "AI coaching and community support for family caregivers navigating psychotic disorders like schizophrenia. Available 24/7, nationwide.",
    ogTitle: "Doro Connect | Family Caregiver Support | Doro Mind",
    ogDescription: "AI coaching and community support for family caregivers navigating psychotic disorders like schizophrenia. Available 24/7, nationwide.",
  });

  return (
    <div className="min-h-screen font-sans" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 35%, ${CREAM} 100%)` }}>

      <SiteHeader />

      {/* ── HERO ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-28">
          <p className="text-white/60 text-sm font-semibold tracking-[0.2em] uppercase mb-4">Treatment Options</p>
          <h1 className="text-white text-4xl md:text-5xl font-semibold leading-tight mb-4 max-w-2xl">
            Doro Connect
          </h1>
          <p className="text-white/75 text-xl leading-relaxed mb-8 max-w-2xl">
            Your support network when you don't know where to turn.
          </p>
          <a href="https://go.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }} data-testid="button-hero-cta">
            GET STARTED
          </a>
        </div>
      </section>

      {/* ── INTRO ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-4xl mx-auto px-6 py-16">
          <p className="text-xl leading-relaxed mb-5 font-medium" style={{ color: DARK }}>
            You love them. You want to support them. But some days, you feel alone — overwhelmed, unsure what to say, and stuck in the same cycles of crisis.
          </p>
          <p className="text-lg leading-relaxed mb-5" style={{ color: OLIVE }}>
            Doro Connect is a membership just for family caregivers whose loved ones are navigating psychotic disorders like schizophrenia. When you join on the Doro Mind app you will be able to connect in a group with others who truly understand what you're going through.
          </p>
          <p className="text-lg leading-relaxed" style={{ color: OLIVE }}>
            Along with this community support you will have access to specialized AI coaches to turn your hardest conversations into opportunities for connection and progress.
          </p>
        </div>
      </section>

      {/* ── AI COACHES ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3 text-center" style={{ color: ORANGE }}>AI Coaches</p>
          <h2 className="text-3xl font-semibold text-white mb-3 text-center">Practice your hardest conversations</h2>
          <p className="text-white/65 text-center max-w-2xl mx-auto mb-12">
            Each coach is built around a proven clinical method and designed for a specific type of challenge you may face as a caregiver.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {coaches.map(({ icon: Icon, name, when, method, example }) => (
              <div key={name} className="rounded-xl p-7 flex flex-col gap-4" style={{ background: MID }}>
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: ORANGE }}>
                  <Icon size={18} color="white" strokeWidth={2} />
                </div>
                <h3 className="text-white font-semibold text-lg">{name}</h3>
                <p className="text-white/75 text-sm leading-relaxed">{when}</p>
                <p className="text-white/55 text-xs">{method}</p>
                <div className="mt-auto pt-3 border-t border-white/10">
                  <p className="text-xs text-white/40 mb-1 uppercase tracking-wider">Example</p>
                  <p className="text-white/65 text-sm italic leading-relaxed">{example}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PILLARS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-semibold mb-10 text-center" style={{ color: DARK }}>Built for caregivers, available always</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
            {pillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex flex-col gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: DARK2 }}>
                  <Icon size={20} color={ORANGE} strokeWidth={1.5} />
                </div>
                <h3 className="font-semibold text-base" style={{ color: DARK }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA / APP DOWNLOAD ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-3xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl font-semibold text-white mb-4">Subscribe and start practicing conversations today</h2>
          <p className="text-white/65 mb-8">Download the Doro Mind app to access your AI coaches and community support anytime, anywhere.</p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <a href="https://apps.apple.com/us/app/doro-mind/id6670178468" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              data-testid="link-ios-app">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>
              Download for iOS
            </a>
            <a href="https://play.google.com/store/apps/details?id=com.doromind.app" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-lg border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              data-testid="link-android-app">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.76c.33.18.71.19 1.06.04l11.2-6.47-2.38-2.38-9.88 8.81zm15.8-13.24L16.6 9.07 4.24.27C3.9.1 3.5.1 3.18.27L14.6 11.7l4.38-1.18zM1.97 1.35C1.73 1.63 1.6 2 1.6 2.4v19.2c0 .4.13.77.37 1.05l.06.06L13.63 12v-.27L2.03 1.29l-.06.06zm19.1 9.4l-3.03-1.75-2.66 2.66 2.66 2.66 3.05-1.76c.87-.5.87-1.31-.02-1.81z"/></svg>
              Download for Android
            </a>
          </div>
          <a href="https://go.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="inline-block px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
            style={{ background: ORANGE }} data-testid="button-cta-get-started">
            GET STARTED
          </a>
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
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: ORANGE }}>{faq.section}</p>
                    <span className="text-sm font-medium" style={{ color: DARK }}>{faq.q}</span>
                  </div>
                  <div className="w-7 h-7 rounded-full border-2 flex-shrink-0 flex items-center justify-center" style={{ borderColor: "#ccc" }}>
                    {openFaq === i
                      ? <span className="text-gray-400 text-lg leading-none">-</span>
                      : <span className="text-gray-400 text-lg leading-none pb-0.5">+</span>}
                  </div>
                </button>
                {openFaq === i && (
                  <div className="pb-5 pr-10">
                    {faq.a.split("\n").map((line, j) => (
                      <p key={j} className="text-sm text-gray-600 leading-relaxed">{line}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
