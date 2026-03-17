import { useState } from "react";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { BLOG_POSTS } from "@/data/blog-posts";

const DARK = "#252E29";
const DARK2 = "#2A3730";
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

const CATEGORIES = ["All", "Education", "Treatment", "Recovery", "Family & Caregiving"];

const CATEGORY_COLORS: Record<string, string> = {
  Education: "#3D5245",
  Treatment: "#2A3730",
  Recovery: "#3D5245",
  "Family & Caregiving": "#566B5E",
};

export default function Blog() {
  useSEO({
    title: "Blog | Resources | Doro Mind",
    description: "Insights, education, and guidance on serious mental illness, psychosis, schizophrenia, Clozapine treatment, and family caregiving — from the Doro Mind clinical team.",
    canonical: "https://doromind.com/resources/blog",
    ogTitle: "Doro Mind Blog",
    ogDescription: "Expert insights on serious mental illness, recovery, Clozapine, and family caregiving.",
  });

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  const filtered = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  const [featured, ...rest] = filtered;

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
          <p className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase mb-4">Resources</p>
          <h1 className="text-white text-5xl md:text-6xl font-semibold leading-tight mb-6 max-w-2xl">
            Doro Mind Blog
          </h1>
          <p className="text-white/70 text-xl leading-relaxed max-w-2xl">
            Insights, guidance, and education on serious mental illness — for families, caregivers, and anyone who wants to understand recovery better.
          </p>
        </div>
      </section>

      {/* ── CATEGORY FILTER ── */}
      <section style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-5 flex flex-wrap gap-2">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              data-testid={`filter-${cat.toLowerCase().replace(/[^a-z]/g, "-")}`}
              className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all"
              style={activeCategory === cat
                ? { background: ORANGE, color: "#fff" }
                : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.6)" }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* ── POSTS ── */}
      <section style={{ background: CREAM }}>
        <div className="max-w-5xl mx-auto px-6 py-14">
          {filtered.length === 0 ? (
            <p className="text-center py-20" style={{ color: OLIVE }}>No posts in this category yet.</p>
          ) : (
            <>
              {/* Featured post */}
              {featured && (
                <a href={`/resources/blog/${featured.slug}`}
                  className="block mb-10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
                  data-testid={`card-post-${featured.slug}`}>
                  <div className="grid md:grid-cols-2">
                    <div className="h-56 md:h-auto flex items-center justify-center" style={{ background: DARK2, minHeight: 200 }}>
                      <div className="text-center px-8">
                        <p className="text-xs font-bold tracking-[0.25em] uppercase mb-3" style={{ color: ORANGE }}>{featured.category}</p>
                        <p className="text-white/50 text-sm">Featured Article</p>
                      </div>
                    </div>
                    <div className="bg-white p-8 flex flex-col justify-between">
                      <div>
                        <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full mb-4"
                          style={{ background: `${CATEGORY_COLORS[featured.category] ?? DARK2}22`, color: CATEGORY_COLORS[featured.category] ?? DARK2 }}>
                          {featured.category}
                        </span>
                        <h2 className="text-2xl font-semibold mb-3 leading-snug group-hover:underline decoration-1 underline-offset-2"
                          style={{ color: DARK }}>
                          {featured.title}
                        </h2>
                        <p className="text-sm leading-relaxed mb-5" style={{ color: OLIVE }}>{featured.excerpt}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs font-semibold" style={{ color: DARK }}>{featured.author}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <p className="text-xs" style={{ color: OLIVE }}>{featured.date}</p>
                            <span style={{ color: OLIVE }} className="text-xs">·</span>
                            <span className="flex items-center gap-1 text-xs" style={{ color: OLIVE }}>
                              <Clock size={11} />{featured.readTime}
                            </span>
                          </div>
                        </div>
                        <span className="flex items-center gap-1 text-xs font-semibold transition-opacity group-hover:opacity-70"
                          style={{ color: ORANGE }}>
                          READ <ArrowRight size={13} />
                        </span>
                      </div>
                    </div>
                  </div>
                </a>
              )}

              {/* Grid of remaining posts */}
              {rest.length > 0 && (
                <div className="grid md:grid-cols-3 gap-6">
                  {rest.map(post => (
                    <a key={post.slug} href={`/resources/blog/${post.slug}`}
                      className="flex flex-col rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow group"
                      data-testid={`card-post-${post.slug}`}>
                      <div className="h-36 flex items-center justify-center px-6" style={{ background: DARK2 }}>
                        <p className="text-xs font-bold tracking-[0.25em] uppercase text-center" style={{ color: ORANGE }}>{post.category}</p>
                      </div>
                      <div className="p-6 flex flex-col flex-1">
                        <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase px-2.5 py-0.5 rounded-full mb-3 self-start"
                          style={{ background: `${CATEGORY_COLORS[post.category] ?? DARK2}18`, color: CATEGORY_COLORS[post.category] ?? DARK2 }}>
                          {post.category}
                        </span>
                        <h3 className="text-base font-semibold mb-2 leading-snug flex-1 group-hover:underline decoration-1 underline-offset-2"
                          style={{ color: DARK }}>
                          {post.title}
                        </h3>
                        <p className="text-xs leading-relaxed mb-4 line-clamp-3" style={{ color: OLIVE }}>{post.excerpt}</p>
                        <div className="flex items-center justify-between mt-auto pt-3 border-t" style={{ borderColor: "rgba(86,107,94,0.1)" }}>
                          <div className="flex items-center gap-1.5 text-xs" style={{ color: OLIVE }}>
                            <Clock size={11} />{post.readTime}
                          </div>
                          <span className="text-xs" style={{ color: OLIVE }}>{post.date}</span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section style={{ background: DARK }}>
        <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-white font-semibold text-xl mb-1">Stay informed</p>
            <p className="text-white/55 text-sm">Get our latest articles and resources delivered to your inbox.</p>
          </div>
          <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
            className="px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90 flex-shrink-0"
            style={{ background: ORANGE }}>
            GET SUPPORT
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
