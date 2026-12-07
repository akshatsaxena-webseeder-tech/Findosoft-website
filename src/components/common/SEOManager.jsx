import { useEffect } from "react";
import { useLocation } from "react-router";

import {
  SITE_URL,
  SEO_CONFIG,
  DEFAULT_SEO,
} from "../../config/seoConfig";

// ==========================================
// CREATE OR UPDATE META TAG
// ==========================================

function updateMetaTag(attribute, key, content) {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");

    element.setAttribute(attribute, key);

    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

// ==========================================
// CREATE OR UPDATE CANONICAL URL
// ==========================================

function updateCanonicalUrl(url) {
  let canonical = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!canonical) {
    canonical = document.createElement("link");

    canonical.setAttribute("rel", "canonical");

    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
}

// ==========================================
// SEO MANAGER
// ==========================================

function SEOManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Normalize the current URL path.

    const normalizedPath =
      pathname === "/"
        ? "/"
        : pathname.replace(/\/+$/, "");

    // Get page-specific SEO details.

    const pageSEO =
      SEO_CONFIG[normalizedPath] ||
      SEO_CONFIG["/404"] ||
      DEFAULT_SEO;

    const canonicalURL =
      `${SITE_URL}${normalizedPath === "/" ? "/" : normalizedPath}`;

    // Browser title.

    document.title = pageSEO.title;

    // Basic SEO metadata.

    updateMetaTag(
      "name",
      "description",
      pageSEO.description
    );

    updateMetaTag(
      "name",
      "robots",
      pageSEO.indexable
        ? "index, follow"
        : "noindex, follow"
    );

    // Open Graph metadata.

    updateMetaTag(
      "property",
      "og:type",
      "website"
    );

    updateMetaTag(
      "property",
      "og:site_name",
      "findoSoft"
    );

    updateMetaTag(
      "property",
      "og:title",
      pageSEO.title
    );

    updateMetaTag(
      "property",
      "og:description",
      pageSEO.description
    );

    updateMetaTag(
      "property",
      "og:url",
      canonicalURL
    );

    // Twitter metadata.

    updateMetaTag(
      "name",
      "twitter:card",
      "summary"
    );

    updateMetaTag(
      "name",
      "twitter:title",
      pageSEO.title
    );

    updateMetaTag(
      "name",
      "twitter:description",
      pageSEO.description
    );

    // Canonical link.

    updateCanonicalUrl(canonicalURL);

  }, [pathname]);

  return null;
}

export default SEOManager;