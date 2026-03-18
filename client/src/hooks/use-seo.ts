import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
}

const DEFAULT_OG_IMAGE = "https://doromind.com/icon-512.png";
const SITE_BASE = "https://doromind.com";

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setLinkTag(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}

export function useSEO({
  title,
  description,
  canonical,
  ogTitle,
  ogDescription,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
}: SEOProps) {
  useEffect(() => {
    document.title = title;

    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[name="robots"]', "name", "robots", "index, follow");

    setMetaTag('meta[property="og:title"]', "property", "og:title", ogTitle ?? title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", ogDescription ?? description);
    setMetaTag('meta[property="og:type"]', "property", "og:type", ogType);
    setMetaTag('meta[property="og:image"]', "property", "og:image", ogImage);
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "Doro Mind");
    setMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_US");

    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", ogTitle ?? title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", ogDescription ?? description);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", ogImage);

    const resolvedCanonical = canonical ?? (SITE_BASE + window.location.pathname);
    setMetaTag('meta[property="og:url"]', "property", "og:url", resolvedCanonical);
    setLinkTag("canonical", resolvedCanonical);
  }, [title, description, canonical, ogTitle, ogDescription, ogImage, ogType]);
}
