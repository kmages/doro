import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogType?: string;
}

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

export function useSEO({ title, description, canonical, ogTitle, ogDescription, ogType = "website" }: SEOProps) {
  useEffect(() => {
    document.title = title;
    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[property="og:title"]', "property", "og:title", ogTitle ?? title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", ogDescription ?? description);
    setMetaTag('meta[property="og:type"]', "property", "og:type", ogType);
    if (canonical) {
      setMetaTag('meta[property="og:url"]', "property", "og:url", canonical);
      setLinkTag("canonical", canonical);
    }
  }, [title, description, canonical, ogTitle, ogDescription, ogType]);
}
