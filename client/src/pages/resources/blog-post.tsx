import { useState } from "react";
import { useParams } from "wouter";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { Menu, ChevronDown, MapPin, Phone, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog-posts";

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

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const post = getPostBySlug(params.slug ?? "");

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [footerForm, setFooterForm] = useState({ name: "", email: "", phone: "", message: "", mailing: false });

  useSEO({
    title: post ? `${post.title} | Doro Mind Blog` : "Post Not Found | Doro Mind Blog",
    description: post ? post.excerpt : "This article could not be found.",
    canonical: `https://doromind.com/resources/blog/${params.slug ?? ""}`,
    ogTitle: post ? post.title : "Doro Mind Blog",
    ogDescription: post ? post.excerpt : "",
  });

  const postIndex = post ? BLOG_POSTS.findIndex(p => p.slug === post.slug) : -1;
  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost = postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  const sameCategory = post
    ? BLOG_POSTS.filter(p => p.slug !== post.slug && p.category === post.category)
    : [];
  const related = post
    ? (sameCategory.length > 0
        ? sameCategory.slice(0, 2)
        : BLOG_POSTS.filter(p => p.slug !== post.slug).slice(0, 2))
    : [];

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

      {/* 404 state */}
      {!post ? (
        <section style={{ background: DARK }}>
          <div className="max-w-3xl mx-auto px-6 py-28 text-center">
            <p className="text-white/50 text-xs font-bold tracking-[0.3em] uppercase mb-4">404</p>
            <h1 className="text-white text-4xl font-semibold mb-6">Article Not Found</h1>
            <p className="text-white/60 mb-8">This article may have been moved or removed.</p>
            <a href="/resources/blog"
              className="inline-flex items-center gap-2 px-8 py-3 rounded text-white font-semibold text-sm"
              style={{ background: ORANGE }}>
              <ArrowLeft size={15} /> Back to Blog
            </a>
          </div>
        </section>
      ) : (
        <>
          {/* ── HERO ── */}
          <section style={{ background: DARK }}>
            <div className="max-w-3xl mx-auto px-6 py-16 md:py-20">
              <a href="/resources/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide mb-6 transition-opacity hover:opacity-70"
                style={{ color: ORANGE }}>
                <ArrowLeft size={13} /> BACK TO BLOG
              </a>
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-xs font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full"
                  style={{ background: "rgba(240,147,67,0.18)", color: ORANGE }}>
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-white/45 text-xs">
                  <Clock size={11} />{post.readTime}
                </span>
              </div>
              <h1 className="text-white text-3xl md:text-5xl font-semibold leading-tight mb-6">
                {post.title}
              </h1>
              <p className="text-white/65 text-lg leading-relaxed mb-8">{post.excerpt}</p>
              <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white/70 text-sm font-bold flex-shrink-0"
                  style={{ background: MID }}>
                  {post.author.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{post.author}</p>
                  <p className="text-white/45 text-xs">{post.authorRole} · {post.date}</p>
                </div>
              </div>
            </div>
          </section>

          {/* ── ARTICLE BODY ── */}
          <section style={{ background: "white" }}>
            <div className="max-w-3xl mx-auto px-6 py-14">
              <div className="prose max-w-none">
                {post.content.map((section, i) => {
                  if (section.type === "paragraph") {
                    return (
                      <p key={i} className="text-base leading-relaxed mb-5" style={{ color: OLIVE }}>
                        {section.text}
                      </p>
                    );
                  }
                  if (section.type === "heading") {
                    return (
                      <h2 key={i} className="text-2xl font-semibold mt-10 mb-4" style={{ color: DARK }}>
                        {section.text}
                      </h2>
                    );
                  }
                  if (section.type === "subheading") {
                    return (
                      <h3 key={i} className="text-lg font-semibold mt-7 mb-3" style={{ color: DARK }}>
                        {section.text}
                      </h3>
                    );
                  }
                  if (section.type === "bulletList") {
                    return (
                      <ul key={i} className="flex flex-col gap-2.5 mb-5 mt-1">
                        {(section.items ?? []).map((item, j) => (
                          <li key={j} className="flex items-start gap-2.5 text-base leading-relaxed" style={{ color: OLIVE }}>
                            <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ORANGE }} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  }
                  if (section.type === "numberedList") {
                    return (
                      <ol key={i} className="flex flex-col gap-2.5 mb-5 mt-1 list-none">
                        {(section.items ?? []).map((item, j) => (
                          <li key={j} className="flex items-start gap-3 text-base leading-relaxed" style={{ color: OLIVE }}>
                            <span className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white mt-0.5" style={{ background: MID }}>{j + 1}</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ol>
                    );
                  }
                  if (section.type === "callout") {
                    return (
                      <div key={i} className="my-7 rounded-xl px-7 py-5" style={{ background: `${CREAM}`, borderLeft: `4px solid ${ORANGE}` }}>
                        <p className="text-base leading-relaxed font-medium" style={{ color: DARK }}>{section.text}</p>
                      </div>
                    );
                  }
                  if (section.type === "quote") {
                    return (
                      <blockquote key={i} className="my-8 rounded-2xl p-8 text-center" style={{ background: DARK }}>
                        <p className="text-lg md:text-xl font-semibold text-white leading-snug mb-3">
                          &ldquo;{section.text}&rdquo;
                        </p>
                      </blockquote>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          </section>

          {/* ── AUTHOR ── */}
          {post.author && (
            <section style={{ background: CREAM, borderTop: `1px solid rgba(0,0,0,0.07)` }}>
              <div className="max-w-3xl mx-auto px-6 py-12">
                <p className="text-xs font-bold tracking-[0.25em] uppercase mb-5" style={{ color: ORANGE }}>About the Author</p>
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
                    style={{ background: MID }}>
                    {post.author.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-lg leading-snug mb-0.5" style={{ color: DARK }}>{post.author}</p>
                    <p className="text-sm mb-3" style={{ color: ORANGE }}>{post.authorRole}</p>
                    {post.authorBio ? (
                      <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>{post.authorBio}</p>
                    ) : (
                      <p className="text-sm leading-relaxed" style={{ color: OLIVE }}>Doro Mind is a mental health service provider partnering with families to treat schizophrenia, bipolar disorder, and related brain disorders through expert clinical care and compassionate support.</p>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── PREV / NEXT ── */}
          {(prevPost || nextPost) && (
            <section style={{ background: CREAM }}>
              <div className="max-w-3xl mx-auto px-6 py-10">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    {prevPost && (
                      <a href={`/resources/blog/${prevPost.slug}`}
                        className="flex flex-col gap-1 group" data-testid="link-prev-post">
                        <span className="flex items-center gap-1 text-xs font-semibold tracking-wide transition-opacity group-hover:opacity-70"
                          style={{ color: ORANGE }}>
                          <ArrowLeft size={12} /> PREVIOUS
                        </span>
                        <span className="text-sm font-medium leading-snug group-hover:underline" style={{ color: DARK }}>
                          {prevPost.title}
                        </span>
                      </a>
                    )}
                  </div>
                  <div className="text-right">
                    {nextPost && (
                      <a href={`/resources/blog/${nextPost.slug}`}
                        className="flex flex-col gap-1 items-end group" data-testid="link-next-post">
                        <span className="flex items-center gap-1 text-xs font-semibold tracking-wide transition-opacity group-hover:opacity-70"
                          style={{ color: ORANGE }}>
                          NEXT <ArrowRight size={12} />
                        </span>
                        <span className="text-sm font-medium leading-snug group-hover:underline" style={{ color: DARK }}>
                          {nextPost.title}
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ── RELATED POSTS ── */}
          {related.length > 0 && (
            <section style={{ background: DARK2 }}>
              <div className="max-w-5xl mx-auto px-6 py-14">
                <p className="text-xs font-bold tracking-[0.3em] uppercase mb-3" style={{ color: ORANGE }}>Related Reading</p>
                <h2 className="text-2xl font-semibold text-white mb-8">
                  {sameCategory.length > 0 ? `More on ${post.category}` : "More Articles"}
                </h2>
                <div className="grid md:grid-cols-2 gap-5">
                  {related.map(rp => (
                    <a key={rp.slug} href={`/resources/blog/${rp.slug}`}
                      className="block rounded-xl p-7 bg-white/5 hover:bg-white/10 transition-colors group border border-white/10">
                      <p className="text-xs font-bold tracking-[0.2em] uppercase mb-2" style={{ color: ORANGE }}>{rp.category}</p>
                      <h3 className="text-base font-semibold text-white mb-2 leading-snug group-hover:underline">{rp.title}</h3>
                      <p className="text-sm text-white/50 leading-relaxed line-clamp-2 mb-4">{rp.excerpt}</p>
                      <span className="flex items-center gap-1 text-xs font-semibold" style={{ color: ORANGE }}>
                        READ <ArrowRight size={12} />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ── CTA ── */}
          <section style={{ background: DARK }}>
            <div className="max-w-5xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <p className="text-white font-semibold text-xl mb-1">Need support for your family?</p>
                <p className="text-white/55 text-sm">Our team is here to help you navigate serious mental illness — with expert care and compassion.</p>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
                  className="px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }}>
                  GET SUPPORT
                </a>
                <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-wide transition-opacity hover:opacity-80"
                  style={{ color: ORANGE }}>BOOK A CALL &rsaquo;</a>
              </div>
            </div>
          </section>
        </>
      )}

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
