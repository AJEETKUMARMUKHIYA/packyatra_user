import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { WITHIN_CITY_LOCALITIES } from "../src/data/withinCityLocalities.js";
import { INTERCITY_ROUTES } from "../src/data/intercityRoutes.js";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../src/data/originToBangaloreCorridors.js";
import { SERVICE_PAGES_CATALOG } from "../src/data/servicePagesCatalog.js";
import { BANGALORE_100KM_LOCALITIES } from "../src/data/bangalore100kmLocalities.js";
import { INDIA_CITIES_CATALOG } from "../src/data/indiaCitiesCatalog.js";
import {
  generateLocationSeoPayload,
  generateRouteSeoPayload,
  generateServiceSeoPayload,
} from "../src/utils/programmaticSeoEngine.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, "..");
const DIST_DIR = path.join(ROOT_DIR, "dist");
const SITE_ORIGIN = "https://packyatra.com";
const INCLUDE_ALL = process.argv.includes("--all");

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
}) => ({
  "@context": "https://schema.org",
  "@graph": [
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
        telephone: "+91-90715-35535",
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
              item: `${SITE_ORIGIN}${c.path}`,
            })),
          },
        ]
      : []),
  ],
});

const collectRoutes = () => {
  const routes = new Map();
  const add = (route) => {
    const cleanPath = route.path.startsWith("/") ? route.path : `/${route.path}`;
    if (cleanPath === "/" || routes.has(cleanPath)) return;
    routes.set(cleanPath, { ...route, path: cleanPath });
  };

  // 1. Static core pages
  [
    {
      path: "/about",
      title: "About PackYatra – Verified Packers and Movers in India",
      description:
        "Learn about PackYatra's licensed fleet, 5-layer packing standards, transit insurance coverage, and pan-India relocation network across 50+ cities.",
      keywords:
        "about packyatra, packyatra relocation, packers and movers company india, trusted movers bangalore",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About PackYatra",
        url: `${SITE_ORIGIN}/about`,
      },
    },
    {
      path: "/contact",
      title: "Contact PackYatra – 24/7 Moving Support & Dispatch Desk",
      description:
        "Reach PackYatra for instant relocation quotes, on-site video surveys, shipment tracking support, or corporate moving inquiries across Bangalore & India.",
      keywords:
        "contact packyatra, packers and movers phone number bangalore, packyatra customer support, moving quote inquiry",
      jsonLd: {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact PackYatra",
        url: `${SITE_ORIGIN}/contact`,
      },
    },
    {
      path: "/faq",
      title: "Moving & Shifting FAQs – Pricing, Insurance & Transit | PackYatra",
      description:
        "Find answers to common packers and movers questions on shifting charges, transit insurance, 5-layer packing materials, live GPS tracking, and rescheduling.",
      keywords:
        "packers and movers faq, shifting charges questions, transit insurance packers and movers, packyatra faq",
    },
    {
      path: "/booking",
      title: "Book Packers & Movers Online – Inventory & Quote | PackYatra",
      description:
        "Select household inventory items, choose multi-layer packing grades, and book verified PackYatra shifting crews online with instant transparent pricing.",
      keywords:
        "book packers and movers online, moving inventory calculator, house shifting booking packyatra",
    },
    {
      path: "/sitemap",
      title: "HTML & XML Sitemap – All Locations & Routes | PackYatra",
      description:
        "Browse PackYatra relocation routes, Bangalore within-city localities, intercity hubs, quote calculators, and customer support pages.",
      keywords:
        "packyatra sitemap, all locations packers and movers, bangalore within city routes, intercity shifting directory",
    },
    {
      path: "/terms-and-conditions",
      title: "Terms & Conditions | PackYatra",
      description:
        "Read PackYatra terms and conditions covering quotation estimates, transit insurance, liability, scheduling, and relocation policies.",
      keywords: "packyatra terms and conditions, packers and movers terms",
    },
    {
      path: "/refund-policy",
      title: "Refund & Cancellation Policy | PackYatra",
      description:
        "Review PackYatra booking cancellation windows, rescheduling rules, and refund timelines.",
      keywords: "packyatra refund policy, booking cancellation policy",
    },
    {
      path: "/privacy-policy",
      title: "Privacy Policy | PackYatra",
      description:
        "Learn how PackYatra protects your relocation, contact, and booking data.",
      keywords: "packyatra privacy policy, customer data protection",
    },
  ].forEach(add);

  // 2. Within-city hub + 50 Bangalore areas
  add({
    path: "/within-city",
    title: "Within-City Packers and Movers in Bangalore (50 Areas) | PackYatra",
    description:
      "Compare within-city packers and movers across 50 Bangalore localities from ₹2,700. Same-day 3–5 hour home, PG, flat & office shifting by PackYatra.",
    keywords:
      "within city packers and movers bangalore, local packers and movers bangalore, same day house shifting bangalore",
    jsonLd: buildServiceJsonLd({
      title: "Within-City Packers and Movers in Bangalore (50 Areas) | PackYatra",
      description:
        "Compare within-city packers and movers across 50 Bangalore localities from ₹2,700.",
      canonicalUrl: `${SITE_ORIGIN}/within-city`,
      originName: "Bengaluru",
      originRegion: "Karnataka",
      basePrice: 2700,
      breadcrumbs: [
        { name: "Home", path: "/" },
        { name: "Within-City Bangalore", path: "/within-city" },
      ],
    }),
  });

  for (const loc of WITHIN_CITY_LOCALITIES) {
    const p = `/within-city/${loc.slug}`;
    const title = `Packers and Movers in ${loc.name}, Bangalore | PackYatra`;
    const description = `Hire packers and movers in ${loc.name} (${loc.pincode}), ${loc.zone}. Same-day house, PG & flat shifting from ₹${loc.startingPrice.toLocaleString("en-IN")} with PackYatra.`;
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
    });
  }

  // 3. Intercity routes
  for (const route of INTERCITY_ROUTES) {
    const p = `/${route.slug}`;
    const title = `${route.title} | PackYatra`;
    const description = `Book ${route.title} (${route.distanceKm.toLocaleString("en-IN")} km, ${route.transitDays}) starting ₹${route.basePrice.toLocaleString("en-IN")}. Live GPS tracking, part-load, car carrier & 5-layer packing.`;
    add({
      path: p,
      title,
      description,
      keywords: `packers and movers Bangalore to ${route.destination}, Bangalore to ${route.destination} relocation cost, PackYatra`,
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
    });
  }

  // 4. Hyderabad, Patna, and Corridor hubs
  add({
    path: "/hyderabad-to-bangalore",
    title: "Packers and Movers from Hyderabad to Bangalore | PackYatra",
    description:
      "Hire verified packers and movers from Hyderabad to Bangalore (575 km, 1–2 Days) starting ₹9,000 with 5-layer packing and live GPS tracking.",
    keywords:
      "packers and movers hyderabad to bangalore, hyderabad to bangalore house shifting, PackYatra",
  });
  add({
    path: "/patna-to-bangalore",
    title: "Packers and Movers from Patna to Bangalore | PackYatra",
    description:
      "Hire verified packers and movers from Patna to Bangalore (2,075 km, 4–6 Days) starting ₹17,500 with 5-layer packing and live GPS tracking.",
    keywords:
      "packers and movers patna to bangalore, patna to bangalore house shifting, PackYatra",
  });
  for (const corridor of ORIGIN_TO_BANGALORE_CORRIDORS) {
    const p = `/${corridor.hubSlug}`;
    add({
      path: p,
      title: `Packers and Movers from ${corridor.corridorName} to Bangalore | PackYatra`,
      description: `Book verified packers and movers from ${corridor.corridorName} (${corridor.state}) to Bangalore with 5-layer packing, car carrier & live GPS tracking.`,
      keywords: `packers and movers ${corridor.corridorName} to Bangalore, ${corridor.state} to Bangalore movers, PackYatra`,
    });
  }

  // 5. Core Service SEO Pages
  for (const srv of SERVICE_PAGES_CATALOG) {
    const payload = generateServiceSeoPayload(srv.slug);
    if (payload) {
      add({
        path: payload.slug,
        title: payload.seoTitle,
        description: payload.metaDescription,
        keywords: payload.keywords.join(", "),
        jsonLd: payload.schema,
      });
    }
  }

  // 6. Programmatic Bangalore 100km & Pan-India routes (top 50 each by default, or all with --all)
  const locs = INCLUDE_ALL
    ? BANGALORE_100KM_LOCALITIES
    : BANGALORE_100KM_LOCALITIES.slice(0, 50);
  for (const loc of locs) {
    const payload = generateLocationSeoPayload(loc);
    if (payload) {
      add({
        path: payload.slug,
        title: payload.seoTitle,
        description: payload.metaDescription,
        keywords: payload.keywords.join(", "),
        jsonLd: payload.schema,
      });
    }
  }

  const cities = INCLUDE_ALL
    ? INDIA_CITIES_CATALOG
    : INDIA_CITIES_CATALOG.slice(0, 25);
  for (const city of cities) {
    for (const slug of [city.bangaloreToCitySlug, city.cityToBangaloreSlug]) {
      const payload = generateRouteSeoPayload(slug);
      if (payload) {
        add({
          path: payload.slug,
          title: payload.seoTitle,
          description: payload.metaDescription,
          keywords: payload.keywords.join(", "),
          jsonLd: payload.schema,
        });
      }
    }
  }

  return Array.from(routes.values());
};

const renderHtmlForRoute = (templateHtml, route) => {
  const canonicalUrl = `${SITE_ORIGIN}${route.path}`;
  const titleText = escapeHtmlText(route.title);
  const titleAttr = escapeHtmlAttr(route.title);
  const descAttr = escapeHtmlAttr(route.description);
  const keywordsAttr = escapeHtmlAttr(route.keywords || "");

  let html = templateHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${titleText}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${descAttr}" />`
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
    `<meta property="og:url" content="${canonicalUrl}" />`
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

  return html;
};

const run = () => {
  const indexHtmlPath = path.join(DIST_DIR, "index.html");
  if (!fs.existsSync(indexHtmlPath)) {
    throw new Error("dist/index.html not found. Run vite build first.");
  }

  const templateHtml = fs.readFileSync(indexHtmlPath, "utf8");
  const routes = collectRoutes();

  for (const route of routes) {
    const outDir = path.join(DIST_DIR, route.path.replace(/^\/+/, ""));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, "index.html"),
      renderHtmlForRoute(templateHtml, route),
      "utf8"
    );
  }

  console.log(`Pre-rendered SEO metadata for ${routes.length} routes.`);
};

run();
