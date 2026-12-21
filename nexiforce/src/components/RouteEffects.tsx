import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { absoluteUrl, getPageMeta } from "../lib/pageMeta";

const setAttribute = (selector: string, attribute: string, value: string) =>
  document.head.querySelector(selector)?.setAttribute(attribute, value);

/**
 * What a full page load would normally do, for client-side navigation:
 * update the document head, scroll to the top or to the #target, and move
 * focus so keyboard and screen reader users start at the new content.
 * The first page load already has all of this in its HTML.
 */
export default function RouteEffects() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    const isNavigation = previousPath.current !== null && previousPath.current !== pathname;
    previousPath.current = pathname;

    const meta = getPageMeta(pathname);
    const url = absoluteUrl(meta.canonical ?? pathname);
    document.title = meta.title;
    setAttribute('meta[name="description"]', "content", meta.description);
    setAttribute('meta[name="robots"]', "content", meta.canonical ? "index, follow" : "noindex");
    setAttribute('link[rel="canonical"]', "href", url);
    setAttribute('meta[property="og:url"]', "content", url);
    for (const key of ['property="og:title"', 'name="twitter:title"']) setAttribute(`meta[${key}]`, "content", meta.title);
    for (const key of ['property="og:description"', 'name="twitter:description"'])
      setAttribute(`meta[${key}]`, "content", meta.description);

    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
    } else if (isNavigation) {
      window.scrollTo(0, 0);
    }
    if (isNavigation) document.getElementById("main")?.focus({ preventScroll: true });
  }, [pathname, hash]);

  return null;
}
