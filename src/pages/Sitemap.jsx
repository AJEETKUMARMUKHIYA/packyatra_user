import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  FileCode2,
  ExternalLink,
  Copy,
  Check,
  Compass,
  Truck,
  HelpCircle,
  ShieldCheck,
  ArrowRight,
  Globe,
  Search,
  X,
  MapPin,
} from "lucide-react";
import { WITHIN_CITY_LOCALITIES } from "../data/withinCityLocalities.js";
import { INTERCITY_ROUTES } from "../data/intercityRoutes.js";
import { HYDERABAD_TO_BANGALORE_ROUTES } from "../data/hyderabadToBangaloreRoutes.js";
import { PATNA_TO_BANGALORE_ROUTES } from "../data/patnaToBangaloreRoutes.js";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../data/originToBangaloreCorridors.js";
import { CITY_SEO_HUBS, DISTRICT_SEO_HUBS, STATE_SEO_HUBS } from "../data/citySeoHubs.js";
import {
  getCanonicalLocationsForSitemap,
  getCanonicalRoutesForSitemap,
} from "../utils/sitemapGenerator.js";
import { usePageSeo } from "../utils/seo";
import {
  PACKYATRA_ORGANIZATION_SCHEMA,
  PACKYATRA_WEBSITE_SCHEMA,
} from "../utils/organizationSchema";
import "../styles/Sitemap.css";

const SITEMAP_DATA = [
  {
    category: "Main Portals & Shifting Tools",
    icon: Compass,
    colorClass: "blue",
    links: [
      {
        title: "Home & Quick Estimate",
        desc: "Instant relocation quotes, intra-city pricing calculator, and booking gateway.",
        path: "/",
        url: "https://packyatra.com/",
      },
      {
        title: "Within-City Packers & Movers (Bangalore)",
        desc: "Same-day intra-city shifting directory across 50 Bangalore neighbourhoods and PIN codes.",
        path: "/within-city",
        url: "https://packyatra.com/within-city",
      },
      {
        title: "Packers & Movers from Hyderabad to Bangalore",
        desc: "Intercity relocation routes across 50 Hyderabad locations to Bangalore via NH-44.",
        path: "/hyderabad-to-bangalore",
        url: "https://packyatra.com/hyderabad-to-bangalore",
      },
      {
        title: "Packers & Movers from Patna to Bangalore",
        desc: "Intercity relocation routes across 46 Patna locations to Bangalore with live GPS tracking.",
        path: "/patna-to-bangalore",
        url: "https://packyatra.com/patna-to-bangalore",
      },
      {
        title: "Packers & Movers from All 38 Bihar Districts to Bangalore",
        desc: "Direct door-to-door shifting from every Bihar district HQ (Patna, Gaya, Muzaffarpur, Darbhanga, Bhagalpur & 33 more) to Bangalore.",
        path: "/bihar-to-bangalore",
        url: "https://packyatra.com/bihar-to-bangalore",
      },
      {
        title: "Packers & Movers from All 23 West Bengal Districts to Bangalore",
        desc: "Door-to-door intercity shifting from every West Bengal district (Kolkata, Howrah, Darjeeling, Siliguri, Durgapur, Malda & 17 more) to Bangalore.",
        path: "/west-bengal-to-bangalore",
        url: "https://packyatra.com/west-bengal-to-bangalore",
      },
      {
        title: "Packers & Movers from All 36 Maharashtra Districts to Bangalore",
        desc: "Direct door-to-door shifting across all 36 Maharashtra districts (Mumbai, Pune, Nagpur, Nashik, Aurangabad, Kolhapur & 30 more) to Bangalore.",
        path: "/maharashtra-to-bangalore",
        url: "https://packyatra.com/maharashtra-to-bangalore",
      },
      {
        title: "Packers & Movers from All 11 Delhi Districts & 140+ Areas to Bangalore",
        desc: "Direct door-to-door shifting across all 11 NCT Delhi districts and major/small colonies (Dwarka, Rohini, Saket, Janakpuri, Laxmi Nagar, Okhla, Najafgarh, Narela & 130+ more) to Bangalore.",
        path: "/delhi-to-bangalore",
        url: "https://packyatra.com/delhi-to-bangalore",
      },
      {
        title: "Packers & Movers from All 75 Uttar Pradesh Districts & Areas to Bangalore",
        desc: "Door-to-door intercity shifting from all 75 UP districts and key colonies (Lucknow, Noida, Greater Noida, Ghaziabad, Kanpur, Varanasi, Prayagraj, Agra, Meerut, Gorakhpur & 180+ areas) to Bangalore.",
        path: "/up-to-bangalore",
        url: "https://packyatra.com/up-to-bangalore",
      },
      {
        title: "Packers & Movers from Goa (All Districts & Talukas) to Bangalore",
        desc: "Direct coastal & industrial shifting across North Goa and South Goa (Panaji, Margao, Vasco da Gama, Mapusa, Ponda, Porvorim, Verna & 45+ talukas/areas) to Bangalore.",
        path: "/goa-to-bangalore",
        url: "https://packyatra.com/goa-to-bangalore",
      },
      {
        title: "Packers & Movers from All 24 Jharkhand Districts & Areas to Bangalore",
        desc: "Intercity house & industrial shifting across all 24 Jharkhand districts (Ranchi, Jamshedpur, Dhanbad, Bokaro, Hazaribagh, Deoghar, Ramgarh & 40+ colonies) to Bangalore.",
        path: "/jharkhand-to-bangalore",
        url: "https://packyatra.com/jharkhand-to-bangalore",
      },
      {
        title: "Packers & Movers from All 14 Kerala Districts & Towns to Bangalore",
        desc: "Door-to-door relocation across all 14 Kerala districts (Ernakulam/Kochi, Thiruvananthapuram, Kozhikode, Thrissur, Kannur, Kottayam, Palakkad & 60+ towns) to Bangalore.",
        path: "/kerala-to-bangalore",
        url: "https://packyatra.com/kerala-to-bangalore",
      },
      {
        title: "Packers & Movers from All 38 Tamil Nadu Districts & Areas to Bangalore",
        desc: "Express shifting across all 38 Tamil Nadu districts (Coimbatore, Hosur, Madurai, Trichy, Salem, Erode, Tiruppur, Vellore, Chennai & 50+ industrial/residential belts) to Bangalore.",
        path: "/tamil-nadu-to-bangalore",
        url: "https://packyatra.com/tamil-nadu-to-bangalore",
      },
      {
        title: "Packers & Movers from All 33 Telangana Districts & Areas to Bangalore",
        desc: "Daily NH-44 container service across all 33 Telangana districts (Warangal, Karimnagar, Khammam, Nizamabad, Nalgonda, Secunderabad, ORR towns & Hyderabad) to Bangalore.",
        path: "/telangana-to-bangalore",
        url: "https://packyatra.com/telangana-to-bangalore",
      },
      {
        title: "Domestic Relocation & Pan-India Movers",
        desc: "Door-to-door intercity house shifting across 550+ Indian cities.",
        path: "/domestic-relocation",
        url: "https://packyatra.com/domestic-relocation",
      },
      {
        title: "Professional Packing & Unpacking",
        desc: "5-layer cushioned packaging, fragile crating, and room-by-room placement.",
        path: "/packing-and-moving",
        url: "https://packyatra.com/packing-and-moving",
      },
    ],
  },
  {
    category: "Relocation Services",
    icon: Truck,
    colorClass: "amber",
    links: [
      {
        title: "Household & Apartment Relocation",
        desc: "Full-service house shifting with multi-layer bubble wrap and furniture assembly.",
        path: "/household-shifting",
        url: "https://packyatra.com/household-shifting",
      },
      {
        title: "Local Shifting Within Bangalore (100 KM)",
        desc: "Affordable same-day intra-city relocation with verified crews and closed trucks.",
        path: "/local-shifting",
        url: "https://packyatra.com/local-shifting",
      },
      {
        title: "Corporate & Office Relocation",
        desc: "Weekend and overnight IT relocation with server packaging and desk mapping.",
        path: "/office-relocation",
        url: "https://packyatra.com/office-relocation",
      },
      {
        title: "Car Transport Services",
        desc: "Hydraulic enclosed car carriers for sedans, SUVs, and EVs pan-India.",
        path: "/car-transport",
        url: "https://packyatra.com/car-transport",
      },
      {
        title: "Car Shifting Services",
        desc: "Door-to-door enclosed car shifting across all Bangalore localities and 550+ Indian cities.",
        path: "/car-shifting",
        url: "https://packyatra.com/car-shifting",
      },
      {
        title: "Bike Transport Services",
        desc: "Foam-crated, wheel-locked two-wheeler transport across India.",
        path: "/bike-transport",
        url: "https://packyatra.com/bike-transport",
      },
      {
        title: "Warehousing & Secure Storage",
        desc: "24/7 CCTV-monitored climate-controlled storage for short or long-term safety.",
        path: "/storage-warehouse",
        url: "https://packyatra.com/storage-warehouse",
      },
      {
        title: "Packers & Movers Charges in India (2026 Rate Card)",
        desc: "Complete 2026 state-to-state & local relocation price guide across 28 states, 550+ cities, cars & bikes.",
        path: "/packers-and-movers-charges-india",
        url: "https://packyatra.com/packers-and-movers-charges-india",
      },
      {
        title: "Packers & Movers Charges in Bangalore",
        desc: "2026 itemized rate card for 1 RK, 1 BHK, 2 BHK, 3 BHK & vehicle shifting.",
        path: "/packers-and-movers-bangalore-charges",
        url: "https://packyatra.com/packers-and-movers-bangalore-charges",
      },
      {
        title: "PG & Hostel Shifting in Bangalore",
        desc: "Same-day budget luggage, mattress & workstation shifting for students & professionals.",
        path: "/pg-hostel-shifting-bangalore",
        url: "https://packyatra.com/pg-hostel-shifting-bangalore",
      },
      {
        title: "Mini Truck & Single-Item Shifting Bangalore",
        desc: "Closed Tata Ace & Bolero pickups for sofa, fridge & 1 RK moves across Bengaluru.",
        path: "/mini-truck-shifting-bangalore",
        url: "https://packyatra.com/mini-truck-shifting-bangalore",
      },
      {
        title: "IBA Approved Packers & Movers Bangalore",
        desc: "Claim-ready GST tax invoices & LR consignment packets for PSU bank & govt transfers.",
        path: "/iba-approved-packers-and-movers-bangalore",
        url: "https://packyatra.com/iba-approved-packers-and-movers-bangalore",
      },
    ],
  },
  {
    category: "Company & Customer Support",
    icon: HelpCircle,
    colorClass: "emerald",
    links: [
      {
        title: "About PackYatra",
        desc: "Our story, licensed fleet network, safety standards, and pan-India coverage.",
        path: "/about",
        url: "https://packyatra.com/about",
      },
      {
        title: "Frequently Asked Questions (FAQ)",
        desc: "Answers regarding pricing, insurance riders, packing cartons, and transit times.",
        path: "/faq",
        url: "https://packyatra.com/faq",
      },
      {
        title: "Contact Support & 24/7 Hotline",
        desc: "Connect directly with our central dispatch desk via phone, email, or WhatsApp.",
        path: "/contact",
        url: "https://packyatra.com/contact",
      },
    ],
  },
  {
    category: "Policies & Legal Governance",
    icon: ShieldCheck,
    colorClass: "purple",
    links: [
      {
        title: "Terms & Conditions",
        desc: "Customer service agreement, carrier obligations, liabilities, and transit terms.",
        path: "/terms-and-conditions",
        url: "https://packyatra.com/terms-and-conditions",
      },
      {
        title: "Cancellation & Refund Policy",
        desc: "Transparent advance deposit refund schedules and rescheduling guidelines.",
        path: "/refund-policy",
        url: "https://packyatra.com/refund-policy",
      },
      {
        title: "Privacy & Data Protection Policy",
        desc: "How we collect, safeguard, and handle customer contact and location data.",
        path: "/privacy-policy",
        url: "https://packyatra.com/privacy-policy",
      },
    ],
  },
  {
    category: "Origin-to-Bangalore Corridors",
    icon: Truck,
    colorClass: "blue",
    links: ORIGIN_TO_BANGALORE_CORRIDORS.map((corridor) => ({
      title: `Packers & Movers from ${corridor.corridorName} to Bangalore`,
      desc: `${corridor.routes.length} verified pickup zones across ${corridor.state} to Bangalore via ${corridor.highwayLabel}.`,
      path: `/${corridor.hubSlug}`,
      url: `https://packyatra.com/${corridor.hubSlug}`,
    })),
  },
  {
    category: "City Packers & Movers Hubs",
    icon: MapPin,
    colorClass: "blue",
    links: CITY_SEO_HUBS.map((hub) => ({
      title: `Packers and Movers in ${hub.city}, ${hub.state}`,
      desc: `Verified home, office, car & bike shifting across ${hub.nearbyAreas.slice(0, 5).join(", ")} & all ${hub.city} wards.`,
      path: `/${hub.canonicalSlug}`,
      url: `https://packyatra.com/${hub.canonicalSlug}`,
    })),
  },
  {
    category: "All-India State Packers & Movers Hubs",
    icon: Globe,
    colorClass: "emerald",
    links: STATE_SEO_HUBS.slice(0, 12).map((st) => ({
      title: `Packers and Movers in ${st.name}`,
      desc: `Complete district-by-district shifting network across ${st.name} (${st.waypoints}).`,
      path: `/${st.canonicalSlug}`,
      url: `https://packyatra.com/${st.canonicalSlug}`,
    })),
  },
];

const LOCATION_GROUPS = [
  {
    id: "state-seo-hubs",
    title: "All 36 Indian States & UTs – Packers and Movers Hubs",
    hubPath: "/packers-and-movers-jharkhand",
    hubLabel: "Explore States",
    items: STATE_SEO_HUBS.map((hub) => ({
      id: `state-${hub.slug}`,
      name: `Packers and Movers in ${hub.name}`,
      meta: `${hub.districtCount ? `${hub.districtCount} Districts · ` : ""}PIN ${hub.pincode} · From ₹${hub.startingPrice.toLocaleString("en-IN")}`,
      path: `/${hub.canonicalSlug}`,
      searchText: `packers and movers ${hub.name} ${hub.waypoints} ${hub.nearbyAreas.join(" ")}`,
    })),
  },
  {
    id: "district-seo-hubs",
    title: "All Indian Districts & Cities – Packers and Movers Directory",
    hubPath: "/packers-and-movers-bihar",
    hubLabel: "All Districts",
    items: DISTRICT_SEO_HUBS.map((hub) => ({
      id: `dist-${hub.slug}`,
      name: `Packers and Movers in ${hub.city}, ${hub.state}`,
      meta: `${hub.category} · PIN ${hub.pincode} · From ₹${hub.startingPrice.toLocaleString("en-IN")}`,
      path: `/${hub.canonicalSlug}`,
      searchText: `packers and movers ${hub.city} ${hub.state} ${hub.pincode}`,
    })),
  },
  {
    id: "city-seo-hubs",
    title: "Major City Packers and Movers Hubs",
    hubPath: "/sitemap",
    hubLabel: "All Cities",
    items: CITY_SEO_HUBS.map((hub) => ({
      id: `city-${hub.slug}`,
      name: `Packers and Movers ${hub.city} (${hub.state})`,
      meta: `${hub.zone} · PIN ${hub.pincode} · From ₹${hub.startingPrice.toLocaleString("en-IN")}`,
      path: `/${hub.canonicalSlug}`,
      searchText: `packers and movers ${hub.city} ${hub.state} ${hub.nearbyAreas.join(" ")}`,
    })),
  },
  {
    id: "within-city-bangalore",
    title: "Within-City Packers and Movers in Bangalore",
    hubPath: "/within-city",
    hubLabel: "Bangalore Hub",
    items: WITHIN_CITY_LOCALITIES.map((loc) => ({
      id: `wc-${loc.slug}`,
      name: `Packers & Movers in ${loc.name}, Bangalore`,
      meta: `${loc.zone} · PIN ${loc.pincode} · From ₹${loc.startingPrice.toLocaleString("en-IN")}`,
      path: `/within-city/${loc.slug}`,
      searchText: `${loc.name} ${loc.zone} ${loc.pincode} within-city bangalore`,
    })),
  },
  {
    id: "bangalore-to-intercity",
    title: "Intercity Packers and Movers from Bangalore",
    hubPath: "/#intercity-routes",
    hubLabel: "All Intercity Routes",
    items: INTERCITY_ROUTES.map((route) => ({
      id: `ic-${route.slug}`,
      name: route.title,
      meta: `${route.state} · ${route.distanceKm.toLocaleString("en-IN")} km · ${route.transitDays}`,
      path: `/${route.slug}`,
      searchText: `${route.destination} ${route.state} bangalore to ${route.destination}`,
    })),
  },
  {
    id: "hyderabad-to-bangalore",
    title: "Hyderabad Locations to Bangalore",
    hubPath: "/hyderabad-to-bangalore",
    hubLabel: "Hyderabad Hub",
    items: HYDERABAD_TO_BANGALORE_ROUTES.map((route) => ({
      id: `hyd-${route.slug}`,
      name: route.title,
      meta: `${route.zone} · PIN ${route.pincode} · ${route.distanceKm} km`,
      path: `/${route.slug}`,
      searchText: `${route.originLocation} ${route.zone} ${route.pincode} hyderabad to bangalore`,
    })),
  },
  {
    id: "patna-to-bangalore",
    title: "Patna Locations to Bangalore",
    hubPath: "/patna-to-bangalore",
    hubLabel: "Patna Hub",
    items: PATNA_TO_BANGALORE_ROUTES.map((route) => ({
      id: `pat-${route.slug}`,
      name: route.title,
      meta: `${route.zone} · PIN ${route.pincode} · ${route.distanceKm.toLocaleString("en-IN")} km`,
      path: `/${route.slug}`,
      searchText: `${route.originLocation} ${route.zone} ${route.pincode} patna to bangalore`,
    })),
  },
  ...ORIGIN_TO_BANGALORE_CORRIDORS.map((corridor) => ({
    id: `corr-${corridor.id}`,
    title: `${corridor.corridorName} Locations to Bangalore`,
    hubPath: `/${corridor.hubSlug}`,
    hubLabel: `${corridor.corridorName} Hub`,
    items: corridor.routes.map((route) => ({
      id: `${corridor.id}-${route.slug}`,
      name: route.title,
      meta: `${route.zone} · PIN ${route.pincode} · ${route.distanceKm.toLocaleString("en-IN")} km`,
      path: route.canonicalPath || `/${route.slug}`,
      searchText: `${route.name} ${route.zone} ${route.pincode} ${corridor.corridorName} ${corridor.state} to bangalore`,
    })),
  })),
  {
    id: "bangalore-100km-localities",
    title: "Bangalore 100 KM Belt – Extended Localities & Satellite Towns",
    hubPath: "/within-city",
    hubLabel: "Bangalore Hub",
    items: getCanonicalLocationsForSitemap().map((loc) => ({
      id: `b100-${loc.slug}`,
      name: `Packers and Movers in ${loc.name}`,
      meta: `${loc.zone} · PIN ${loc.pincode} · From ₹${loc.startingPrice.toLocaleString("en-IN")}`,
      path: `/${loc.seoSlug}`,
      searchText: `${loc.name} ${loc.zone} ${loc.district} ${loc.pincode}`,
    })),
  },
  {
    id: "pan-india-routes",
    title: "Pan-India Intercity & Metro-to-Metro Shifting Routes",
    hubPath: "/packers-and-movers-charges-india",
    hubLabel: "India Shifting Charges",
    items: getCanonicalRoutesForSitemap().map((r) => ({
      id: `route-${r.slug}`,
      name: r.slug
        .replace(/-packers-and-movers$/, "")
        .split("-")
        .map((w) => (w === "to" ? "to" : w.charAt(0).toUpperCase() + w.slice(1)))
        .join(" "),
      meta: `Intercity Door-to-Door · GPS & Car Carrier`,
      path: `/${r.slug}`,
      searchText: `${r.slug.replace(/-/g, " ")}`,
    })),
  },
];

const TOTAL_LOCATION_URLS = LOCATION_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);

const Sitemap = () => {
  const [copied, setCopied] = useState(false);
  const [locationQuery, setLocationQuery] = useState("");
  const [collapsedGroups, setCollapsedGroups] = useState({
    "bangalore-100km-localities": true,
    "pan-india-routes": true,
  });

  usePageSeo(
    {
      title: "HTML & XML Sitemap – All Locations & Routes | PackYatra",
      description: `Browse ${TOTAL_LOCATION_URLS}+ PackYatra relocation routes, Bangalore within-city localities, intercity hubs, quote calculators, and customer support pages.`,
      keywords:
        "packyatra sitemap, all locations packers and movers, bangalore within city routes, intercity shifting directory, sitemap xml",
      canonicalPath: "/sitemap",
      jsonLd: {
        "@context": "https://schema.org",
        "@graph": [
          PACKYATRA_ORGANIZATION_SCHEMA,
          PACKYATRA_WEBSITE_SCHEMA,
          {
            "@type": "WebPage",
            "@id": "https://packyatra.com/sitemap#webpage",
            name: "PackYatra Sitemap",
            description:
              "Comprehensive index of all PackYatra pages, relocation services, Bangalore localities, and pan-India routes to Bangalore.",
            url: "https://packyatra.com/sitemap",
            isPartOf: { "@id": "https://packyatra.com/#website" },
            breadcrumb: {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Home",
                  item: "https://packyatra.com/",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Sitemap",
                  item: "https://packyatra.com/sitemap",
                },
              ],
            },
          },
        ],
      },
    },
    []
  );

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredGroups = useMemo(() => {
    const q = locationQuery.trim().toLowerCase();
    if (!q) return LOCATION_GROUPS;
    return LOCATION_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.searchText.toLowerCase().includes(q) ||
          item.path.toLowerCase().includes(q)
      ),
    })).filter((group) => group.items.length > 0);
  }, [locationQuery]);

  const filteredCount = useMemo(
    () => filteredGroups.reduce((sum, g) => sum + g.items.length, 0),
    [filteredGroups]
  );

  const allCollapsed = useMemo(
    () =>
      filteredGroups.length > 0 &&
      filteredGroups.every((g) => Boolean(collapsedGroups[g.id])),
    [filteredGroups, collapsedGroups]
  );

  const handleToggleGroup = (groupId) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const handleToggleAllGroups = () => {
    if (allCollapsed) {
      setCollapsedGroups({});
    } else {
      const next = {};
      filteredGroups.forEach((g) => {
        next[g.id] = true;
      });
      setCollapsedGroups(next);
    }
  };

  const handleCopyXmlUrl = () => {
    const sitemapUrl = `${window.location.origin}/sitemap.xml`;
    navigator.clipboard.writeText(sitemapUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="sitemap-page">
      {/* Hero Header */}
      <header className="sitemap-hero">
        <div className="sitemap-hero-container">
          <div className="sitemap-badge">
            <Globe size={14} />
            <span>Search Engine &amp; User Directory</span>
          </div>
          <h1 className="sitemap-title">Website Sitemap &amp; Navigation</h1>
          <p className="sitemap-subtitle">
            Browse through all {TOTAL_LOCATION_URLS}+ verified location routes,
            moving quote calculators, relocation services, support hotlines, and
            regulatory policies across PackYatra.
          </p>
        </div>
      </header>

      {/* XML Sitemap Quick Access Bar */}
      <section className="sitemap-xml-banner" aria-label="Machine Readable Sitemap">
        <div className="sitemap-xml-card">
          <div className="sitemap-xml-left">
            <div className="sitemap-xml-icon">
              <FileCode2 size={24} />
            </div>
            <div className="sitemap-xml-text">
              <h3>Search Engine XML Sitemap</h3>
              <p>
                Standardized sitemaps.org XML schema indexing all{" "}
                {TOTAL_LOCATION_URLS}+ location pages for Google and Bing crawlers.
              </p>
            </div>
          </div>
          <div className="sitemap-xml-actions">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="btn-xml-view"
              title="Open raw sitemap.xml in a new tab"
            >
              <ExternalLink size={16} />
              <span>View sitemap.xml</span>
            </a>
            <button
              type="button"
              onClick={handleCopyXmlUrl}
              className="btn-xml-copy"
              title="Copy public URL of sitemap.xml to clipboard"
            >
              {copied ? <Check size={16} color="#059669" /> : <Copy size={16} />}
              <span>{copied ? "Copied URL!" : "Copy Link"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Directory Grids */}
      <div className="sitemap-container">
        <div className="sitemap-grid">
          {SITEMAP_DATA.map((section, idx) => {
            const SectionIcon = section.icon;
            return (
              <section key={idx} className="sitemap-section-card">
                <div className="sitemap-section-header">
                  <div className={`sitemap-header-icon ${section.colorClass}`}>
                    <SectionIcon size={20} />
                  </div>
                  <h2>{section.category}</h2>
                </div>

                <ul className="sitemap-links-list">
                  {section.links.map((item, itemIdx) => (
                    <li key={itemIdx}>
                      <Link to={item.path} className="sitemap-link-item">
                        <div className="sitemap-link-content">
                          <div className="sitemap-link-title">
                            <span>{item.title}</span>
                          </div>
                          <div className="sitemap-link-desc">{item.desc}</div>
                          <div className="sitemap-link-url">{item.url}</div>
                        </div>
                        <ArrowRight size={16} className="sitemap-link-arrow" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        {/* Complete All-Locations & Routes Index */}
        <section
          className="sitemap-locations-section"
          aria-label="All Locations and Route Pages Directory"
        >
          <div className="sitemap-locations-toolbar">
            <div className="sitemap-locations-heading">
              <h2>All Relocation Locations &amp; Route Directory</h2>
              <p>
                Showing {filteredCount} of {TOTAL_LOCATION_URLS} location-specific
                SEO landing pages across {filteredGroups.length} corridor groups.
              </p>
            </div>

            <div className="sitemap-locations-controls">
              <div className="sitemap-search-box">
                <Search size={15} className="sitemap-search-icon" />
                <input
                  type="text"
                  value={locationQuery}
                  onChange={(e) => setLocationQuery(e.target.value)}
                  placeholder="Search city, area, state, or PIN..."
                  aria-label="Filter sitemap locations"
                  className="sitemap-search-input"
                />
                {locationQuery && (
                  <button
                    type="button"
                    onClick={() => setLocationQuery("")}
                    className="sitemap-search-clear"
                    aria-label="Clear location search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleToggleAllGroups}
                className="sitemap-toggle-all-btn"
              >
                {allCollapsed ? "Expand All Groups" : "Collapse All Groups"}
              </button>
            </div>
          </div>

          {filteredGroups.length === 0 ? (
            <div className="sitemap-locations-empty">
              No relocation locations matched "{locationQuery}". Try another city,
              locality, or PIN code.
            </div>
          ) : (
            <div className="sitemap-groups-stack">
              {filteredGroups.map((group) => {
                const isCollapsed =
                  !locationQuery.trim() && Boolean(collapsedGroups[group.id]);

                return (
                  <article key={group.id} className="sitemap-group-card">
                    <div className="sitemap-group-header">
                      <button
                        type="button"
                        onClick={() => handleToggleGroup(group.id)}
                        className="sitemap-group-title-btn"
                        aria-expanded={!isCollapsed}
                      >
                        <MapPin size={17} color="#2563eb" />
                        <h3>{group.title}</h3>
                        <span className="sitemap-group-count">
                          · {group.items.length} Locations
                        </span>
                      </button>

                      <div className="sitemap-group-actions">
                        <Link
                          to={group.hubPath}
                          className="sitemap-group-hub-link"
                        >
                          <span>{group.hubLabel}</span>
                          <ArrowRight size={14} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleToggleGroup(group.id)}
                          className="sitemap-group-collapse-btn"
                          aria-label={
                            isCollapsed
                              ? `Expand ${group.title}`
                              : `Collapse ${group.title}`
                          }
                        >
                          {isCollapsed ? "+" : "−"}
                        </button>
                      </div>
                    </div>

                    {!isCollapsed && (
                      <div className="sitemap-location-grid">
                        {group.items.map((item) => (
                          <Link
                            key={item.id}
                            to={item.path}
                            className="sitemap-location-link"
                          >
                            <span className="sitemap-location-name">
                              {item.name}
                            </span>
                            <span className="sitemap-location-meta">
                              {item.meta}
                            </span>
                            <span className="sitemap-location-url">
                              https://packyatra.com{item.path}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Footer Meta Box */}
        <div className="sitemap-meta-box">
          <div className="sitemap-meta-col">
            <ShieldCheck size={22} color="#2563eb" />
            <div>
              <div className="sitemap-meta-title">Verified Protocol &amp; Standards</div>
              <div className="sitemap-meta-subtitle">
                Conforms to Sitemaps XML 0.9 protocol and W3C ISO-8601 timestamps.
              </div>
            </div>
          </div>
          <div className="sitemap-meta-col">
            <span style={{ fontSize: "13px", color: "#64748b" }}>
              Last Synchronized: <strong>2026-12-20</strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sitemap;
