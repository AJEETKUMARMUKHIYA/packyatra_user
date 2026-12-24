// src/utils/seo.js
import { useEffect } from "react";
import {
  PACKYATRA_ORGANIZATION_SCHEMA,
  PACKYATRA_SOCIAL_SAME_AS,
  PACKYATRA_WEBSITE_SCHEMA,
} from "./organizationSchema.js";

const SITE_NAME = "PackYatra";
const DEFAULT_ORIGIN = "https://packyatra.com";
const DEFAULT_IMAGE = "/Images/moving-team.webp";
const DEFAULT_KEYWORDS =
  "packers and movers, packers and movers bangalore, car shifting, car shifting bangalore, enclosed hydraulic car carrier, house shifting, home relocation, office relocation, intercity packers and movers, vehicle transport, packyatra";

const upsertMetaTag = (attrName, attrValue, content) => {
  if (typeof document === "undefined") return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const upsertCanonicalLink = (href) => {
  if (typeof document === "undefined") return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
};

const upsertJsonLd = (id, data) => {
  if (typeof document === "undefined") return;
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }

  let script = existing;
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = id;
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
};

const resolveAbsoluteUrl = (path) => {
  const origin = DEFAULT_ORIGIN;

  if (!path) {
    const currentPath =
      typeof window !== "undefined" && window.location?.pathname
        ? window.location.pathname
        : "/";
    const normalizedCurrent = currentPath === "/" ? "/" : currentPath.replace(/\/+$/, "");
    return `${origin}${normalizedCurrent}`;
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path === "/"
    ? "/"
    : (path.startsWith("/") ? path : `/${path}`).replace(/\/+$/, "");
  return `${origin}${normalizedPath}`;
};

export const applyPageSeo = ({
  title,
  description,
  keywords = DEFAULT_KEYWORDS,
  canonicalPath,
  ogType = "website",
  ogImage = DEFAULT_IMAGE,
  jsonLd = null,
  noIndex = false,
}) => {
  if (typeof document === "undefined") return;

  const finalTitle =
    title || "PackYatra – Packers and Movers in Bangalore & Pan-India";
  const finalDesc =
    description ||
    "Book trusted packers and movers in Bangalore and across India. Instant quotes, 5-layer packing, live GPS tracking, and safe household or vehicle shifting.";

  const canonicalUrl = resolveAbsoluteUrl(canonicalPath);
  const resolvedImage = resolveAbsoluteUrl(ogImage);

  document.title = finalTitle;

  upsertMetaTag("name", "description", finalDesc);
  upsertMetaTag("name", "keywords", keywords);
  upsertMetaTag(
    "name",
    "robots",
    noIndex ? "noindex, nofollow" : "index, follow"
  );

  // OpenGraph
  upsertMetaTag("property", "og:type", ogType);
  upsertMetaTag("property", "og:site_name", SITE_NAME);
  upsertMetaTag("property", "og:locale", "en_IN");
  upsertMetaTag("property", "og:title", finalTitle);
  upsertMetaTag("property", "og:description", finalDesc);
  upsertMetaTag("property", "og:url", canonicalUrl);
  upsertMetaTag("property", "og:image", resolvedImage);

  // Twitter / X
  upsertMetaTag("name", "twitter:card", "summary_large_image");
  upsertMetaTag("name", "twitter:title", finalTitle);
  upsertMetaTag("name", "twitter:description", finalDesc);
  upsertMetaTag("name", "twitter:image", resolvedImage);

  // Canonical link
  upsertCanonicalLink(canonicalUrl);

  // Page-level JSON-LD structured data (supersedes static base fallback to avoid duplicates)
  if (jsonLd) {
    const baseJsonLd = document.getElementById("packyatra-base-jsonld");
    if (baseJsonLd) baseJsonLd.remove();
    const homeFaqJsonLd = document.getElementById("packyatra-home-faq-jsonld");
    if (homeFaqJsonLd) homeFaqJsonLd.remove();
  }
  upsertJsonLd("packyatra-page-jsonld", jsonLd);
};

export const usePageSeo = (config, deps = []) => {
  useEffect(() => {
    if (!config) return;
    applyPageSeo(config);

    return () => {
      if (config.jsonLd) {
        const el = document.getElementById("packyatra-page-jsonld");
        if (el) el.remove();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
};

export const buildWithinCityKeywords = (locality) => {
  if (!locality) {
    return "within city packers and movers bangalore, local packers and movers bangalore, same day house shifting bangalore, 1bhk 2bhk 3bhk shifting charges bangalore, mini truck tata ace shifting bangalore, pg hostel luggage shifting bangalore, iba approved packers and movers bangalore, gated society relocation bangalore, PackYatra";
  }
  const { name, zone, pincode } = locality;
  return [
    `packers and movers in ${name}`,
    `best packers and movers ${name} Bangalore`,
    `${name} ${pincode} house shifting`,
    `same day shifting in ${name}`,
    `1 bhk 2 bhk shifting charges in ${name}`,
    `PG hostel luggage shifting ${name}`,
    `mini truck tata ace shifting ${name}`,
    `gated society relocation ${name}`,
    `office and single item shifting ${name}`,
    `within city movers ${zone}`,
    "IBA approved GST bill packers and movers",
    "PackYatra",
  ].join(", ");
};

export const buildWithinCityFaqs = (locality) => {
  if (!locality) {
    return [
      {
        q: "How much do within-city packers and movers in Bangalore charge?",
        a: "Local shifting within Bangalore starts at ₹2,700 for 1 BHK / studio loads and scales transparently based on BHK volume (1 BHK, 2 BHK, 3 BHK), distance, floor access, and 5-layer packing requirements with zero hidden fees.",
      },
      {
        q: "Do you offer same-day house, PG, or single-item shifting across Bangalore?",
        a: "Yes. PackYatra provides same-day 3 to 5 hour door-to-door moves across 50 Bangalore areas—covering gated apartments, PG/hostel luggage shifts, mini-truck/Tata Ace bookings, and single-item furniture or appliance moves.",
      },
      {
        q: "Are GST invoices and transit insurance included for corporate reimbursement?",
        a: "Yes, every PackYatra move includes itemized GST-compliant invoicing accepted for corporate relocation reimbursement, along with comprehensive transit damage protection.",
      },
      {
        q: "Do your crews handle AC dismantling, modular furniture, and society gate passes?",
        a: "Yes, our verified in-house teams handle carpentry dismantling/reassembly, appliance uninstallation, and coordinate society elevator slots and gate-pass permissions across Bangalore.",
      },
      {
        q: "Do you provide enclosed car shifting from Bangalore to other Indian cities?",
        a: "Yes. PackYatra operates single-bay enclosed containers and double-deck hydraulic car carriers from Bangalore to 550+ Indian cities—offering doorstep pickup from any Bangalore area with wheel-lock harnesses, 360-degree inspection, and zero-km delivery (starting ₹6,500).",
      },
    ];
  }

  const { name, zone, pincode, avgTransitTime, startingPrice, dispatchHub, propertyMix, nearbyCorridors = [] } = locality;
  const nearbyList = nearbyCorridors.length > 0 ? nearbyCorridors.join(", ") : "nearby Bangalore hubs";

  return [
    {
      q: `What are packers and movers charges in ${name}, Bangalore (${pincode})?`,
      a: `Within-city house shifting in ${name} starts from ₹${startingPrice.toLocaleString("en-IN")} for compact 1 BHK or PG/studio loads. Final quotes depend on inventory volume (1 BHK, 2 BHK, 3 BHK, or villa), packing grade, and drop distance, with itemized GST billing.`,
    },
    {
      q: `How long does local shifting in ${name} (${zone}) take?`,
      a: `Most intra-city relocations in ${name} and nearby corridors like ${nearbyList} are completed same-day within ${avgTransitTime}, dispatched directly from our ${dispatchHub}.`,
    },
    {
      q: `Do you handle gated society, PG luggage, and single-item moves in ${name}?`,
      a: `Yes. Our ${name} crew specializes in ${propertyMix.toLowerCase()}, offering dedicated closed containers, mini-truck / Tata Ace options for single items or PG luggage, and full 5-layer packing with furniture dismantling.`,
    },
    {
      q: `Do you provide intercity car shifting pickup from ${name} to other cities?`,
      a: `Yes. PackYatra offers doorstep pickup in ${name} (${pincode}) for intercity car shifting from Bangalore to Mumbai, Delhi, Hyderabad, Pune, Chennai, Kolkata, Patna, and 550+ cities using enclosed hydraulic car carriers—starting ₹6,500 with full insurance.`,
    },
    {
      q: `Is transit insurance and GST billing available for ${name} moves?`,
      a: `Every relocation from ${name} (${pincode}) includes transit protection coverage, GPS fleet tracking, and an official GST invoice suitable for company relocation claims.`,
    },
  ];
};

export const buildIntercityKeywords = ({
  originName,
  destinationName = "Bangalore",
  pincode = "",
  corridorName = "",
}) => {
  const baseTerms = [
    `packers and movers ${originName} to ${destinationName}`,
    `best packers and movers from ${originName} to ${destinationName}`,
    `${originName} to ${destinationName} relocation cost`,
    `${originName} to ${destinationName} 1bhk 2bhk 3bhk shifting charges`,
    `part load shared truck ${originName} to ${destinationName}`,
    `car shifting ${originName} to ${destinationName}`,
    `enclosed car carrier ${originName} to ${destinationName}`,
    `car and bike transport ${originName} to ${destinationName}`,
    `household and car combo shifting ${originName} to ${destinationName}`,
    `IT employee relocation ${originName} to ${destinationName}`,
    `IBA approved packers and movers ${originName} to ${destinationName}`,
  ];
  if (corridorName && corridorName.toLowerCase() !== originName.toLowerCase()) {
    baseTerms.push(`${corridorName} to ${destinationName} movers`);
    baseTerms.push(`car shifting ${corridorName} to ${destinationName}`);
  }
  if (pincode) {
    baseTerms.push(`${pincode} packers and movers`);
    baseTerms.push(`${pincode} car shifting service`);
  }
  baseTerms.push("PackYatra");
  return baseTerms.join(", ");
};

export const buildIntercityRouteFaqs = ({
  originName,
  destinationName = "Bangalore",
  distanceKm,
  transitDays,
  basePrice,
  state = "",
  pincode = "",
}) => [
  {
    q: `How much do packers and movers charge from ${originName} to ${destinationName}?`,
    a: `Intercity household shifting from ${originName}${pincode ? ` (${pincode})` : ""} to ${destinationName} starts around ₹${Number(basePrice).toLocaleString("en-IN")} for compact 1 BHK or shared part-load consignments across ${Number(distanceKm).toLocaleString("en-IN")} km, with transparent upfront pricing for 2 BHK, 3 BHK, and office moves.`,
  },
  {
    q: `How many days does shifting from ${originName} to ${destinationName} take?`,
    a: `Dedicated closed-container line-haul transit from ${originName}${state ? ` (${state})` : ""} to ${destinationName} typically takes ${transitDays}, complete with live GPS tracking and a single-point move coordinator.`,
  },
  {
    q: `How much does car shifting from ${originName} to ${destinationName} cost?`,
    a: `Enclosed hydraulic car carrier transport from ${originName} to ${destinationName} (${Number(distanceKm).toLocaleString("en-IN")} km) starts around ₹${(6500 + Math.round(Number(distanceKm || 500) * 4.2)).toLocaleString("en-IN")} for hatchbacks and scales for sedans, SUVs, and EVs—with 4-point wheel locks, 360-degree condition checks, and zero-km delivery.`,
  },
  {
    q: `Do you offer part-load, luggage, and car or bike transport from ${originName} to ${destinationName}?`,
    a: `Yes. You can book a dedicated container, a cost-effective shared/part-load truck for smaller luggage or PG moves, or an enclosed car & bike carrier combined with your household shifting.`,
  },
  {
    q: `Are 5-layer packing, transit insurance, and GST invoices included?`,
    a: `Yes. PackYatra uses 5-ply corrugated boxes, bubble wrap, foam sheets, and waterproof stretch film, backed by transit insurance and GST-compliant invoicing for corporate reimbursements.`,
  },
];

export const buildRouteServiceJsonLd = ({
  title,
  description,
  canonicalPath,
  originName,
  originRegion,
  destinationName = "Bangalore",
  destinationRegion = "Karnataka",
  basePrice,
  breadcrumbs = [],
  faqs = [],
}) => {
  const url = resolveAbsoluteUrl(canonicalPath);
  const originUrl = resolveAbsoluteUrl("/");

  return {
    "@context": "https://schema.org",
    "@graph": [
      PACKYATRA_ORGANIZATION_SCHEMA,
      PACKYATRA_WEBSITE_SCHEMA,
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: title,
        serviceType: "Packers and Movers Relocation Service",
        description,
        url,
        provider: {
          "@type": "MovingCompany",
          name: "PackYatra Relocation Pvt. Ltd.",
          url: originUrl,
          telephone: "08047291107",
          email: "info@packyatra.com",
          parentOrganization: { "@id": "https://packyatra.com/#organization" },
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
          {
            "@type": "Place",
            name: `${originName}, ${originRegion}`,
          },
          {
            "@type": "Place",
            name: `${destinationName}, ${destinationRegion}`,
          },
        ],
        offers: basePrice
          ? {
              "@type": "Offer",
              priceCurrency: "INR",
              price: String(basePrice),
              availability: "https://schema.org/InStock",
              url,
            }
          : undefined,
      },
      ...(breadcrumbs.length > 0
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: breadcrumbs.map((crumb, idx) => ({
                "@type": "ListItem",
                position: idx + 1,
                name: crumb.name,
                item: resolveAbsoluteUrl(crumb.path),
              })),
            },
          ]
        : []),
      ...(faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              "@id": `${url}#faq`,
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
  };
};
