import { useState } from "react";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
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
    description: "Insights, education, and guidance on serious mental illness, psychosis, schizophrenia, Clozapine treatment, and family caregiving, from the Doro Mind clinical team.",
    canonical: "https://doromind.com/resources/blog",
    ogTitle: "Doro Mind Blog",
    ogDescription: "Expert insights on serious mental illness, recovery, Clozapine, and family caregiving.",
  });

  const [activeCategory, setActiveCategory] = useState("All");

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
            Insights, guidance, and education on serious mental illness, for families, caregivers, and anyone who wants to understand recovery better.
          </p>
        </div>
      </section>

      {/* ── CATEGORY FILTER (fixed) ── */}
      <div className="fixed top-16 left-0 right-0 z-40" style={{ background: DARK2 }}>
        <div className="max-w-5xl mx-auto px-6 py-4 flex flex-wrap gap-2">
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
      </div>
      {/* spacer so content doesn't hide behind fixed bar */}
      <div className="h-14" />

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
            GET STARTED
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
