import { useEffect } from "react";
import pages from "@/seo-pages.json";

const Seo = ({ page = "/" }) => {
  useEffect(() => {
    const { title, description } = pages[page];
    const origin = document.querySelector('meta[name="sk-site-origin"]')?.content;
    document.title = title;

    function set(selector, property, key, value) {
      if (!value) {
        document.head.querySelector(selector)?.remove();
        return;
      }
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement(property === "rel" ? "link" : "meta");
        element.setAttribute(property, key);
        document.head.append(element);
      }
      element.setAttribute(property === "rel" ? "href" : "content", value);
    }

    const canonical = origin && page !== "/404" ? new URL(page, origin).href : null;
    set('meta[name="description"]', "name", "description", description);
    set('meta[name="robots"]', "name", "robots", origin && page !== "/404" ? "index, follow, max-image-preview:large" : "noindex, nofollow");
    set('meta[property="og:title"]', "property", "og:title", title);
    set('meta[property="og:description"]', "property", "og:description", description);
    set('meta[name="twitter:title"]', "name", "twitter:title", title);
    set('meta[name="twitter:description"]', "name", "twitter:description", description);
    set('link[rel="canonical"]', "rel", "canonical", canonical);
    set('meta[property="og:url"]', "property", "og:url", canonical);
  }, [page]);
  return null;
};

export default Seo;
