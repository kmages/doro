import { useState } from "react";
import { useParams } from "wouter";
import SiteHeader, { navLinks } from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import doroLogo from "@assets/Doro-Mind-Logo-256_1773696261328.png";
import { MapPin, Phone, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { useSEO } from "@/hooks/use-seo";
import { BLOG_POSTS, getPostBySlug } from "@/data/blog-posts";

const DARK = "#252E29";
const DARK2 = "#2A3730";
const MID = "#3D5245";
const ORANGE = "#F09343";
const CREAM = "#FCFCF4";
const OLIVE = "#566B5E";

export default function BlogPost() {
  const params = useParams<{ slug: string }>();
  const post = getPostBySlug(params.slug ?? "");

  useSEO({
    title: post ? `${post.title} | Doro Mind Blog` : "Post Not Found | Doro Mind Blog",
    description: post ? post.excerpt : "This article could not be found.",
    canonical: `https://doromind.com/resources/blog/${params.slug ?? ""}`,
    ogTitle: post ? post.title : "Doro Mind Blog",
    ogDescription: post ? post.excerpt : "",
    ogType: "article",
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

      <SiteHeader />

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
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                <p className="text-white/55 text-sm">Our team is here to help you navigate serious mental illness, with expert care and compassion.</p>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <a href="https://app.doromind.com/start" target="_blank" rel="noopener noreferrer"
                  className="px-8 py-3 rounded text-white font-semibold text-sm transition-opacity hover:opacity-90"
                  style={{ background: ORANGE }}>
                  GET STARTED
                </a>
                <a href="https://go.doromind.com/welcome-call" target="_blank" rel="noopener noreferrer"
                  className="text-xs font-semibold tracking-wide transition-opacity hover:opacity-80"
                  style={{ color: ORANGE }}>BOOK A CALL &rsaquo;</a>
              </div>
            </div>
          </section>
        </>
      )}

      <SiteFooter />
    </div>
  );
}
