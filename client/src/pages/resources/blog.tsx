import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { BLOG_POSTS } from "@/data/blog-posts";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

const CATEGORIES = ["All", "Care", "Company", "Research"];

const CATEGORY_COLORS: Record<string, string> = {
  Care: "#3D5245",
  Company: "#2A3730",
  Research: "#566B5E",
};

export default function Blog() {
  useSEO({
    title: "Blog | Resources | Doro Mind",
    description: "Insights, education, and guidance on serious mental illness, psychosis, schizophrenia, Clozapine treatment, and family caregiving — from the Doro Mind clinical team.",
    canonical: "https://doromind.com/resources/blog",
    ogTitle: "Doro Mind Blog",
    ogDescription: "Expert insights on serious mental illness, recovery, Clozapine, and family caregiving.",
  });

  const [activeCategory, setActiveCategory] = useState("All");
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  const filtered = activeCategory === "All"
    ? BLOG_POSTS
    : BLOG_POSTS.filter(p => p.category === activeCategory);

  const [featured, ...rest] = filtered;

  return (
    <div className="min-h-screen font-sans" style={{ background: `linear-gradient(180deg, #e8e2d4 0%, ${CREAM} 35%, ${CREAM} 100%)` }}>

      <SiteHeader />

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
              <a href="/privacy-policy" className="text-white/35 text-xs hover:text-white/60 transition-colors">Privacy Policy</a>
              <span className="text-white/20">|</span>
              <a href="/terms-of-service" className="text-white/35 text-xs hover:text-white/60 transition-colors">Terms and Conditions</a>
              <span className="text-white/20">|</span>
              <a href="/waitlist" className="text-white/35 text-xs hover:text-white/60 transition-colors">Waitlist</a>
              <span className="text-white/20">|</span>
              <a href="/member-portal-guide" className="text-white/35 text-xs hover:text-white/60 transition-colors">Member Portal Guide</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
