// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.babesthedj.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.babesthedj.com/","title_tag":"NYC DJ & Queer DJ, Private Events DJ | BABES The DJ","meta_description":"NYC DJ and queer DJ for nightlife, weddings, private events and corporate events. Fun DJ services, dance music DJ and music for events NYC by BABES The DJ."},{"page_url":"https://www.babesthedj.com/single-project","title_tag":"Drag queen DJ, Camp comedy host, Event host | BABES","meta_description":"Drag queen DJ and funny drag queen performer in NYC. Book a camp comedy host, drag queen host and event host for queer dance parties, weddings and private events."}],"keywords":["NYC DJ","Drag queen DJ","Private events DJ","Wedding DJ NYC","Nightlife DJ","Corporate events DJ","Queer dance party NYC","Music for events NYC","Fun DJ services","Camp comedy host","Drag Queen Host","Event Host","Nightlife producer","Queer DJ","Gay DJ","Classic Drag Queen performer","Funny drag queen performer","House music DJ","Gay wedding DJ","Dance music DJ","Throwbacks music dj"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.babesthedj.com/#service",
  "name": "BABES The DJ",
  "url": "https://www.babesthedj.com/",
  "description": "BABES The DJ (Jason Vieira) is a queer DJ, drag queen and nightlife staple based in Brooklyn, offering DJ and hosting services for private events, nightlife, weddings, and corporate & media events, with optional drag add-on performances.",
  "image": [
    "https://static.wixstatic.com/media/a9f6c4_d2b6911b0c52453990dc185b87dff060~mv2.png/v1/fill/w_181,h_181,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/a9f6c4_d2b6911b0c52453990dc185b87dff060~mv2.png",
    "https://static.wixstatic.com/media/a9f6c4_27e16c0d41e447439ed162f5ac4d7ace~mv2.jpg/v1/fill/w_147,h_168,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/a9f6c4_27e16c0d41e447439ed162f5ac4d7ace~mv2.jpg"
  ],
  "provider": {
    "@type": "Person",
    "name": "BABES The DJ",
    "alternateName": "Jason Vieira",
    "description": "BABES The DJ (Jason Vieira) is an all-genre queer DJ and drag queen, active in nightlife since 2012, producing and DJing immersive queer dance parties, weddings, art shows and corporate events around the NYC tri-state area.",
    "sameAs": [
      "https://www.instagram.com/dietzhuzh",
      "https://www.instagram.com/dds.dirtydisco",
      "https://www.instagram.com/mon.amie.events"
    ]
  },
  "areaServed": {
    "@type": "City",
    "name": "New York City"
  },
  "serviceType": "DJ services for private events, nightlife, weddings, corporate & media events, with optional drag performance add-ons.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "BABES The DJ Services",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Private Events DJ",
        "description": "Working closely with clients to deliver exactly the energy, vibe and production they want for any private event."
      },
      {
        "@type": "Offer",
        "name": "Nightlife DJ",
        "description": "DJ and producer for NYC nightlife parties, from raves to drag brunch, bringing camp or serious vibes as needed."
      },
      {
        "@type": "Offer",
        "name": "Wedding DJ",
        "description": "Professional, seamless soundtrack and hosting for weddings, creating a timeless 'love party' with engaging dance and memories."
      },
      {
        "@type": "Offer",
        "name": "Corporate & Media DJ",
        "description": "DJ services for fashion shows, corporate promotions and media events, providing a reliable and unforgettable soundtrack."
      },
      {
        "@type": "Offer",
        "name": "Drag Add-On",
        "description": "Drag queen hosting and performance add-on, including witty, camp comedy and iconic drag performances."
      }
    ]
  },
  "brand": {
    "@type": "Brand",
    "name": "BABES The DJ"
  },
  "knowsAbout": [
    "queer DJ",
    "drag queen host",
    "nightlife events",
    "raves",
    "drag brunch",
    "wedding DJ",
    "corporate events DJ",
    "fashion show DJ",
    "vocal dance",
    "disco",
    "house",
    "techno",
    "Latin and international dance music",
    "pop",
    "funk",
    "R&B"
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
