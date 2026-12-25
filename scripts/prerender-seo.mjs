import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WITHIN_CITY_LOCALITIES } from "../src/data/withinCityLocalities.js";
import { INTERCITY_ROUTES } from "../src/data/intercityRoutes.js";
import { HYDERABAD_TO_BANGALORE_ROUTES } from "../src/data/hyderabadToBangaloreRoutes.js";
import { PATNA_TO_BANGALORE_ROUTES } from "../src/data/patnaToBangaloreRoutes.js";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../src/data/originToBangaloreCorridors.js";
import { SERVICE_PAGES_CATALOG } from "../src/data/servicePagesCatalog.js";
import { BANGALORE_100KM_LOCALITIES } from "../src/data/bangalore100kmLocalities.js";
import { INDIA_CITIES_CATALOG } from "../src/data/indiaCitiesCatalog.js";
import { ALL_INDIA_SEO_HUBS, CITY_SEO_HUBS, STATE_SEO_HUBS } from "../src/data/citySeoHubs.js";
import { PAN_INDIA_CORRIDORS } from "../src/data/panIndiaCorridors.js";
import {
  generateCityHubSeoPayload,
  generateLocationSeoPayload,
  generatePanIndiaCorridorSeoPayload,
  generateRouteSeoPayload,
  generateServiceSeoPayload,
} from "../src/utils/programmaticSeoEngine.js";
import {
  generateCoreSitemapXml,
  generateIndiaHubsSitemapXml,
  generateLocationsSitemapXml,
  generateMasterSitemapXml,
  generateRoutesSitemapXml,
  generateServicesSitemapXml,
  getCanonicalLocationsForSitemap,
  getCanonicalRoutesForSitemap,
} from "../src/utils/sitemapGenerator.js";
import {
  PACKYATRA_ORGANIZATION_SCHEMA,
  PACKYATRA_SOCIAL_SAME_AS,
  PACKYATRA_WEBSITE_SCHEMA,
} from "../src/utils/organizationSchema.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SITE_ORIGIN = "https://packyatra.com";

const escapeHtmlAttr = (val) =>
  String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const escapeHtmlText = (val) =>
  String(val || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const safeJsonLdString = (data) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const formatInr = (val) => `₹${Number(val).toLocaleString("en-IN")}`;

const buildServiceJsonLd = ({
  title,
  description,
  canonicalUrl,
  originName,
  originRegion,
  destinationName = "Bangalore",
  destinationRegion = "Karnataka",
  basePrice,
  breadcrumbs = [],
  faqs = [],
}) => ({
  "@context": "https://schema.org",
  "@graph": [
    PACKYATRA_ORGANIZATION_SCHEMA,
    PACKYATRA_WEBSITE_SCHEMA,
    {
      "@type": "Service",
      "@id": `${canonicalUrl}#service`,
      name: title,
      serviceType: "Packers and Movers Relocation Service",
      description,
      url: canonicalUrl,
      provider: {
        "@type": "MovingCompany",
        name: "PackYatra Relocation Pvt. Ltd.",
        url: `${SITE_ORIGIN}/`,
        telephone: "08047291107",
        email: "info@packyatra.com",
        parentOrganization: { "@id": `${SITE_ORIGIN}/#organization` },
        sameAs: PACKYATRA_SOCIAL_SAME_AS,
        address: {
          "@type": "PostalAddress",
          streetAddress: "122, 4th Main, 1st Stage, 1st Phase, West of Chord Road, Manjunath Nagar",
          addressLocality: "Bengaluru",
          addressRegion: "Karnataka",
          postalCode: "560010",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 12.9982,
          longitude: 77.553,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        areaServed: "India",
      },
      areaServed: [
        { "@type": "Place", name: `${originName}, ${originRegion}` },
        { "@type": "Place", name: `${destinationName}, ${destinationRegion}` },
      ],
      ...(basePrice
        ? {
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(basePrice),
              availability: "https://schema.org/InStock",
              url: canonicalUrl,
            },
          }
        : {}),
    },
    ...(breadcrumbs.length > 0
      ? [
          {
            "@type": "BreadcrumbList",
            "@id": `${canonicalUrl}#breadcrumb`,
            itemListElement: breadcrumbs.map((c, idx) => ({
              "@type": "ListItem",
              position: idx + 1,
              name: c.name,
              item: c.path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${c.path}`,
            })),
          },
        ]
      : []),
    ...(faqs.length > 0
      ? [
          {
            "@type": "FAQPage",
            "@id": `${canonicalUrl}#faq`,
            mainEntity: faqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          },
        ]
      : []),
  ],
});

const SSR_SHELL_STYLE = `<style id="py-ssr-style">
.py-ssr-shell{width:100%;margin:0;padding:72px 0 48px;font-family:"Public Sans",system-ui,-apple-system,sans-serif;color:#0f172a;background:#f8fafc;line-height:1.6}
.py-ssr-topbar{position:fixed;top:0;left:0;right:0;height:72px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 20px;background:#ffffff;border-bottom:1px solid #e2e8f0;z-index:1001;box-sizing:border-box}
.py-ssr-brand{font-weight:900;font-size:20px;letter-spacing:-.03em;color:#0a192f;text-decoration:none}
.py-ssr-brand span{color:#1d4ed8}
.py-ssr-top-actions{display:flex;align-items:center;gap:14px;flex-wrap:wrap;font-size:13.5px;font-weight:600}
.py-ssr-top-actions a{color:#334155;text-decoration:none}
.py-ssr-top-actions .py-ssr-call{background:#0045e6;color:#fff;padding:7px 14px;border-radius:8px}
@media(max-width:1080px){.py-ssr-top-actions a:not(.py-ssr-call){display:none}}
.py-ssr-hero{position:relative;width:100%;min-height:320px;padding:44px 24px 86px;background:#070d18;color:#fff;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;overflow:hidden;box-sizing:border-box}
@media(max-width:640px){.py-ssr-hero{min-height:270px;padding:36px 16px 76px}}
.py-ssr-hero-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 42%;z-index:0}
.py-ssr-hero-scrim{position:absolute;inset:0;background:linear-gradient(180deg,rgba(7,13,24,.72) 0%,rgba(7,13,24,.56) 52%,rgba(7,13,24,.86) 100%);z-index:1}
.py-ssr-hero-copy{position:relative;z-index:2;max-width:820px;margin:0 auto}
.py-ssr-hero h1{font-size:clamp(2rem,3.6vw,3rem);font-weight:800;line-height:1.12;margin:0 auto 10px;color:#fff;max-width:820px}
.py-ssr-hero p{margin:0 auto;color:#e2e8f0;font-size:15.5px;max-width:650px}
.py-ssr-body{max-width:1220px;margin:0 auto;padding:24px 24px 0}
.py-ssr-bc ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0 0 12px;padding:0;font-size:13px;color:#cbd5e1;justify-content:center}
.py-ssr-bc li+li::before{content:"/";margin-right:6px;color:#94a3b8}
.py-ssr-bc a{color:#93c5fd;text-decoration:none}
.py-ssr-highlights ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;list-style:none;margin:0 0 24px;padding:0}
.py-ssr-highlights li{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:14px 16px;font-size:14px;font-weight:600;color:#1e293b}
.py-ssr-sec{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:20px 22px;margin-bottom:18px}
.py-ssr-sec h2{font-size:19px;font-weight:800;margin:0 0 8px;color:#0f172a}
.py-ssr-sec p{margin:0 0 8px;color:#334155;font-size:14.5px}
.py-ssr-sec dl{margin:0}
.py-ssr-sec dt{font-weight:700;color:#0f172a;margin-top:12px}
.py-ssr-sec dd{margin:4px 0 0;color:#475569;font-size:14px}
.py-ssr-links ul{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:10px 0 0;padding:0}
.py-ssr-links a{display:inline-block;padding:6px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;color:#1d4ed8;text-decoration:none;font-size:13px;font-weight:600}
</style>`;

const getHeroAssetInfo = () => {
  const assetsDir = path.join(DIST_DIR, "assets");
  if (!fs.existsSync(assetsDir)) return { desktopSrc: "", mobileSrc: "", preloadTag: "" };
  const files = fs.readdirSync(assetsDir);
  const mobileAsset = files.find((f) => /^packyatra_hero_banner_mobile-.*\.webp$/i.test(f));
  const desktopAsset = files.find((f) => /^packyatra_hero_banner_branded_.*\.webp$/i.test(f));
  const desktopSrc = desktopAsset ? `/assets/${desktopAsset}` : "";
  const mobileSrc = mobileAsset ? `/assets/${mobileAsset}` : "";
  let preloadTag = "";
  if (mobileSrc && desktopSrc) {
    preloadTag = `<link rel="preload" as="image" href="${desktopSrc}" imagesrcset="${mobileSrc} 768w, ${desktopSrc} 1120w" imagesizes="100vw" fetchpriority="high" />`;
  } else if (desktopSrc) {
    preloadTag = `<link rel="preload" as="image" href="${desktopSrc}" fetchpriority="high" />`;
  }
  return { desktopSrc, mobileSrc, preloadTag };
};

const buildSsrBodyHtml = ({
  h1,
  description,
  breadcrumbs = [],
  highlights = [],
  sections = [],
  faqs = [],
  links = [],
  heroAssets = null,
}) => {
  const topBarHtml = `<header class="py-ssr-topbar"><a class="py-ssr-brand" href="/">PACK<span>YATRA</span></a><nav class="py-ssr-top-actions" aria-label="Quick Navigation"><a href="/within-city">Within City</a><a href="/car-shifting">Car Shifting</a><a href="/household-shifting">Household Shifting</a><a href="/packers-and-movers-charges-india">Shifting Charges</a><a class="py-ssr-call" href="tel:08047291107">Call 08047291107</a></nav></header>`;

  const breadcrumbHtml =
    breadcrumbs.length > 0
      ? `<nav class="py-ssr-bc" aria-label="Breadcrumb"><ol>${breadcrumbs
          .map(
            (b) =>
              `<li><a href="${escapeHtmlAttr(b.path)}">${escapeHtmlText(b.name)}</a></li>`
          )
          .join("")}</ol></nav>`
      : "";

  const heroImgHtml =
    heroAssets && heroAssets.desktopSrc
      ? `<img src="${escapeHtmlAttr(heroAssets.desktopSrc)}"${
          heroAssets.mobileSrc
            ? ` srcset="${escapeHtmlAttr(heroAssets.mobileSrc)} 768w, ${escapeHtmlAttr(heroAssets.desktopSrc)} 1120w" sizes="100vw"`
            : ""
        } width="1120" height="625" fetchpriority="high" decoding="async" alt="PackYatra verified packers and movers crew" class="py-ssr-hero-img" />`
      : "";

  const highlightsHtml =
    highlights.length > 0
      ? `<section class="py-ssr-highlights" aria-label="Relocation Summary"><ul>${highlights
          .map((item) => `<li>${escapeHtmlText(item)}</li>`)
          .join("")}</ul></section>`
      : "";

  const sectionsHtml = sections
    .map(
      (sec) =>
        `<section class="py-ssr-sec"><h2>${escapeHtmlText(sec.heading)}</h2>${(sec.paragraphs || [])
          .map((p) => `<p>${escapeHtmlText(p)}</p>`)
          .join("")}</section>`
    )
    .join("");

  const faqHtml =
    faqs.length > 0
      ? `<section class="py-ssr-sec" aria-label="Frequently Asked Questions"><h2>Frequently Asked Questions</h2><dl>${faqs
          .map(
            (f) =>
              `<dt>${escapeHtmlText(f.q)}</dt><dd>${escapeHtmlText(f.a)}</dd>`
          )
          .join("")}</dl></section>`
      : "";

  const dedupedLinks = [];
  const seenLinkPaths = new Set();
  for (const l of links || []) {
    if (!l?.path || seenLinkPaths.has(l.path)) continue;
    seenLinkPaths.add(l.path);
    dedupedLinks.push(l);
  }

  const linksHtml =
    dedupedLinks.length > 0
      ? `<nav class="py-ssr-sec py-ssr-links" aria-label="Related Relocation Pages"><h2>Explore Relocation Routes &amp; Services</h2><ul>${dedupedLinks
          .map(
            (l) =>
              `<li><a href="${escapeHtmlAttr(l.path)}">${escapeHtmlText(l.label)}</a></li>`
          )
          .join("")}</ul></nav>`
      : "";

  return `<main class="py-ssr-shell">${topBarHtml}<article><div class="py-ssr-hero">${heroImgHtml}<div class="py-ssr-hero-scrim" aria-hidden="true"></div><div class="py-ssr-hero-copy">${breadcrumbHtml}<h1>${escapeHtmlText(
    h1
  )}</h1><p>${escapeHtmlText(description)}</p></div></div><div class="py-ssr-body">${highlightsHtml}${sectionsHtml}${faqHtml}${linksHtml}</div></article></main>`;
};

const collectRoutes = () => {
  const routes = new Map();
  const add = (route) => {
    const cleanPath = route.path.startsWith("/") ? route.path : `/${route.path}`;
    if (cleanPath === "/" || routes.has(cleanPath)) return;
    routes.set(cleanPath, {
      ...route,
      path: cleanPath,
      canonicalPath: route.canonicalPath || cleanPath,
      noIndex: Boolean(route.noIndex),
    });
  };

  const coreLinks = [
    { label: "Within-City Packers and Movers Bangalore", path: "/within-city" },
    { label: "Household Shifting", path: "/household-shifting" },
    { label: "Local Shifting", path: "/local-shifting" },
    { label: "Domestic Relocation", path: "/domestic-relocation" },
    { label: "Office Relocation", path: "/office-relocation" },
    { label: "Car Shifting Services", path: "/car-shifting" },
    { label: "Car Transport", path: "/car-transport" },
    { label: "Bike Transport", path: "/bike-transport" },
    { label: "India Shifting Charges", path: "/packers-and-movers-charges-india" },
    { label: "Contact PackYatra", path: "/contact" },
  ];

  // 1. Static core pages
  [
    {
      path: "/about",
      h1: "About PackYatra Relocation Pvt. Ltd.",
      title: "About PackYatra – Verified Packers and Movers in India",
      description:
        "Learn about PackYatra's licensed fleet, 5-layer packing standards, transit insurance coverage, and pan-India relocation network across 50+ cities.",
      keywords:
        "about packyatra, packyatra relocation, packers and movers company india, trusted movers bangalore",
      highlights: [
        "Licensed closed-container fleet & background-verified in-house crews",
        "5-ply corrugated boxes, bubble wrap, foam sheets & wooden crating",
        "IBA-compliant GST invoicing & live GPS tracking across 550+ Indian cities",
      ],
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          PACKYATRA_ORGANIZATION_SCHEMA,
          PACKYATRA_WEBSITE_SCHEMA,
          {
            "@type": "AboutPage",
            "@id": `${SITE_ORIGIN}/about#webpage`,
            name: "About PackYatra",
            url: `${SITE_ORIGIN}/about`,
            about: { "@id": `${SITE_ORIGIN}/#organization` },
            isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
          },
        ],
      },
    },
    {
      path: "/contact",
      h1: "Contact PackYatra Dispatch & Relocation Support",
      title: "Contact PackYatra – 24/7 Moving Support & Dispatch Desk",
      description:
        "Reach PackYatra for instant relocation quotes, on-site video surveys, shipment tracking support, or corporate moving inquiries across Bangalore & India.",
      keywords:
        "contact packyatra, packers and movers phone number bangalore, packyatra customer support, moving quote inquiry",
      highlights: [
        "24/7 Dispatch Desk: 08047291107",
        "Direct Support Line: +91-90715-35535",
        "Email Support: support@packyatra.com",
        "Same-day local dispatch across Bengaluru & nationwide intercity support",
      ],
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          PACKYATRA_ORGANIZATION_SCHEMA,
          PACKYATRA_WEBSITE_SCHEMA,
          {
            "@type": "ContactPage",
            "@id": `${SITE_ORIGIN}/contact#webpage`,
            name: "Contact PackYatra",
            url: `${SITE_ORIGIN}/contact`,
            mainEntity: { "@id": `${SITE_ORIGIN}/#organization` },
            isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
          },
        ],
      },
    },
    {
      path: "/faq",
      h1: "Packers and Movers Frequently Asked Questions",
      title: "Moving & Shifting FAQs – Pricing, Insurance & Transit | PackYatra",
      description:
        "Find answers to common packers and movers questions on shifting charges, transit insurance, 5-layer packing materials, live GPS tracking, and rescheduling.",
      keywords:
        "packers and movers faq, shifting charges questions, transit insurance packers and movers, packyatra faq",
      faqs: [
        {
          q: "How are PackYatra shifting charges calculated?",
          a: "Pricing is calculated transparently using household volume in cubic feet (CFT), transit distance, floor/lift access, and selected packing grade.",
        },
        {
          q: "Do you provide GST bills and transit insurance?",
          a: "Yes. PackYatra issues official GST invoices accepted for corporate reimbursement along with comprehensive all-risk transit insurance options.",
        },
      ],
    },
    {
      path: "/booking",
      h1: "Book Packers and Movers Online – Inventory & Quote",
      title: "Book Packers & Movers Online – Inventory & Quote | PackYatra",
      description:
        "Select household inventory items, choose multi-layer packing grades, and book verified PackYatra shifting crews online with instant transparent pricing.",
      keywords:
        "book packers and movers online, moving inventory calculator, house shifting booking packyatra",
      highlights: [
        "Itemized household & office inventory selector",
        "Instant volume (CFT) calculation and multi-layer packing tier selection",
        "Zero hidden fees & flexible move-date scheduling",
      ],
    },
    {
      path: "/sitemap",
      h1: "PackYatra Directory – All Routes, Localities & Services",
      title: "HTML & XML Sitemap – All Locations & Routes | PackYatra",
      description:
        "Browse PackYatra relocation routes, Bangalore within-city localities, intercity hubs, quote calculators, and customer support pages.",
      keywords:
        "packyatra sitemap, all locations packers and movers, bangalore within city routes, intercity shifting directory",
      links: [
        ...coreLinks,
        { label: "About PackYatra", path: "/about" },
        { label: "Moving & Shifting FAQ", path: "/faq" },
        { label: "Hyderabad to Bangalore Hub", path: "/hyderabad-to-bangalore" },
        { label: "Patna to Bangalore Hub", path: "/patna-to-bangalore" },
        ...SERVICE_PAGES_CATALOG.map((s) => ({
          label: s.name,
          path: `/${s.slug}`,
        })),
        ...WITHIN_CITY_LOCALITIES.map((l) => ({
          label: l.title || `Packers and Movers in ${l.name}`,
          path: `/within-city/${l.slug}`,
        })),
        ...INTERCITY_ROUTES.map((r) => ({
          label: r.title,
          path: `/${r.slug}`,
        })),
        ...HYDERABAD_TO_BANGALORE_ROUTES.map((r) => ({
          label: r.title,
          path: `/${r.slug}`,
        })),
        ...PATNA_TO_BANGALORE_ROUTES.map((r) => ({
          label: r.title,
          path: `/${r.slug}`,
        })),
        ...ORIGIN_TO_BANGALORE_CORRIDORS.flatMap((c) => [
          { label: `${c.corridorName} to Bangalore`, path: `/${c.hubSlug}` },
          ...c.routes.map((r) => ({
            label: r.title,
            path: r.canonicalPath || `/${r.slug}`,
          })),
        ]),
        ...ALL_INDIA_SEO_HUBS.map((h) => ({
          label: h.isStateHub
            ? `Packers and Movers in ${h.name}`
            : `Packers and Movers in ${h.city}, ${h.state}`,
          path: `/${h.canonicalSlug}`,
        })),
        ...getCanonicalLocationsForSitemap().map((loc) => ({
          label: `Packers and Movers in ${loc.name}`,
          path: `/${loc.seoSlug}`,
        })),
        ...getCanonicalRoutesForSitemap().map((route) => ({
          label: route.slug.replace(/-/g, " "),
          path: `/${route.slug}`,
        })),
      ],
    },
    {
      path: "/terms-and-conditions",
      h1: "PackYatra Terms & Conditions",
      title: "Terms & Conditions | PackYatra",
      description:
        "Read PackYatra terms and conditions covering quotation estimates, transit insurance, liability, scheduling, and relocation policies.",
      keywords: "packyatra terms and conditions, packers and movers terms",
    },
    {
      path: "/refund-policy",
      h1: "Cancellation & Refund Policy",
      title: "Refund & Cancellation Policy | PackYatra",
      description:
        "Review PackYatra booking cancellation windows, rescheduling rules, and refund timelines.",
      keywords: "packyatra refund policy, booking cancellation policy",
    },
    {
      path: "/privacy-policy",
      h1: "Privacy & Data Protection Policy",
      title: "Privacy Policy | PackYatra",
      description:
        "Learn how PackYatra protects your relocation, contact, and booking data.",
      keywords: "packyatra privacy policy, customer data protection",
    },
  ].forEach((p) =>
    add({
      ...p,
      ssrBody: buildSsrBodyHtml({
        h1: p.h1,
        description: p.description,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: p.h1, path: p.path },
        ],
        highlights: p.highlights || [],
        faqs: p.faqs || [],
        links: p.links || coreLinks,
      }),
    })
  );

  // 2. Within-city hub + 50 Bangalore areas
  const withinHubDesc =
    "Compare within-city packers and movers across 50 Bangalore localities from ₹2,700. Same-day 3–5 hour home, PG, flat & office shifting by PackYatra.";
  add({
    path: "/within-city",
    title: "Within-City Packers and Movers in Bangalore (50 Areas) | PackYatra",
    description: withinHubDesc,
    keywords:
      "within city packers and movers bangalore, local packers and movers bangalore, same day house shifting bangalore",
    jsonLd: buildServiceJsonLd({
      title: "Within-City Packers and Movers in Bangalore (50 Areas) | PackYatra",
      description: withinHubDesc,
      canonicalUrl: `${SITE_ORIGIN}/within-city`,
      originName: "Bengaluru",
      originRegion: "Karnataka",
      basePrice: 2700,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Within-City Bangalore", path: "/within-city" },
      ],
    }),
    ssrBody: buildSsrBodyHtml({
      h1: "Within-City Packers and Movers in Bangalore (50 Areas)",
      description: withinHubDesc,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Within-City Bangalore", path: "/within-city" },
      ],
    highlights: [
        "Starting at ₹2,700 for 1 BHK / PG shifting",
        "Same-day 2–5 hour local Bangalore door-to-door completion",
        "Covers East, South-East IT Corridor, North, West & Central Bengaluru",
      ],
      links: [
        ...WITHIN_CITY_LOCALITIES.map((l) => ({
          label: `Packers and Movers in ${l.name}`,
          path: `/within-city/${l.slug}`,
        })),
        ...getCanonicalLocationsForSitemap().map((l) => ({
          label: `Packers and Movers in ${l.name}`,
          path: `/${l.seoSlug}`,
        })),
        { label: "Packers & Movers Charges in Bangalore", path: "/packers-and-movers-bangalore-charges" },
        { label: "PG & Hostel Shifting Bangalore", path: "/pg-hostel-shifting-bangalore" },
        { label: "Mini Truck Shifting Bangalore", path: "/mini-truck-shifting-bangalore" },
        { label: "IBA Approved Movers Bangalore", path: "/iba-approved-packers-and-movers-bangalore" },
        { label: "All Locations Sitemap", path: "/sitemap" },
      ],
    }),
  });

  for (const loc of WITHIN_CITY_LOCALITIES) {
    const p = `/within-city/${loc.slug}`;
    const title = `Packers and Movers in ${loc.name}, Bangalore | PackYatra`;
    const description = `Hire packers and movers in ${loc.name} (${loc.pincode}), ${loc.zone}. Same-day house, PG & flat shifting from ${formatInr(loc.startingPrice)} with PackYatra.`;
    add({
      path: p,
      title,
      description,
      keywords: `packers and movers in ${loc.name}, ${loc.name} ${loc.pincode} house shifting, PackYatra`,
      jsonLd: buildServiceJsonLd({
        title,
        description,
        canonicalUrl: `${SITE_ORIGIN}${p}`,
        originName: loc.name,
        originRegion: "Bengaluru, Karnataka",
        basePrice: loc.startingPrice,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Within-City Bangalore", path: "/within-city" },
          { name: loc.name, path: p },
        ],
      }),
      ssrBody: buildSsrBodyHtml({
        h1: `Packers and Movers in ${loc.name}, Bangalore (${loc.pincode})`,
        description,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Within-City Bangalore", path: "/within-city" },
          { name: loc.name, path: p },
        ],
        highlights: [
          `Zone: ${loc.zone} · Dispatch Hub: ${loc.dispatchHub}`,
          `Starting Estimate: ${formatInr(loc.startingPrice)} · Transit Window: ${loc.avgTransitTime}`,
          `Property Coverage: ${loc.propertyMix}`,
        ],
        sections: [
          {
            heading: `Local Shifting & Society Relocation in ${loc.name}`,
            paragraphs: [
              `PackYatra provides verified local packers and movers in ${loc.name} (${loc.pincode}) with 5-layer packing, furniture dismantling/reassembly, and dedicated closed containers dispatched from ${loc.dispatchHub}.`,
              `Nearby corridors served same-day include ${(loc.nearbyCorridors || []).join(", ")}.`,
            ],
          },
        ],
        links: coreLinks,
      }),
    });
  }

  // 3. Intercity routes (Bangalore -> 69 cities)
  for (const route of INTERCITY_ROUTES) {
    const p = `/${route.slug}`;
    const title = `${route.title} | PackYatra`;
    const description = `Book ${route.title} (${route.distanceKm.toLocaleString("en-IN")} km, ${route.transitDays}) starting ${formatInr(route.basePrice)}. Live GPS tracking, part-load, car carrier & 5-layer packing.`;
    add({
      path: p,
      title,
      description,
      keywords: `packers and movers Bangalore to ${route.destination}, Bangalore to ${route.destination} car shifting, enclosed car carrier Bangalore to ${route.destination}, Bangalore to ${route.destination} relocation cost, PackYatra`,
      jsonLd: buildServiceJsonLd({
        title,
        description,
        canonicalUrl: `${SITE_ORIGIN}${p}`,
        originName: "Bangalore",
        originRegion: "Karnataka",
        destinationName: route.destination,
        destinationRegion: route.state,
        basePrice: route.basePrice,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: route.title, path: p },
        ],
      }),
      ssrBody: buildSsrBodyHtml({
        h1: route.title,
        description,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: route.title, path: p },
        ],
        highlights: [
          `Route Distance: ~${route.distanceKm.toLocaleString("en-IN")} km · Estimated Transit: ${route.transitDays}`,
          `Starting Price: ${formatInr(route.basePrice)} · Dedicated & Part-Load Containers`,
          `Car Carrier, Bike Crating & IBA-Compliant GST Billing Included`,
        ],
        sections: [
          {
            heading: `House, Office & Vehicle Shifting from Bangalore to ${route.destination}`,
            paragraphs: [
              `Schedule verified intercity movers from Bangalore to ${route.destination} (${route.state}) with 5-layer cushioning, live GPS vehicle tracking, and comprehensive transit insurance.`,
            ],
          },
        ],
        links: coreLinks,
      }),
    });
  }

  // 4. Hyderabad, Patna, and Corridor hubs + all corridor origin sub-routes
  const hydHubDesc =
    "Hire verified packers and movers from Hyderabad to Bangalore (575 km, 1–2 Days) starting ₹9,000 with 5-layer packing and live GPS tracking.";
  add({
    path: "/hyderabad-to-bangalore",
    title: "Packers and Movers from Hyderabad to Bangalore | PackYatra",
    description: hydHubDesc,
    keywords:
      "packers and movers hyderabad to bangalore, hyderabad to bangalore house shifting, PackYatra",
    jsonLd: buildServiceJsonLd({
      title: "Packers and Movers from Hyderabad to Bangalore | PackYatra",
      description: hydHubDesc,
      canonicalUrl: `${SITE_ORIGIN}/hyderabad-to-bangalore`,
      originName: "Hyderabad",
      originRegion: "Telangana",
      basePrice: 9000,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Hyderabad to Bangalore", path: "/hyderabad-to-bangalore" },
      ],
    }),
    ssrBody: buildSsrBodyHtml({
      h1: "Packers and Movers from Hyderabad to Bangalore",
      description: hydHubDesc,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Hyderabad to Bangalore", path: "/hyderabad-to-bangalore" },
      ],
      links: HYDERABAD_TO_BANGALORE_ROUTES.map((r) => ({
        label: r.title,
        path: `/${r.slug}`,
      })),
    }),
  });

  for (const r of HYDERABAD_TO_BANGALORE_ROUTES) {
    const p = `/${r.slug}`;
    const title = `${r.title} | PackYatra`;
    const description = `Hire verified packers and movers from ${r.originLocation}, Hyderabad (${r.pincode}) to Bangalore (${r.distanceKm} km, ${r.transitDays}) starting ${formatInr(r.basePrice)}.`;
    add({
      path: p,
      title,
      description,
      keywords: `packers and movers ${r.originLocation} to Bangalore, Hyderabad ${r.pincode} to Bangalore shifting, PackYatra`,
      jsonLd: buildServiceJsonLd({
        title,
        description,
        canonicalUrl: `${SITE_ORIGIN}${p}`,
        originName: `${r.originLocation}, Hyderabad`,
        originRegion: "Telangana",
        basePrice: r.basePrice,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Hyderabad to Bangalore", path: "/hyderabad-to-bangalore" },
          { name: r.originLocation, path: p },
        ],
      }),
      ssrBody: buildSsrBodyHtml({
        h1: r.title,
        description,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Hyderabad to Bangalore", path: "/hyderabad-to-bangalore" },
          { name: r.originLocation, path: p },
        ],
        highlights: [
          `Pickup Zone: ${r.originLocation} (${r.zone}, PIN ${r.pincode})`,
          `Distance: ${r.distanceKm} km via NH-44 · Transit: ${r.transitDays} · From ${formatInr(r.basePrice)}`,
        ],
        links: coreLinks,
      }),
    });
  }

  const patHubDesc =
    "Hire verified packers and movers from Patna to Bangalore (2,075 km, 4–6 Days) starting ₹17,500 with 5-layer packing and live GPS tracking.";
  add({
    path: "/patna-to-bangalore",
    title: "Packers and Movers from Patna to Bangalore | PackYatra",
    description: patHubDesc,
    keywords:
      "packers and movers patna to bangalore, patna to bangalore house shifting, PackYatra",
    jsonLd: buildServiceJsonLd({
      title: "Packers and Movers from Patna to Bangalore | PackYatra",
      description: patHubDesc,
      canonicalUrl: `${SITE_ORIGIN}/patna-to-bangalore`,
      originName: "Patna",
      originRegion: "Bihar",
      basePrice: 17500,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Patna to Bangalore", path: "/patna-to-bangalore" },
      ],
    }),
    ssrBody: buildSsrBodyHtml({
      h1: "Packers and Movers from Patna to Bangalore",
      description: patHubDesc,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Patna to Bangalore", path: "/patna-to-bangalore" },
      ],
      links: PATNA_TO_BANGALORE_ROUTES.map((r) => ({
        label: r.title,
        path: `/${r.slug}`,
      })),
    }),
  });

  for (const r of PATNA_TO_BANGALORE_ROUTES) {
    const p = `/${r.slug}`;
    const title = `${r.title} | PackYatra`;
    const description = `Hire verified packers and movers from ${r.originLocation}, Patna (${r.pincode}) to Bangalore (${r.distanceKm.toLocaleString("en-IN")} km, ${r.transitDays}) starting ${formatInr(r.basePrice)}.`;
    add({
      path: p,
      title,
      description,
      keywords: `packers and movers ${r.originLocation} Patna to Bangalore, Patna ${r.pincode} movers, PackYatra`,
      jsonLd: buildServiceJsonLd({
        title,
        description,
        canonicalUrl: `${SITE_ORIGIN}${p}`,
        originName: `${r.originLocation}, Patna`,
        originRegion: "Bihar",
        basePrice: r.basePrice,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Patna to Bangalore", path: "/patna-to-bangalore" },
          { name: r.originLocation, path: p },
        ],
      }),
      ssrBody: buildSsrBodyHtml({
        h1: r.title,
        description,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: "Patna to Bangalore", path: "/patna-to-bangalore" },
          { name: r.originLocation, path: p },
        ],
        highlights: [
          `Pickup Zone: ${r.originLocation} (${r.zone}, PIN ${r.pincode})`,
          `Distance: ${r.distanceKm.toLocaleString("en-IN")} km · Transit: ${r.transitDays} · From ${formatInr(r.basePrice)}`,
        ],
        links: coreLinks,
      }),
    });
  }

  for (const corridor of ORIGIN_TO_BANGALORE_CORRIDORS) {
    const hubPath = `/${corridor.hubSlug}`;
    const hubTitle = `Packers and Movers from ${corridor.corridorName} to Bangalore | PackYatra`;
    const hubDesc = `Book verified packers and movers from ${corridor.corridorName} (${corridor.state}) to Bangalore with 5-layer packing, car carrier & live GPS tracking.`;
    add({
      path: hubPath,
      title: hubTitle,
      description: hubDesc,
      keywords: `packers and movers ${corridor.corridorName} to Bangalore, ${corridor.state} to Bangalore movers, PackYatra`,
      jsonLd: buildServiceJsonLd({
        title: hubTitle,
        description: hubDesc,
        canonicalUrl: `${SITE_ORIGIN}${hubPath}`,
        originName: corridor.corridorName,
        originRegion: corridor.state,
        basePrice: corridor.defaultBasePrice,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: `${corridor.corridorName} to Bangalore`, path: hubPath },
        ],
      }),
      ssrBody: buildSsrBodyHtml({
        h1: `Packers and Movers from ${corridor.corridorName} to Bangalore`,
        description: hubDesc,
        breadcrumbs: [
          { name: "Home", path: "/" },
          { name: `${corridor.corridorName} to Bangalore`, path: hubPath },
        ],
        highlights: [
          `Highway Corridor: ${corridor.highwayLabel} via ${corridor.waypoints}`,
          `Estimated Transit: ${corridor.defaultTransitDays} · Starting ${formatInr(corridor.defaultBasePrice)}`,
        ],
        links: corridor.routes.map((r) => ({
          label: r.title,
          path: r.canonicalPath || `/${r.slug}`,
        })),
      }),
    });

    for (const r of corridor.routes) {
      const rp = `/${r.slug}`;
      const rCanonicalPath = r.canonicalPath || rp;
      const rTitle = `${r.title} | PackYatra`;
      const rDesc = `Book verified packers and movers from ${r.name}, ${corridor.displayOrigin} to Bangalore (${r.distanceKm.toLocaleString("en-IN")} km, ${r.transitDays}) starting ${formatInr(r.basePrice)}. GPS tracking, part-load, car carrier & 5-layer packing.`;
      add({
        path: rp,
        canonicalPath: rCanonicalPath,
        title: rTitle,
        description: rDesc,
        keywords: `packers and movers ${r.name} to Bangalore, ${r.pincode} movers, PackYatra`,
        jsonLd: buildServiceJsonLd({
          title: rTitle,
          description: rDesc,
          canonicalUrl: `${SITE_ORIGIN}${rCanonicalPath}`,
          originName: `${r.name}, ${corridor.displayOrigin}`,
          originRegion: corridor.state,
          basePrice: r.basePrice,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: `${corridor.corridorName} to Bangalore`, path: hubPath },
            { name: r.name, path: rCanonicalPath },
          ],
        }),
        ssrBody: buildSsrBodyHtml({
          h1: r.title,
          description: rDesc,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: `${corridor.corridorName} to Bangalore`, path: hubPath },
            { name: r.name, path: rp },
          ],
          highlights: [
            `Zone: ${r.zone} · PIN ${r.pincode} · Highway: ${corridor.highwayLabel}`,
            `Distance: ${r.distanceKm.toLocaleString("en-IN")} km · Transit: ${r.transitDays} · From ${formatInr(r.basePrice)}`,
          ],
          links: coreLinks,
        }),
      });
    }
  }

  // 5. Core Service SEO Pages
  for (const srv of SERVICE_PAGES_CATALOG) {
    const payload = generateServiceSeoPayload(srv.slug);
    if (payload) {
      add({
        path: payload.slug,
        canonicalPath: payload.canonicalPath,
        noIndex: payload.noIndex,
        title: payload.seoTitle,
        description: payload.metaDescription,
        keywords: payload.keywords.join(", "),
        jsonLd: payload.schema,
        ssrBody: buildSsrBodyHtml({
          h1: payload.h1,
          description: payload.metaDescription,
          breadcrumbs: payload.breadcrumbs,
          highlights: payload.pricingTable.map(
            (r) => `${r.moveType}: ${r.range} (${r.localOrTransit})`
          ),
          sections: payload.sections.slice(0, 6),
          faqs: payload.faq.slice(0, 6),
          links: payload.internalLinks,
        }),
      });
    }
  }

  // 5b. Dedicated Major City, State & District Packers and Movers Hubs (Pan-India)
  for (const hub of ALL_INDIA_SEO_HUBS) {
    const slugsToRender = [hub.canonicalSlug, ...(hub.aliasSlugs || [])];
    for (const targetSlug of slugsToRender) {
      const payload = generateCityHubSeoPayload(targetSlug);
      if (payload) {
        add({
          path: payload.slug,
          canonicalPath: payload.canonicalPath,
          noIndex: false,
          title: payload.seoTitle,
          description: payload.metaDescription,
          keywords: payload.keywords.join(", "),
          jsonLd: payload.schema,
          ssrBody: buildSsrBodyHtml({
            h1: payload.h1,
            description: payload.metaDescription,
            breadcrumbs: payload.breadcrumbs,
            highlights: payload.pricingTable.map(
              (r) => `${r.moveType}: ${r.range} (${r.localOrTransit})`
            ),
            sections: payload.sections.slice(0, 6),
            faqs: payload.faq.slice(0, 6),
            links: payload.internalLinks,
          }),
        });
      }
    }
  }

  // 6. All Bangalore 100km localities (overlaps keep canonical -> /within-city/<slug>)
  for (const loc of BANGALORE_100KM_LOCALITIES) {
    const payload = generateLocationSeoPayload(loc);
    if (payload) {
      add({
        path: payload.slug,
        canonicalPath: payload.canonicalPath,
        noIndex: payload.noIndex,
        title: payload.seoTitle,
        description: payload.metaDescription,
        keywords: payload.keywords.join(", "),
        jsonLd: payload.schema,
        ssrBody: buildSsrBodyHtml({
          h1: payload.h1,
          description: payload.metaDescription,
          breadcrumbs: payload.breadcrumbs,
          highlights: payload.pricingTable.map(
            (r) => `${r.moveType}: ${r.range} (${r.localOrTransit})`
          ),
          sections: payload.sections.slice(0, 6),
          faqs: payload.faq.slice(0, 5),
          links: payload.internalLinks,
        }),
      });
    }
  }

  // 7. All Pan-India routes (overlaps keep canonical -> primary sitemap.xml route)
  for (const city of INDIA_CITIES_CATALOG) {
    for (const slug of [city.bangaloreToCitySlug, city.cityToBangaloreSlug]) {
      const payload = generateRouteSeoPayload(slug);
      if (payload) {
        add({
          path: payload.slug,
          canonicalPath: payload.canonicalPath,
          noIndex: payload.noIndex,
          title: payload.seoTitle,
          description: payload.metaDescription,
          keywords: payload.keywords.join(", "),
          jsonLd: payload.schema,
          ssrBody: buildSsrBodyHtml({
            h1: payload.h1,
            description: payload.metaDescription,
            breadcrumbs: payload.breadcrumbs,
            highlights: payload.pricingTable.map(
              (r) => `${r.moveType}: ${r.range} (${r.localOrTransit})`
            ),
            sections: payload.sections.slice(0, 5),
            faqs: payload.faq.slice(0, 5),
            links: payload.internalLinks,
          }),
        });
      }
    }
  }

  // 8. Non-Bangalore Pan-India Metro-to-Metro Corridors
  for (const corridor of PAN_INDIA_CORRIDORS) {
    const payload = generatePanIndiaCorridorSeoPayload(corridor);
    if (payload) {
      add({
        path: payload.slug,
        canonicalPath: payload.canonicalPath,
        noIndex: false,
        title: payload.seoTitle,
        description: payload.metaDescription,
        keywords: payload.keywords.join(", "),
        jsonLd: payload.schema,
        ssrBody: buildSsrBodyHtml({
          h1: payload.h1,
          description: payload.metaDescription,
          breadcrumbs: payload.breadcrumbs,
          highlights: payload.pricingTable.map(
            (r) => `${r.moveType}: ${r.range} (${r.localOrTransit})`
          ),
          sections: payload.sections.slice(0, 5),
          faqs: payload.faq.slice(0, 5),
          links: payload.internalLinks,
        }),
      });
    }
  }

  return Array.from(routes.values());
};

const renderHtmlForRoute = (templateHtml, route) => {
  const canonicalPath = route.canonicalPath || route.path;
  const canonicalUrl =
    canonicalPath === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${canonicalPath}`;
  const ogUrl = `${SITE_ORIGIN}${route.path}`;
  const titleText = escapeHtmlText(route.title);
  const titleAttr = escapeHtmlAttr(route.title);
  const descAttr = escapeHtmlAttr(route.description);
  const keywordsAttr = escapeHtmlAttr(route.keywords || "");
  const robotsValue = route.noIndex ? "noindex, nofollow" : "index, follow";

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleText}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${robotsValue}" />`
  );
  if (keywordsAttr) {
    html = html.replace(
      /<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="keywords" content="${keywordsAttr}" />`
    );
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${titleAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${descAttr}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${ogUrl}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${titleAttr}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${descAttr}" />`
  );

  if (route.jsonLd) {
    html = html.replace(
      /<script\s+type="application\/ld\+json"\s+id="packyatra-base-jsonld">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json" id="packyatra-base-jsonld">${safeJsonLdString(
        route.jsonLd
      )}</script>`
    );
  }

  if (route.ssrBody) {
    const preloadLine = route.heroPreloadTag ? `\n  ${route.heroPreloadTag}` : "";
    html = html.replace(
      "</head>",
      `  ${SSR_SHELL_STYLE}${preloadLine}\n  </head>`
    );
    html = html.replace(
      /<div\s+id="root"><\/div>/i,
      `<div id="root">${route.ssrBody}</div>`
    );
  }

  return html;
};

const buildHomepageSsrBody = (heroAssets) => {
  const topLocalities = WITHIN_CITY_LOCALITIES.slice(0, 12).map((l) => ({
    label: l.title,
    path: `/within-city/${l.slug}`,
  }));
  const topIntercity = INTERCITY_ROUTES.slice(0, 12).map((r) => ({
    label: r.title,
    path: `/${r.slug}`,
  }));
  const topPanIndiaCorridors = PAN_INDIA_CORRIDORS.slice(0, 12).map((c) => ({
    label: `Packers and Movers ${c.origin} to ${c.destination}`,
    path: `/${c.slug}`,
  }));
  const carRoutes = [
    { label: "Car Shifting Services", path: "/car-shifting" },
    { label: "Car Carrier Charges", path: "/car-transport" },
    { label: "Bangalore to Mumbai Car Shifting", path: "/bangalore-to-mumbai" },
    { label: "Bangalore to Delhi Car Shifting", path: "/bangalore-to-delhi" },
    { label: "Bangalore to Hyderabad Car Shifting", path: "/bangalore-to-hyderabad" },
    { label: "Bangalore to Pune Car Shifting", path: "/bangalore-to-pune" },
    { label: "Bangalore to Chennai Car Shifting", path: "/bangalore-to-chennai" },
    { label: "Bangalore to Kolkata Car Shifting", path: "/bangalore-to-kolkata" },
    { label: "Bangalore to Patna Car Shifting", path: "/bangalore-to-patna" },
  ];

  const homeFaqs = [
    {
      q: "What are packers and movers charges in Bangalore?",
      a: "Local shifting in Bangalore starts at ₹2,700 for 1 BHK, ₹4,500 for 2 BHK, and ₹7,200 for 3 BHK moves, including dedicated closed-container transport, background-verified crew, and multi-layer packing.",
    },
    {
      q: "How does PackYatra shift cars from Bangalore to other Indian cities?",
      a: "We offer doorstep pickup across Bangalore and load vehicles onto enclosed hydraulic single-bay or double-deck car carriers with wheel locks, zero-km transit, and pre/post-delivery inspection to 550+ Indian cities starting at ₹6,500.",
    },
    {
      q: "Are there hidden charges or surprise surcharges on moving day?",
      a: "No. Your instant quote displays the full itemized cost before booking. Weekend (+10% on Sat/Sun) and month-end (+15% from 28th to 2nd) demand rates are transparently marked right on the date calendar.",
    },
    {
      q: "What packing materials are included in a PackYatra move?",
      a: "Standard and premium tiers include 5-layer protective packing using bubble wrap, foam sheets, corrugated rolls, heavy-duty cartons, stretch film, and custom wooden crating for LED TVs, glass, and marble.",
    },
    {
      q: "Is transit insurance available for household goods and cars?",
      a: "Yes. Comprehensive door-to-door transit insurance is available for both residential household moves and interstate car/bike carrier shipments, backed by GST invoices and IBA-compliant documentation.",
    },
    {
      q: "How far in advance should I schedule my home or vehicle move?",
      a: "Same-day and next-day slots are available for within-city Bangalore and same-apartment moves. For intercity household moves and enclosed car carriers, booking 2–3 days ahead locks preferred pickup slots.",
    },
  ];

  return buildSsrBodyHtml({
    heroAssets,
    h1: "Best Packers & Movers Across Bangalore & India",
    description:
      "Book trusted packers and movers in Bangalore & pan-India with PackYatra. Instant fixed quotes, 5-layer packing, enclosed hydraulic car shifting, GPS tracking & insured doorstep delivery starting at ₹2,700.",
    highlights: [
      "1 BHK Local Shifting Bangalore: ₹2,700 onwards · Same-day dedicated container",
      "2 BHK Complete Home Shifting: ₹4,500 onwards · 5-layer packing & dismantling",
      "3 BHK / Villa Relocation: ₹7,200 onwards · Carpentry & crating included",
      "Enclosed Hydraulic Car Carrier (Bangalore to Pan-India): ₹6,500 onwards · Zero-km transit",
    ],
    sections: [
      {
        heading: "Comprehensive Relocation & Car Shifting Services",
        paragraphs: [
          "PackYatra provides within-city Bangalore shifting across 50+ localities, pan-India intercity household relocation across 550+ cities, corporate office moves, and weather-sealed enclosed hydraulic car and bike transport.",
        ],
      },
      {
        heading: "Audited Pan-India Customer Reviews (4.9 / 5 on Google)",
        paragraphs: [
          "Rated 4.9/5 across 1,250+ verified moves from Patna, Delhi NCR, Mumbai, Pune, Hyderabad, Kolkata, Chennai, and Bangalore with 5-layer packing, IBA GST invoices, and zero hidden charges.",
        ],
      },
    ],
    faqs: homeFaqs,
    links: [
      ...SERVICE_PAGES_CATALOG.map((s) => ({ label: s.name, path: `/${s.slug}` })),
      { label: "Within-City Packers and Movers Bangalore", path: "/within-city" },
      { label: "Hyderabad to Bangalore Packers and Movers", path: "/hyderabad-to-bangalore" },
      { label: "Patna to Bangalore Packers and Movers", path: "/patna-to-bangalore" },
      ...ORIGIN_TO_BANGALORE_CORRIDORS.map((c) => ({
        label: `${c.corridorName} to Bangalore Packers and Movers`,
        path: `/${c.hubSlug}`,
      })),
      ...CITY_SEO_HUBS.map((h) => ({
        label: `Packers and Movers ${h.city}`,
        path: `/${h.canonicalSlug}`,
      })),
      ...STATE_SEO_HUBS.map((s) => ({
        label: `Packers and Movers ${s.name}`,
        path: `/${s.canonicalSlug}`,
      })),
      ...topPanIndiaCorridors,
      ...carRoutes,
      ...topLocalities,
      ...topIntercity,
      { label: "About PackYatra", path: "/about" },
      { label: "Relocation FAQs", path: "/faq" },
      { label: "Contact PackYatra", path: "/contact" },
      { label: "Complete Sitemap & Directory", path: "/sitemap" },
    ],
  });
};

const run = () => {
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, "utf8");
  const heroAssets = getHeroAssetInfo();
  const heroPreloadTag = heroAssets.preloadTag;
  const routes = collectRoutes();

  for (const route of routes) {
    const cleanRel = route.path.replace(/^\/+/, "").replace(/\/+$/, "");
    if (!cleanRel) continue;
    const outFile = path.join(DIST_DIR, `${cleanRel}.html`);
    fs.mkdirSync(path.dirname(outFile), { recursive: true });
    fs.writeFileSync(outFile, renderHtmlForRoute(templateHtml, { ...route, heroPreloadTag }), "utf8");
  }

  // Also pre-render semantic SEO content + FAQPage schema directly into dist/index.html for crawlers on "/"
  const homeFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://packyatra.com/#faq",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are packers and movers charges in Bangalore?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Local shifting in Bangalore starts at ₹2,700 for 1 BHK, ₹4,500 for 2 BHK, and ₹7,200 for 3 BHK moves, including dedicated closed-container transport, background-verified crew, and multi-layer packing.",
        },
      },
      {
        "@type": "Question",
        name: "How does PackYatra shift cars from Bangalore to other Indian cities?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We offer doorstep pickup across Bangalore and load vehicles onto enclosed hydraulic single-bay or double-deck car carriers with wheel locks, zero-km transit, and pre/post-delivery inspection to 550+ Indian cities starting at ₹6,500.",
        },
      },
      {
        "@type": "Question",
        name: "Are there hidden charges or surprise surcharges on moving day?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Your instant quote displays the full itemized cost before booking. Weekend (+10% on Sat/Sun) and month-end (+15% from 28th to 2nd) demand rates are transparently marked right on the date calendar.",
        },
      },
      {
        "@type": "Question",
        name: "What packing materials are included in a PackYatra move?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Standard and premium tiers include 5-layer protective packing using bubble wrap, foam sheets, corrugated rolls, heavy-duty cartons, stretch film, and custom wooden crating for LED TVs, glass, and marble.",
        },
      },
      {
        "@type": "Question",
        name: "Is transit insurance available for household goods and cars?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Comprehensive door-to-door transit insurance is available for both residential household moves and interstate car/bike carrier shipments, backed by GST invoices and IBA-compliant documentation.",
        },
      },
      {
        "@type": "Question",
        name: "How far in advance should I schedule my home or vehicle move?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Same-day and next-day slots are available for within-city Bangalore and same-apartment moves. For intercity household moves and enclosed car carriers, booking 2–3 days ahead locks preferred pickup slots.",
        },
      },
    ],
  };

  let homeSsrHtml = templateHtml.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${buildHomepageSsrBody(heroAssets)}</div>`
  );
  homeSsrHtml = homeSsrHtml.replace(
    "</head>",
    `  ${SSR_SHELL_STYLE}\n  ${heroPreloadTag}\n  <script type="application/ld+json" id="packyatra-home-faq-jsonld">${safeJsonLdString(homeFaqSchema)}</script>\n  </head>`
  );
  fs.writeFileSync(indexHtmlPath, homeSsrHtml, "utf8");

  const sitemapFiles = [
    ["master-sitemap.xml", generateMasterSitemapXml()],
    ["sitemap.xml", generateCoreSitemapXml()],
    ["sitemap-india.xml", generateIndiaHubsSitemapXml()],
    ["sitemap-locations.xml", generateLocationsSitemapXml()],
    ["sitemap-routes.xml", generateRoutesSitemapXml()],
    ["sitemap-services.xml", generateServicesSitemapXml()],
  ];
  const publicDir = path.join(ROOT_DIR, "public");
  for (const [filename, xml] of sitemapFiles) {
    fs.writeFileSync(path.join(DIST_DIR, filename), xml, "utf8");
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, filename), xml, "utf8");
    }
  }

  console.log(`Pre-rendered semantic HTML + SEO metadata for ${routes.length} routes + homepage + ${sitemapFiles.length} XML sitemaps.`);
};

run();
