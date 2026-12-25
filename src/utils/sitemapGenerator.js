// src/utils/sitemapGenerator.js
// Generates deduplicated, canonical XML sitemaps for PackYatra Relocation Private Limited (https://packyatra.com):
// - sitemap-locations.xml (non-overlapping Bangalore 100km localities)
// - sitemap-routes.xml (non-overlapping Pan-India intercity routes)
// - sitemap-services.xml (9 authoritative core service pages)
// - sitemap-blog.xml
// - master-sitemap.xml

import { BANGALORE_100KM_LOCALITIES } from "../data/bangalore100kmLocalities.js";
import { INDIA_CITIES_CATALOG } from "../data/indiaCitiesCatalog.js";
import { SERVICE_PAGES_CATALOG } from "../data/servicePagesCatalog.js";
import { WITHIN_CITY_LOCALITIES } from "../data/withinCityLocalities.js";
import { INTERCITY_ROUTES } from "../data/intercityRoutes.js";
import { HYDERABAD_TO_BANGALORE_ROUTES } from "../data/hyderabadToBangaloreRoutes.js";
import { PATNA_TO_BANGALORE_ROUTES } from "../data/patnaToBangaloreRoutes.js";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../data/originToBangaloreCorridors.js";
import { ALL_INDIA_SEO_HUBS, CITY_SEO_HUBS } from "../data/citySeoHubs.js";
import { PAN_INDIA_CORRIDORS } from "../data/panIndiaCorridors.js";

const SPOTLIGHT_CITY_SLUGS = new Set(CITY_SEO_HUBS.map((h) => h.canonicalSlug));

const SITE_ORIGIN = "https://packyatra.com";
const LASTMOD = new Date().toISOString().slice(0, 10);

const WITHIN_CITY_SLUGS = new Set(WITHIN_CITY_LOCALITIES.map((l) => l.slug));
const PRIMARY_OUTBOUND_ROUTE_SLUGS = new Set(
  INTERCITY_ROUTES.map((r) => r.slug.replace(/^bangalore-to-/, ""))
);
const PRIMARY_INBOUND_CORRIDOR_SLUGS = new Set([
  "hyderabad",
  "patna",
  ...ORIGIN_TO_BANGALORE_CORRIDORS.map((c) =>
    c.hubSlug.replace(/-to-bangalore$/, "")
  ),
]);
const CITY_ALIAS_CANONICAL = new Set([
  "gurugram",
  "prayagraj",
  "new-delhi",
  "puducherry",
]);

const xmlEscape = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const wrapUrlset = (urls) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${xmlEscape(u.loc)}</loc>
    <lastmod>${u.lastmod || LASTMOD}</lastmod>
    <changefreq>${u.changefreq || "weekly"}</changefreq>
    <priority>${u.priority || "0.8"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

export const getCanonicalLocationsForSitemap = () =>
  BANGALORE_100KM_LOCALITIES.filter((loc) => !WITHIN_CITY_SLUGS.has(loc.slug));

export const getCanonicalRoutesForSitemap = () => {
  const routes = [];
  for (const city of INDIA_CITIES_CATALOG) {
    if (CITY_ALIAS_CANONICAL.has(city.slug)) continue;
    if (!PRIMARY_OUTBOUND_ROUTE_SLUGS.has(city.slug)) {
      routes.push({
        slug: city.bangaloreToCitySlug,
        priority: city.tier === "Tier 1" ? "0.9" : "0.8",
      });
    }
    if (!PRIMARY_INBOUND_CORRIDOR_SLUGS.has(city.slug)) {
      routes.push({
        slug: city.cityToBangaloreSlug,
        priority: city.tier === "Tier 1" ? "0.9" : "0.8",
      });
    }
  }
  for (const corridor of PAN_INDIA_CORRIDORS) {
    routes.push({
      slug: corridor.slug,
      priority: "0.9",
    });
  }
  return routes;
};

export const generateLocationsSitemapXml = () => {
  const urls = [
    { loc: `${SITE_ORIGIN}/within-city`, changefreq: "daily", priority: "0.95" },
    ...getCanonicalLocationsForSitemap().map((loc) => ({
      loc: `${SITE_ORIGIN}/${loc.seoSlug}`,
      changefreq: "weekly",
      priority: loc.distanceFromCbdKm <= 20 ? "0.9" : "0.8",
    })),
  ];
  return wrapUrlset(urls);
};

export const generateRoutesSitemapXml = () => {
  const urls = getCanonicalRoutesForSitemap().map((route) => ({
    loc: `${SITE_ORIGIN}/${route.slug}`,
    changefreq: "weekly",
    priority: route.priority,
  }));
  return wrapUrlset(urls);
};

export const generateServicesSitemapXml = () => {
  const coreUrls = SERVICE_PAGES_CATALOG.map((s) => ({
    loc: `${SITE_ORIGIN}/${s.slug}`,
    changefreq: "weekly",
    priority: "0.9",
  }));
  return wrapUrlset(coreUrls);
};

export const BLOG_GUIDES = [
  { slug: "/packers-and-movers-charges-india", title: "Packers and Movers Charges in India (2026 Price Guide)" },
  { slug: "/faq", title: "House Shifting Cost & Transit Insurance Guide" },
  { slug: "/within-city", title: "Complete Guide to Moving Within Bangalore (100 KM Radius)" },
  { slug: "/household-shifting", title: "5-Layer Packing Checklist for Safe Apartment Shifting" },
  { slug: "/office-relocation", title: "Zero-Downtime IT & Corporate Office Relocation Playbook" },
  { slug: "/car-transport", title: "How Enclosed Hydraulic Car Carriers Protect Your Vehicle" },
  { slug: "/car-shifting", title: "Door-to-Door Car Shifting Guide Across Bangalore & Pan-India" },
  { slug: "/bike-transport", title: "Two-Wheeler Packing & RC Documentation Checklist" },
  { slug: "/storage-warehouse", title: "When to Use Climate-Controlled Household Storage in Bangalore" },
  { slug: "/about", title: "About PackYatra Verified Moving Standards" },
];

export const generateBlogSitemapXml = () => {
  const urls = BLOG_GUIDES.map((g) => ({
    loc: `${SITE_ORIGIN}${g.slug}`,
    changefreq: "monthly",
    priority: "0.7",
  }));
  return wrapUrlset(urls);
};

export const getCanonicalIndiaHubsForSitemap = () => {
  const seen = new Set();
  const list = [];
  for (const hub of ALL_INDIA_SEO_HUBS) {
    if (SPOTLIGHT_CITY_SLUGS.has(hub.canonicalSlug)) continue;
    if (seen.has(hub.canonicalSlug)) continue;
    seen.add(hub.canonicalSlug);
    list.push({
      slug: hub.canonicalSlug,
      priority: hub.isStateHub ? "0.95" : "0.85",
    });
  }
  return list;
};

export const generateIndiaHubsSitemapXml = () => {
  const urls = getCanonicalIndiaHubsForSitemap().map((item) => ({
    loc: `${SITE_ORIGIN}/${item.slug}`,
    changefreq: "weekly",
    priority: item.priority,
  }));
  return wrapUrlset(urls);
};

export const generateCoreSitemapXml = () => {
  const seen = new Set();
  const urls = [];
  const pushUrl = (loc, changefreq = "weekly", priority = "0.8") => {
    if (seen.has(loc)) return;
    seen.add(loc);
    urls.push({ loc, changefreq, priority });
  };

  pushUrl(`${SITE_ORIGIN}/`, "daily", "1.0");
  pushUrl(`${SITE_ORIGIN}/hyderabad-to-bangalore`, "weekly", "0.9");
  pushUrl(`${SITE_ORIGIN}/patna-to-bangalore`, "weekly", "0.9");
  pushUrl(`${SITE_ORIGIN}/about`, "monthly", "0.8");
  pushUrl(`${SITE_ORIGIN}/contact`, "monthly", "0.8");
  pushUrl(`${SITE_ORIGIN}/faq`, "weekly", "0.8");
  pushUrl(`${SITE_ORIGIN}/sitemap`, "weekly", "0.7");

  for (const loc of WITHIN_CITY_LOCALITIES) {
    pushUrl(`${SITE_ORIGIN}/within-city/${loc.slug}`, "weekly", "0.8");
  }
  for (const r of INTERCITY_ROUTES) {
    pushUrl(`${SITE_ORIGIN}/${r.slug}`, "weekly", "0.85");
  }
  for (const r of HYDERABAD_TO_BANGALORE_ROUTES) {
    pushUrl(`${SITE_ORIGIN}/${r.slug}`, "weekly", "0.8");
  }
  for (const r of PATNA_TO_BANGALORE_ROUTES) {
    pushUrl(`${SITE_ORIGIN}/${r.slug}`, "weekly", "0.8");
  }
  for (const corridor of ORIGIN_TO_BANGALORE_CORRIDORS) {
    pushUrl(`${SITE_ORIGIN}/${corridor.hubSlug}`, "weekly", "0.9");
    for (const r of corridor.routes) {
      pushUrl(`${SITE_ORIGIN}${r.canonicalPath || `/${r.slug}`}`, "weekly", "0.8");
    }
  }
  for (const hub of CITY_SEO_HUBS) {
    pushUrl(`${SITE_ORIGIN}/${hub.canonicalSlug}`, "weekly", "0.9");
  }

  return wrapUrlset(urls);
};

export const generateMasterSitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-india.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-locations.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-routes.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-services.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
</sitemapindex>
`;

export const getSitemapSummary = () => ({
  locationsCount: getCanonicalLocationsForSitemap().length + 1,
  indiaHubsCount: getCanonicalIndiaHubsForSitemap().length,
  routesCount: getCanonicalRoutesForSitemap().length,
  servicesCount: SERVICE_PAGES_CATALOG.length,
  blogCount: BLOG_GUIDES.length,
});
