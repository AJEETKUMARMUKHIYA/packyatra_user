// src/utils/sitemapGenerator.js
// Generates XML sitemaps for PackYatra Relocation Private Limited (https://packyatra.com):
// - sitemap-locations.xml
// - sitemap-routes.xml
// - sitemap-services.xml
// - sitemap-blog.xml
// - master-sitemap.xml

import { BANGALORE_100KM_LOCALITIES } from "../data/bangalore100kmLocalities.js";
import { INDIA_CITIES_CATALOG } from "../data/indiaCitiesCatalog.js";
import { SERVICE_PAGES_CATALOG } from "../data/servicePagesCatalog.js";

const SITE_ORIGIN = "https://packyatra.com";
const LASTMOD = new Date().toISOString().slice(0, 10);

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

export const generateLocationsSitemapXml = () => {
  const urls = [
    { loc: `${SITE_ORIGIN}/within-city`, changefreq: "daily", priority: "0.95" },
    ...BANGALORE_100KM_LOCALITIES.map((loc) => ({
      loc: `${SITE_ORIGIN}/${loc.seoSlug}`,
      changefreq: "weekly",
      priority: loc.distanceFromCbdKm <= 20 ? "0.9" : "0.8",
    })),
  ];
  return wrapUrlset(urls);
};

export const generateRoutesSitemapXml = () => {
  const urls = [];
  for (const city of INDIA_CITIES_CATALOG) {
    urls.push({
      loc: `${SITE_ORIGIN}/${city.bangaloreToCitySlug}`,
      changefreq: "weekly",
      priority: city.tier === "Tier 1" ? "0.9" : "0.8",
    });
    urls.push({
      loc: `${SITE_ORIGIN}/${city.cityToBangaloreSlug}`,
      changefreq: "weekly",
      priority: city.tier === "Tier 1" ? "0.9" : "0.8",
    });
  }
  return wrapUrlset(urls);
};

export const generateServicesSitemapXml = () => {
  const coreUrls = [
    { loc: `${SITE_ORIGIN}/`, changefreq: "daily", priority: "1.0" },
    { loc: `${SITE_ORIGIN}/about-us`, changefreq: "monthly", priority: "0.7" },
    { loc: `${SITE_ORIGIN}/contact-us`, changefreq: "monthly", priority: "0.8" },
    { loc: `${SITE_ORIGIN}/booking`, changefreq: "weekly", priority: "0.9" },
    { loc: `${SITE_ORIGIN}/faq`, changefreq: "weekly", priority: "0.7" },
    ...SERVICE_PAGES_CATALOG.map((s) => ({
      loc: `${SITE_ORIGIN}/${s.slug}`,
      changefreq: "weekly",
      priority: "0.9",
    })),
  ];

  // Include high-intent service x locality combinations across top 60 Bangalore hubs
  const comboUrls = [];
  const topLocalities = BANGALORE_100KM_LOCALITIES.slice(0, 60);
  for (const srv of SERVICE_PAGES_CATALOG) {
    for (const loc of topLocalities) {
      comboUrls.push({
        loc: `${SITE_ORIGIN}/${srv.slug}-in-${loc.slug}`,
        changefreq: "monthly",
        priority: "0.75",
      });
    }
  }
  return wrapUrlset([...coreUrls, ...comboUrls]);
};

export const BLOG_GUIDES = [
  { slug: "/faq", title: "House Shifting Cost & Transit Insurance Guide" },
  { slug: "/within-city", title: "Complete Guide to Moving Within Bangalore (100 KM Radius)" },
  { slug: "/household-shifting", title: "5-Layer Packing Checklist for Safe Apartment Shifting" },
  { slug: "/office-relocation", title: "Zero-Downtime IT & Corporate Office Relocation Playbook" },
  { slug: "/car-transport", title: "How Enclosed Hydraulic Car Carriers Protect Your Vehicle" },
  { slug: "/bike-transport", title: "Two-Wheeler Packing & RC Documentation Checklist" },
  { slug: "/storage-warehouse", title: "When to Use Climate-Controlled Household Storage in Bangalore" },
  { slug: "/seo-architecture", title: "PackYatra Pan-India Relocation Directory & Sitemap Hub" },
];

export const generateBlogSitemapXml = () => {
  const urls = BLOG_GUIDES.map((g) => ({
    loc: `${SITE_ORIGIN}${g.slug}`,
    changefreq: "monthly",
    priority: "0.7",
  }));
  return wrapUrlset(urls);
};

export const generateMasterSitemapXml = () => `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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
  <sitemap>
    <loc>${SITE_ORIGIN}/sitemap-blog.xml</loc>
    <lastmod>${LASTMOD}</lastmod>
  </sitemap>
</sitemapindex>
`;

export const getSitemapSummary = () => ({
  locationsCount: BANGALORE_100KM_LOCALITIES.length + 1,
  routesCount: INDIA_CITIES_CATALOG.length * 2,
  servicesCount: SERVICE_PAGES_CATALOG.length + 6 + SERVICE_PAGES_CATALOG.length * 60,
  blogCount: BLOG_GUIDES.length,
});
