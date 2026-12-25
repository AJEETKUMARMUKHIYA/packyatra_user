// src/utils/programmaticSeoEngine.js
// Unified Programmatic SEO Engine for PackYatra Relocation Private Limited (https://packyatra.com)
// Generates unique 1500-2500 word SEO pages, 15 FAQs, 8 Schema.org types, Local SEO entities,
// internal links, OpenGraph/Twitter tags, and exact JSON output structure.

import {
  BANGALORE_100KM_LOCALITIES,
  findBangalore100KmLocality,
  toLocalitySlug,
} from "../data/bangalore100kmLocalities.js";
import {
  INDIA_CITIES_CATALOG,
  findIndiaCityBySlug,
  parseProgrammaticRouteSlug,
} from "../data/indiaCitiesCatalog.js";
import {
  SERVICE_PAGES_CATALOG,
  findServicePageBySlug,
} from "../data/servicePagesCatalog.js";
import { WITHIN_CITY_LOCALITIES } from "../data/withinCityLocalities.js";
import { INTERCITY_ROUTES } from "../data/intercityRoutes.js";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../data/originToBangaloreCorridors.js";
import {
  PAN_INDIA_CORRIDORS,
  findPanIndiaCorridorBySlug,
} from "../data/panIndiaCorridors.js";
import {
  ALL_INDIA_SEO_HUBS,
  CITY_SEO_HUBS,
  DISTRICT_SEO_HUBS,
  STATE_SEO_HUBS,
  findCitySeoHubBySlug,
} from "../data/citySeoHubs.js";
import {
  PACKYATRA_ORGANIZATION_SCHEMA,
  PACKYATRA_SOCIAL_SAME_AS,
  PACKYATRA_WEBSITE_SCHEMA,
} from "./organizationSchema.js";

const WITHIN_CITY_SLUG_SET = new Set(WITHIN_CITY_LOCALITIES.map((l) => l.slug));
const PRIMARY_OUTBOUND_ROUTE_SET = new Set(
  INTERCITY_ROUTES.map((r) => r.slug.replace(/^bangalore-to-/, ""))
);
const PRIMARY_INBOUND_CORRIDOR_SET = new Set([
  "hyderabad",
  "patna",
  ...ORIGIN_TO_BANGALORE_CORRIDORS.map((c) =>
    c.hubSlug.replace(/-to-bangalore$/, "")
  ),
]);
const ROUTE_CITY_ALIAS_MAP = {
  gurugram: "gurgaon",
  prayagraj: "allahabad",
  "new-delhi": "delhi",
  puducherry: "pondicherry",
};

const BANGALORE_100KM_SLUG_SET = new Set(BANGALORE_100KM_LOCALITIES.map((l) => l.slug));

const resolveCanonicalBangaloreLocation = (areaName) => {
  const s = toLocalitySlug(areaName);
  if (WITHIN_CITY_SLUG_SET.has(s)) {
    return { name: areaName, slug: `/within-city/${s}` };
  }
  if (BANGALORE_100KM_SLUG_SET.has(s)) {
    return { name: areaName, slug: `/packers-and-movers-in-${s}` };
  }
  return null;
};

const resolveCanonicalRoutePath = (cityObj, direction) => {
  const canonicalCitySlug = ROUTE_CITY_ALIAS_MAP[cityObj.slug] || cityObj.slug;
  if (direction === "bangalore-to-india") {
    if (PRIMARY_OUTBOUND_ROUTE_SET.has(canonicalCitySlug)) {
      return `/bangalore-to-${canonicalCitySlug}`;
    }
    return `/bangalore-to-${canonicalCitySlug}-packers-and-movers`;
  }
  if (PRIMARY_INBOUND_CORRIDOR_SET.has(canonicalCitySlug)) {
    return `/${canonicalCitySlug}-to-bangalore`;
  }
  return `/${canonicalCitySlug}-to-bangalore-packers-and-movers`;
};

const ORIGIN_SITE = "https://packyatra.com";
const COMPANY_NAME = "PackYatra Relocation Pvt. Ltd.";
const BRAND_NAME = "PackYatra";
const PHONE = "08047291107";
const EMAIL = "support@packyatra.com";

const hashSeed = (str) => {
  let h = 2166136261;
  for (let i = 0; i < String(str).length; i += 1) {
    h ^= String(str).charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
};

const pickVariant = (options, seed, offset = 0) =>
  options[(seed + offset) % options.length];

const formatInr = (num) => `₹${Number(num).toLocaleString("en-IN")}`;

export const MANDATORY_INTERNAL_LINKS = [
  { label: "Household Shifting", path: "/household-shifting" },
  { label: "Office Relocation", path: "/office-relocation" },
  { label: "Car Shifting Services", path: "/car-shifting" },
  { label: "Car Transport", path: "/car-transport" },
  { label: "Bike Transport", path: "/bike-transport" },
  { label: "Storage & Warehousing", path: "/storage-warehouse" },
  { label: "India Shifting Charges", path: "/packers-and-movers-charges-india" },
  { label: "Contact Us", path: "/contact" },
  { label: "About Us", path: "/about" },
];

export const ALL_SERVICE_INTERNAL_LINKS = [
  ...MANDATORY_INTERNAL_LINKS,
  { label: "Local Shifting", path: "/local-shifting" },
  { label: "Domestic Relocation", path: "/domestic-relocation" },
  { label: "Packing & Moving", path: "/packing-and-moving" },
  { label: "Loading & Unloading", path: "/loading-and-unloading" },
  { label: "Bangalore Shifting Charges", path: "/packers-and-movers-bangalore-charges" },
  { label: "PG & Hostel Shifting Bangalore", path: "/pg-hostel-shifting-bangalore" },
  { label: "Mini Truck Shifting Bangalore", path: "/mini-truck-shifting-bangalore" },
  { label: "IBA Approved Movers Bangalore", path: "/iba-approved-packers-and-movers-bangalore" },
];

// Build transparent pricing tiers based on starting base price & distance
export const buildPricingMatrix = (basePrice, isIntercity = false, distanceKm = 15) => {
  const b1 = Number(basePrice);
  const mult = isIntercity ? 1 : 1;
  return [
    {
      moveType: "1 RK / PG / Studio Shifting",
      localOrTransit: isIntercity ? "Part-Load / Shared Container" : "Tata Ace / 8 ft Closed Van",
      range: `${formatInr(Math.round(b1 * 0.85 * mult))} – ${formatInr(Math.round(b1 * 1.25 * mult))}`,
      crew: "2 Trained Movers",
    },
    {
      moveType: "1 BHK Home Shifting",
      localOrTransit: isIntercity ? "Dedicated 10–14 ft Container" : "Bolero / 10 ft Closed Truck",
      range: `${formatInr(b1)} – ${formatInr(Math.round(b1 * 1.55))}`,
      crew: "3 Relocation Specialists",
    },
    {
      moveType: "2 BHK Family Shifting",
      localOrTransit: isIntercity ? "Dedicated 14–17 ft Container" : "14 ft Weatherproof Container",
      range: `${formatInr(Math.round(b1 * 1.55))} – ${formatInr(Math.round(b1 * 2.35))}`,
      crew: "4 Specialists + Move Captain",
    },
    {
      moveType: "3 BHK / Villa Relocation",
      localOrTransit: isIntercity ? "19–22 ft Heavy Closed Carrier" : "17–19 ft Closed Container",
      range: `${formatInr(Math.round(b1 * 2.35))} – ${formatInr(Math.round(b1 * 3.6))}`,
      crew: "6 Specialists + Supervisor",
    },
    {
      moveType: "Office / Commercial Move",
      localOrTransit: "IT Crate Fleet + Anti-Static Packing",
      range: `${formatInr(Math.round(b1 * 1.9))} – ${formatInr(Math.round(b1 * 4.5))}`,
      crew: "Dedicated Night / Weekend Crew",
    },
    {
      moveType: "Bike Transport (Two-Wheeler)",
      localOrTransit: isIntercity ? "Foam-Crated Wheel-Locked Carrier" : "Same-Day Enclosed Van",
      range: isIntercity
        ? `${formatInr(2800 + Math.round(distanceKm * 2.1))} – ${formatInr(4500 + Math.round(distanceKm * 2.6))}`
        : `${formatInr(1800)} – ${formatInr(3200)}`,
      crew: "Vehicle Handling Team",
    },
    {
      moveType: "Car Transport (Sedan / SUV)",
      localOrTransit: isIntercity ? "Hydraulic Enclosed Car Carrier" : "Single-Car Flatbed / Enclosed",
      range: isIntercity
        ? `${formatInr(6500 + Math.round(distanceKm * 4.2))} – ${formatInr(11000 + Math.round(distanceKm * 5.8))}`
        : `${formatInr(3500)} – ${formatInr(6000)}`,
      crew: "Certified Car Carrier Driver",
    },
  ];
};

// Build 15 unique FAQs dynamically per page context
export const build15Faqs = (ctx) => {
  const {
    location,
    city,
    district,
    state,
    pincode,
    routeFrom,
    routeTo,
    isIntercity,
    distanceKm,
    transitTime,
    basePrice,
    nearbyAreas,
    landmarks,
  } = ctx;

  const targetLabel = isIntercity ? `${routeFrom} to ${routeTo}` : `${location}, ${city}`;
  const price1Bhk = `${formatInr(basePrice)} – ${formatInr(Math.round(basePrice * 1.55))}`;
  const price2Bhk = `${formatInr(Math.round(basePrice * 1.55))} – ${formatInr(Math.round(basePrice * 2.35))}`;
  const price3Bhk = `${formatInr(Math.round(basePrice * 2.35))} – ${formatInr(Math.round(basePrice * 3.6))}`;
  const carCost = isIntercity
    ? `${formatInr(6500 + Math.round(distanceKm * 4.2))} – ${formatInr(11000 + Math.round(distanceKm * 5.8))}`
    : `${formatInr(3500)} – ${formatInr(6000)}`;
  const bikeCost = isIntercity
    ? `${formatInr(2800 + Math.round(distanceKm * 2.1))} – ${formatInr(4500 + Math.round(distanceKm * 2.6))}`
    : `${formatInr(1800)} – ${formatInr(3200)}`;
  const nearbyTxt = nearbyAreas.slice(0, 3).join(", ") || "surrounding corridors";
  const landmarkTxt = landmarks[0] || location;

  return [
    {
      q: isIntercity
        ? `What are packers and movers charges from ${routeFrom} to ${routeTo}?`
        : `What are packers and movers charges in ${location} (${pincode})?`,
      a: `PackYatra Relocation Private Limited offers transparent moving rates for ${targetLabel} starting from ${formatInr(Math.round(basePrice * 0.85))} for compact studio/PG loads and ${price1Bhk} for 1 BHK homes. Final pricing depends on inventory volume, packing layer grade, floor access, and vehicle size, with zero hidden charges.`,
    },
    {
      q: `How much does 1 BHK shifting cost ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location}`}?`,
      a: `A complete 1 BHK household relocation ${isIntercity ? `between ${routeFrom} and ${routeTo} (${distanceKm} km)` : `around ${location} and ${nearbyTxt}`} typically costs ${price1Bhk}. This covers 5-layer packing cartons, loading, closed-container transport, unloading, and basic bed/appliance placement.`,
    },
    {
      q: `How much does 2 BHK shifting cost ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location}`}?`,
      a: `For a standard 2 BHK apartment or independent house ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location} (${district})`}, shifting charges range between ${price2Bhk}, including a 4-member verified crew, modular furniture dismantling/reassembly, and dedicated container transit.`,
    },
    {
      q: `How much does 3 BHK or villa relocation cost in ${location}?`,
      a: `A 3 BHK flat or villa shift ${isIntercity ? `along the ${routeFrom}–${routeTo} corridor` : `in ${location} near ${landmarkTxt}`} costs approximately ${price3Bhk}, utilizing a 17–22 ft weatherproof container, wardrobe cartons, crockery crates, and a dedicated site supervisor.`,
    },
    {
      q: `How much does car shifting and car transport cost ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location}`}?`,
      a: `Enclosed hydraulic car carrier shifting for ${targetLabel} ranges from ${carCost} depending on vehicle segment (hatchback, sedan, SUV, or EV). We deploy single-bay enclosed containers and double-deck hydraulic carriers with 4-point wheel-lock harnesses, 360-degree digital inspection, and zero-km odometer delivery.`,
    },
    {
      q: `What are two-wheeler and bike transport charges in ${location}?`,
      a: `Bike and scooter shifting ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `across ${location} and ${city}`} costs ${bikeCost}. Each two-wheeler is wrapped in foam sheets, bubble cushion, and corrugated guards with mirrors detached and fuel safely drained per transport norms.`,
    },
    {
      q: `How long will the moving process take ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location}`}?`,
      a: isIntercity
        ? `Door-to-door transit from ${routeFrom} (${state}) to ${routeTo} across ${distanceKm} km takes ${transitTime} in a dedicated GPS-tracked container, while part-load shared trucks deliver within ${transitTime} plus 1–2 consolidation days.`
        : `Local and 100 km radius shifts in ${location} (${pincode}) are typically completed same-day within ${transitTime}, including packing, loading, highway/ring-road transit, and unloading.`,
    },
    {
      q: `Do you provide transit insurance for moves in ${location}?`,
      a: `Yes. Every PackYatra shipment for ${targetLabel} includes comprehensive all-risk transit insurance options covering accidental damage, road contingencies, and weather events, backed by fast digital claim documentation.`,
    },
    {
      q: `Are GST bills provided for corporate reimbursement in ${location}?`,
      a: `Yes. ${COMPANY_NAME} issues official GST-compliant tax invoices, itemized consignment notes (LR/bilti), and payment receipts accepted by IT firms, MNCs, banks, and government departments across ${state}.`,
    },
    {
      q: `What packing materials do PackYatra movers use in ${location}?`,
      a: `We deploy a 5-layer protection system: heavy-duty 5-ply corrugated boxes, high-density air-bubble wrap, EPE foam sheets, edge-corner protectors, and waterproof stretch film—plus custom wooden crating for glass tables, LED TVs, and marble idols.`,
    },
    {
      q: `Do you offer part-load or shared truck services for ${targetLabel}?`,
      a: `Yes. If you have 5–20 cartons, PG luggage, a mattress, or single appliances, our part-load / shared container option lets you pay strictly for the cubic feet used along ${isIntercity ? `${routeFrom}–${routeTo}` : `${location} and ${nearbyTxt}`}.`,
    },
    {
      q: `Can you handle gated society permissions, elevator padding, and weekend shifting in ${location}?`,
      a: `Yes. Our local ${location} dispatch team coordinates with RWA/society management for gated-community entry passes, service-lift booking, and wall/floor runners—including Saturdays, Sundays, and public holidays.`,
    },
    {
      q: `Do you provide short-term or long-term storage and warehousing near ${location}?`,
      a: `Yes. PackYatra operates 24/7 CCTV-monitored, pest-controlled, palletized storage warehouses accessible from ${location} and ${city}. You can store household goods or office inventory weekly or monthly with on-demand doorstep redelivery.`,
    },
    {
      q: `How can I track my shipment and contact support during transit?`,
      a: `You receive live GPS vehicle tracking links, a dedicated Move Coordinator's direct phone number, and 24/7 support at ${PHONE} or ${EMAIL} from pickup in ${routeFrom || location} until final unloading.`,
    },
    {
      q: `How do I book PackYatra Packers and Movers in ${location} and what is the rescheduling policy?`,
      a: `You can calculate an instant quote directly on https://packyatra.com, confirm your slot with a nominal booking token, and enjoy free move-date rescheduling when notified 24 hours prior to dispatch.`,
    },
  ];
};

// Build 8 Schema.org entities in a unified @graph
export const buildCompleteSchemaGraph = ({
  seoTitle,
  metaDescription,
  canonicalUrl,
  location,
  city,
  district,
  state,
  pincode,
  routeFrom,
  routeTo,
  lat,
  lon,
  basePrice,
  breadcrumbs,
  faqs,
}) => {
  const areaServedName = routeFrom && routeTo ? `${routeFrom} to ${routeTo}` : `${location}, ${district}, ${state}`;

  const schemaAreaList = routeFrom && routeTo
    ? [{ "@type": "Place", name: routeFrom }, { "@type": "Place", name: routeTo }, { "@type": "Country", name: "India" }]
    : [{ "@type": "Place", name: areaServedName }, { "@type": "Country", name: "India" }];

  return {
    "@context": "https://schema.org",
    "@graph": [
      PACKYATRA_ORGANIZATION_SCHEMA,
      PACKYATRA_WEBSITE_SCHEMA,
      {
        "@type": "MovingCompany",
        "@id": `${canonicalUrl}#movingcompany`,
        name: `${BRAND_NAME} – Packers and Movers in ${location}`,
        image: `${ORIGIN_SITE}/Images/moving-team.webp`,
        url: canonicalUrl,
        telephone: PHONE,
        areaServed: schemaAreaList,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${location} Dispatch Hub`,
          addressLocality: city,
          addressRegion: state,
          postalCode: pincode || "560001",
          addressCountry: "IN",
        },
        geo: lat && lon ? { "@type": "GeoCoordinates", latitude: lat, longitude: lon } : undefined,
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        parentOrganization: { "@id": `${ORIGIN_SITE}/#organization` },
        sameAs: PACKYATRA_SOCIAL_SAME_AS,
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        name: seoTitle,
        serviceType: "Packers and Movers, Household Shifting, Office Relocation & Vehicle Transport",
        description: metaDescription,
        url: canonicalUrl,
        provider: { "@id": `${canonicalUrl}#movingcompany` },
        areaServed: schemaAreaList,
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: String(basePrice),
          availability: "https://schema.org/InStock",
          url: canonicalUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((b, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: b.name,
          item: b.path.startsWith("http") ? b.path : `${ORIGIN_SITE}${b.path}`,
        })),
      },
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
    ],
  };
};

const getRegionalLogisticsNote = ({ state = "", city = "", location = "" }) => {
  const txt = `${state} ${city} ${location}`.toLowerCase();
  if (/delhi|noida|gurgaon|gurugram|faridabad|ghaziabad|haryana|uttar pradesh|lucknow|chandigarh|punjab|jaipur|rajasthan/.test(txt)) {
    return "Across Delhi NCR and North India expressways, commercial heavy-truck movement follows MCD no-entry windows and green-tax/FASTag toll protocols, so our dispatch team stages shuttle mini-vans for daytime society loading and transitions onto line-haul containers after dusk.";
  }
  if (/mumbai|pune|thane|navi mumbai|maharashtra|gujarat|ahmedabad|surat|goa/.test(txt)) {
    return "For Mumbai Metropolitan, Pune IT societies, and coastal Western routes, our crew handles RWA moving-permit NOCs, padded service-elevator protection, and extra stretch-film monsoon waterproofing across Ghat and coastal expressways.";
  }
  if (/bihar|patna|jharkhand|ranchi|west bengal|kolkata|odisha|bhubaneswar|assam/.test(txt)) {
    return "Along Eastern India highway belts and river-bridge crossings, our closed containers operate with scheduled highway buffer windows, double-strapped wooden crating, and live GPS updates right up to doorstep handover.";
  }
  if (/hyderabad|telangana|chennai|tamil nadu|kerala|kochi|andhra|karnataka|bangalore/.test(txt)) {
    return "Across South India's IT and coastal corridors, we coordinate gated-apartment security passes, weekend shifting slots, and moisture-barrier stretch wrapping suited for Deccan highways and humid coastal weather.";
  }
  return "Our regional dispatch supervisors pre-verify apartment elevator bookings, narrow approach lanes, and interstate toll documentation so loading starts right on time with zero hidden transit delays.";
};

// Generate rich 1500-2500 word unique content sections for any page type
const build18ContentSections = (ctx) => {
  const {
    pageType,
    location,
    city,
    district,
    state,
    pincode,
    routeFrom,
    routeTo,
    landmarks,
    nearbyAreas,
    localSeo,
    category,
    zone,
    taluk,
    distanceKm,
    transitTime,
    basePrice,
    highwayCorridor,
    waypoints,
    dispatchHub,
    serviceObj,
    seed,
  } = ctx;

  const isIntercity =
    pageType === "bangalore-to-india" ||
    pageType === "india-to-bangalore" ||
    pageType === "pan-india-route";
  const isCityHub = pageType === "city-hub";
  const isService = pageType === "service" || pageType === "service-in-locality";
  const targetLabel = isIntercity ? `${routeFrom} to ${routeTo}` : `${location}, ${city}`;
  const lmText = landmarks.join(", ");
  const nearbyText = nearbyAreas.join(", ");
  const schoolsTxt = localSeo.schools.join(", ");
  const collegesTxt = localSeo.colleges.join(", ");
  const hospitalsTxt = localSeo.hospitals.join(", ");
  const metroTxt = localSeo.metroStations.join(", ");
  const busTxt = localSeo.busStations.join(", ");
  const railTxt = localSeo.railwayStations.join(", ");
  const techTxt = localSeo.techParks.join(", ");
  const indTxt = localSeo.industrialZones.join(", ");
  const mallTxt = localSeo.shoppingMalls.join(", ");
  const citiesTxt = localSeo.nearbyCities.join(", ");

  const introLead = pickVariant(
    [
      `Relocating your home, apartment, corporate office, or personal vehicle ${isIntercity ? `between ${routeFrom} and ${routeTo}` : `within or around ${location}, ${district}`} demands disciplined planning, multi-layer protective materials, and a route-familiar crew.`,
      `Moving across ${isIntercity ? `the ${distanceKm}-kilometer ${routeFrom} to ${routeTo} corridor` : `${location} (${pincode}) and neighboring hubs of ${city}`} requires precision scheduling, society clearance expertise, and reliable closed-container fleets.`,
      `Whether you are planning a family apartment move, a corporate IT workstation transfer, or vehicle transportation ${isIntercity ? `from ${routeFrom} (${state}) to ${routeTo}` : `in ${location} (${zone})`}, ${COMPANY_NAME} delivers verified, insurance-backed shifting at transparent upfront rates.`,
    ],
    seed,
    0
  );

  const areaVerb = pickVariant(
    [
      "thriving residential and commercial ecosystem",
      "rapidly expanding urban and logistics hub",
      "high-demand relocation corridor",
    ],
    seed,
    1
  );

  const packingStyle = pickVariant(
    [
      "five-layer armored cushioning combining 5-ply heavy-duty corrugated cartons, high-density air-bubble wrap, EPE foam sheets, edge guards, and moisture-proof stretch film",
      "multi-tier protective wrapping using double-walled corrugated boxes, anti-static electronics sleeves, corner protectors, foam padding, and rain-sealed shrink wrap",
      "precision-engineered 5-layer packing featuring barcoded cartons, wardrobe hanger boxes, bubble cushioning, corrugated sheet armor, and weather-sealed container locks",
    ],
    seed,
    2
  );

  const accessAdvisory = isIntercity
    ? distanceKm >= 1500
      ? `Because this ${distanceKm.toLocaleString("en-IN")}-kilometer long-haul corridor crosses multiple state border checkpoints and varied highway climates along ${highwayCorridor}, PackYatra reinforces carton bases with moisture-barrier stretch wrap and double-strapped container pallets.`
      : distanceKm >= 600
      ? `Covering ${distanceKm.toLocaleString("en-IN")} km via ${highwayCorridor}, this medium-haul intercity route supports next-to-48-hour dedicated container dispatches as well as consolidated part-load sharing through hubs near ${waypoints || routeTo}.`
      : `At ${distanceKm.toLocaleString("en-IN")} km along ${highwayCorridor}, this regional express corridor enables rapid overnight or 24–48 hour door-to-door shifting with direct pickup trucks and minimal re-handling.`
    : isCityHub
    ? `As a major ${category.toLowerCase()} in ${state}, households and enterprises across ${nearbyAreas.slice(0, 4).join(", ")} rely on society-ready crews, traffic-window scheduling along ${highwayCorridor}, and dedicated containers for both intra-city and intercity moves.`
    : category === "IT Corridor" || category === "Commercial Area"
    ? `As a high-density ${category.toLowerCase()} in ${zone || district}, apartment complexes and corporate offices near ${landmarks[0] || location} require advance society entry passes, padded service elevators, and staggered morning or weekend loading windows.`
    : category === "Industrial Area" || category === "Town" || category === "Taluk"
    ? `Serving residential layouts, industrial estates, and independent homes around ${location} (${taluk} Taluk), our crews deploy both compact Bolero pickups for narrow cross-streets and 14–17 ft closed containers for bulk family and warehouse loads.`
    : `Located ${distanceKm} km from central Bengaluru in ${district}, ${location} features a blend of gated flats, independent villas, and residential layouts where route planning around ${highwayCorridor} saves hours during loading and transit.`;

  const pricingFootnote = pickVariant(
    [
      `Early-week morning slots (Tuesday–Thursday) and shared container scheduling can further optimize moving budgets in ${location} without reducing packing quality.`,
      `Every itemized estimate for ${targetLabel} breaks down carton volume, dismantling carpentry, transport distance, and transit insurance upfront—never as surprise day-of-move add-ons.`,
      `Corporate employees relocating around ${techTxt} receive GST-compliant tax invoices, itemized LR consignment notes, and payment receipts formatted for employer claims.`,
    ],
    seed,
    3
  );

  const crewDispatchNote = pickVariant(
    [
      `Our regional supervisors stage packing cartons, wooden TV crates, and hydraulic dollies at ${dispatchHub} so teams arrive punctually without third-party aggregator markups.`,
      `Instead of subcontracting to unverified tempo drivers, PackYatra deploys salaried, background-checked movers trained specifically for ${category.toLowerCase()} moves around ${location}.`,
      `From fragile kitchen crockery compartmentalization to bed and wardrobe reassembly at your destination, one single-point Move Coordinator oversees your entire shift.`,
    ],
    seed,
    4
  );

  const sections = [
    {
      id: "introduction",
      heading: isIntercity
        ? `Trusted Packers and Movers from ${routeFrom} to ${routeTo}`
        : isService && serviceObj
        ? `${serviceObj.name} in ${location}, ${city}`
        : `Packers and Movers in ${location}, ${city} (${pincode})`,
      subheadings: [
        isIntercity
          ? `Door-to-Door Relocation Across ${distanceKm} KM (${routeFrom} → ${routeTo})`
          : `Verified Local & Intercity Shifting in ${location} (${category})`,
      ],
      paragraphs: [
        `${introLead} ${BRAND_NAME} operates dedicated dispatch hubs serving ${isIntercity ? `${routeFrom} (${state}) and ${routeTo}` : `${location}, ${taluk} Taluk, ${district} District`}, ensuring punctual pickup slots, uniformed in-house specialists, and end-to-end digital accountability.`,
        `Recognized as a ${areaVerb}, ${location} sees steady demand from IT engineers, families, industrial enterprises, and students seeking dependable Packers and Movers in ${location}. ${accessAdvisory} Anchored near ${dispatchHub}, our operations desk completes door-to-door moves cleanly within ${transitTime}.`,
      ],
    },
    {
      id: "why-choose-packyatra",
      heading: `Why Choose PackYatra for ${isIntercity ? `${routeFrom} to ${routeTo}` : location} Relocation`,
      subheadings: [
        "In-House Verified Crews, Live GPS Fleet & IBA-Compliant GST Billing",
      ],
      paragraphs: [
        `${crewDispatchNote} Every crew member deployed to ${location} (${pincode}) undergoes police background verification, hands-on carpentry and appliance rigging training, and standardized safety audits.`,
        `Key differentiators include upfront fixed-rate quotes calculated on real inventory volume and distance, zero hidden floor or society-entry surprises, real-time GPS tracking from pickup to doorstep delivery, and itemized GST tax invoices accepted across India's top IT parks, public-sector banks, and multinational employers. Customers moving around ${nearbyText} consistently rate PackYatra 4.9 out of 5 for punctuality and zero-damage handling.`,
      ],
    },
    {
      id: "moving-services-offered",
      heading: `Complete Moving Services Offered in ${location}`,
      subheadings: [
        "9 Specialized Relocation Solutions Under One Roof",
      ],
      paragraphs: [
        `PackYatra delivers a full spectrum of relocation services tailored for homes, enterprises, and vehicles in ${location} and ${city}. Our core service portfolio covers Household Shifting, Local Shifting within 100 km of Bangalore, Domestic Intercity Relocation across 550+ Indian cities, Corporate & Office Relocation, Bike Transport, Car Transport, Professional Packing and Moving, Climate-Conscious Storage & Warehousing, and Trained Loading & Unloading Services.`,
        `Whether your move involves a compact PG/studio shift near ${landmarks[0] || location}, a 3 BHK gated-community transfer along ${highwayCorridor}, or an industrial warehouse consignment, we assign the exact truck tonnage—from Tata Ace and Bolero pickups to 14 ft, 17 ft, and 22 ft closed weatherproof containers.`,
      ],
    },
    {
      id: "local-expertise",
      heading: `Local Expertise in ${location}, ${district} (${pincode})`,
      subheadings: [
        `Navigating ${location} Roads, Society Rules & Peak-Hour Windows`,
      ],
      paragraphs: [
        `Executing a seamless relocation in ${location} requires genuine ground-level familiarity—not guesswork. Our supervisors understand residential society service-lift reservation windows, gated-community security clearance protocols, narrow layout cross-lanes, and heavy-vehicle entry timings along ${highwayCorridor}.`,
        `${getRegionalLogisticsNote({ state, city, location })} By staging crew vans and container trucks at ${dispatchHub}, PackYatra cuts deadhead travel delays and starts morning packing right on schedule across ${nearbyText}.`,
      ],
    },
    {
      id: "area-highlights",
      heading: `Area Highlights & Relocation Profile of ${location}`,
      subheadings: [
        `${category} Connectivity Across ${zone || state}`,
      ],
      paragraphs: [
        `${location} stands out in ${district} (${state}) as a prominent ${category.toLowerCase()} with strong residential, educational, and commercial connectivity. ${isCityHub ? `Serving every sector across ${city} (PIN ${pincode} series)` : `Located around ${distanceKm} km ${isIntercity ? `along the ${routeFrom}–${routeTo} highway belt` : `from Bengaluru CBD`} under PIN code ${pincode}`}, the area blends modern apartment complexes, independent houses, and busy business zones.`,
        `Proximity to major employment clusters including ${techTxt} and industrial hubs like ${indTxt} drives continuous inbound and outbound relocations every week. Families appreciate easy access to reputed institutions such as ${schoolsTxt} and multi-specialty care at ${hospitalsTxt}, making ${location} one of the most active moving destinations we serve.`,
      ],
    },
    {
      id: "major-landmarks",
      heading: `Major Landmarks & Transit Hubs Around ${location}`,
      subheadings: [
        "Landmarks, Metro, Rail, Bus & Commercial Anchors",
      ],
      paragraphs: [
        `Our relocation teams operate across every sector, cross road, and stage surrounding ${lmText}. Transit accessibility via ${metroTxt}, key bus hubs like ${busTxt}, and railway connectivity through ${railTxt} allows our dispatch coordinators to time container arrivals precisely around traffic peaks.`,
        `We also serve residential enclaves and commercial blocks clustered near ${mallTxt} and higher-education campuses like ${collegesTxt}. Sharing any nearby landmark when booking guarantees rapid crew arrival right at your apartment tower or office bay.`,
      ],
    },
    {
      id: "nearby-localities",
      heading: `Nearby Localities & Connected Corridors from ${location}`,
      subheadings: [
        `Fast Cross-Locality & Regional Dispatch Around ${nearbyText}`,
      ],
      paragraphs: [
        `Relocations rarely happen in isolation. Many clients shifting within ${location} either move to or from neighboring hubs such as ${nearbyText}, as well as regional urban centers including ${citiesTxt}.`,
        `Because PackYatra maintains active fleet coverage across all of these adjoining pockets, short-distance cross-locality shifts finish in ${isIntercity ? transitTime : "2 to 5 hours"} while inter-corridor moves benefit from synchronized pickup and drop crews without waiting for outsourced vehicles.`,
      ],
    },
    {
      id: "coverage-areas",
      heading: `Coverage Areas in ${location} (${pincode}) & 100 KM Belt`,
      subheadings: [
        "Layouts, Villages, Industrial Estates, Towns & Taluks Covered",
      ],
      paragraphs: [
        `PackYatra's service footprint covers every sector, residential colony, township, and industrial estate in and around ${location}. Whether your pickup point is a high-rise gated community, an independent house, a student PG, or a commercial warehouse near ${indTxt}, our fleet reaches your gate directly.`,
        `Beyond ${pincode}, ${isCityHub ? `our fleet in ${city} connects every ward across ${district} while our national line-haul express network seamlessly links ${city} with Bangalore, Mumbai, Pune, Hyderabad, Chennai, Delhi NCR, and 550+ Indian destinations via ${waypoints}` : `our 100 km Bengaluru metropolitan grid seamlessly connects ${taluk}, ${district}, and neighboring districts via ${highwayCorridor}, while our national line-haul network links ${isIntercity ? `${routeFrom} and ${routeTo} via ${waypoints}` : `Bangalore with every state capital and tier-1/2/3 city across India`}`}.`,
      ],
    },
    {
      id: "moving-process",
      heading: `Step-by-Step Moving Process in ${location}`,
      subheadings: [
        "5-Stage Standardized Relocation Workflow",
      ],
      paragraphs: [
        `Every PackYatra relocation follows a structured five-stage protocol: (1) Instant Quote & Pre-Move Survey—share your inventory online or via a quick video walkthrough to lock a transparent price; (2) Scheduled Arrival & Inventory Barcoding—our uniformed crew arrives on time with 5-ply cartons and barcoded labels; (3) Dismantling & 5-Layer Packing—carpenters disassemble beds, wardrobes, and modular tables while fragile glass, TVs, and crockery receive custom cushioning.`,
        `(4) Hydraulic Loading & GPS-Tracked Transit—items are strapped tightly inside weatherproof closed containers with live GPS link sharing; and (5) Doorstep Unloading, Reassembly & Debris Cleanup—our crew places every carton in its designated room, reassembles major furniture, and clears used tape and wrap so you settle in immediately.`,
      ],
    },
    {
      id: "pricing-information",
      heading: `Packers and Movers Pricing Information for ${location}`,
      subheadings: [
        `Transparent Cost Estimates for 1 BHK, 2 BHK, 3 BHK, Office & Vehicles`,
      ],
      paragraphs: [
        `Moving costs in ${location} are calculated fairly using four clear parameters: total household or office volume in cubic feet (CFT), transit distance (${distanceKm} km for this corridor), packing grade (Standard 3-Layer vs. Premium 5-Layer Armor), and accessibility factors such as elevator availability or floor carry distance.`,
        `For ${targetLabel || location}, 1 RK / PG shifting starts around ${formatInr(Math.round(basePrice * 0.85))}, 1 BHK relocation ranges from ${formatInr(basePrice)} to ${formatInr(Math.round(basePrice * 1.55))}, 2 BHK shifting ranges from ${formatInr(Math.round(basePrice * 1.55))} to ${formatInr(Math.round(basePrice * 2.35))}, and 3 BHK / villa moves range from ${formatInr(Math.round(basePrice * 2.35))} to ${formatInr(Math.round(basePrice * 3.6))}. ${pricingFootnote}`,
      ],
    },
    {
      id: "benefits-professional-movers",
      heading: `Benefits of Hiring Professional Movers in ${location}`,
      subheadings: [
        "Save Time, Prevent Breakage & Eliminate Physical Strain",
      ],
      paragraphs: [
        `Attempting a DIY move or hiring unverified tempo drivers often results in scratched appliances, broken crockery, back injuries, and missed society elevator slots. Engaging professional packers and movers in ${location} safeguards high-value assets—from double-door refrigerators and front-load washing machines to OLED televisions and solid-wood wardrobes.`,
        `Beyond physical protection, professional movers save 2 to 3 full days of packing labor, supply commercial-grade cartons and hydraulic trolleys, manage highway toll and checkpost documentation on intercity routes, and back every consignment with formal transit insurance and verifiable GST receipts.`,
      ],
    },
    {
      id: "household-shifting",
      heading: `Household Shifting Services in ${location}`,
      subheadings: [
        "Apartments, Villas, Independent Homes & PG Luggage Moves",
      ],
      paragraphs: [
        `Our Household Shifting service in ${location} is engineered for stress-free family transitions. Kitchen glassware and bone china are individually wrapped and stacked upright in compartmentalized boxes; mattresses receive sealed dust-proof covers; sofas and wooden beds are wrapped in corrugated rolls; and wardrobes are transported using upright garment cartons.`,
        `For bachelors, students, and IT professionals in PGs or shared flats around ${nearbyText}, PackYatra also provides mini-truck and Tata Ace single-item shifting as well as budget part-load options—ensuring you never overpay for unused truck space.`,
      ],
    },
    {
      id: "office-relocation",
      heading: `Office Relocation & Commercial Shifting in ${location}`,
      subheadings: [
        "Weekend & Overnight IT Park, Startup & Corporate Moves",
      ],
      paragraphs: [
        `Businesses operating around ${techTxt} and commercial centers in ${location} rely on PackYatra for zero-downtime corporate relocation. We plan weekend and overnight execution schedules so your employees log off on Friday and resume work seamlessly on Monday morning.`,
        `Servers, network switches, dual monitors, and workstations are packed in anti-static bubble sleeves and shock-absorbent crates with bay-by-bay color coding. Modular cubicles, conference tables, and confidential filing cabinets are dismantled, numbered, transported in sealed containers, and re-installed accurately at your new office.`,
      ],
    },
    {
      id: "vehicle-transport",
      heading: `Car Shifting, Enclosed Car Carriers & Bike Transport in ${location}`,
      subheadings: [
        "Single-Bay & Double-Deck Hydraulic Car Carriers + Foam-Armor Two-Wheeler Crating",
      ],
      paragraphs: [
        `Need safe car shifting or two-wheeler transport ${isIntercity ? `between ${routeFrom} and ${routeTo}` : `from ${location} (${pincode}) and ${nearbyText} to anywhere in India`}? PackYatra operates weather-sealed single-bay enclosed containers and double-deck hydraulic car carriers engineered for hatchbacks, sedans, luxury SUVs, and EVs with zero extra kilometers on your odometer.`,
        `Every car is loaded via anti-skid ramps, secured with four-point wheel-lock straps after a 360-degree digital condition inspection, and GPS-tracked door-to-door across ${location}, ${district}, and 550+ Indian cities. Motorcycles and scooters receive triple-layer foam, bubble, and corrugated body armor with mirrors safely packed—available standalone or bundled with household shifting.`,
      ],
    },
    {
      id: "packing-services",
      heading: `5-Layer Packing Services & Custom Crating in ${location}`,
      subheadings: [
        "Engineered Protection Against Shock, Moisture & Abrasion",
      ],
      paragraphs: [
        `Damage during shifting almost always stems from inferior single-layer wrapping. PackYatra's trained packers in ${location} apply ${packingStyle}.`,
        `Fragile items—including marble pooja mandirs, glass dining tops, large mirrors, artwork, and 65-inch televisions—are encased in custom-fitted wooden or reinforced corrugated crates. Each carton is sealed with heavy-duty acrylic tape, labeled by room, and logged onto your digital inventory checklist before loading.`,
      ],
    },
    {
      id: "insurance-benefits",
      heading: `Transit Insurance Benefits & Damage Protection`,
      subheadings: [
        "Comprehensive All-Risk Coverage & Transparent Claims",
      ],
      paragraphs: [
        `Even with meticulous packing and defensive highway driving along ${highwayCorridor}, unpredictable road events can occur over long distances. PackYatra provides comprehensive transit insurance options tailored to your declared inventory value.`,
        `Policy documentation is issued prior to dispatch, specifying clear terms for accidental damage, moisture protection, and carrier incidents. Should a rare claim arise, our dedicated support desk processes digital inspection reports and settlement paperwork swiftly without bureaucratic runaround.`,
      ],
    },
    {
      id: "customer-support",
      heading: `24/7 Customer Support & Live GPS Tracking`,
      subheadings: [
        "Single-Point Move Coordinator From Survey to Delivery",
      ],
      paragraphs: [
        `Communication gaps are the biggest source of moving anxiety. From the moment you request a quote for ${location}, PackYatra assigns a dedicated Move Coordinator reachable via call and WhatsApp on ${PHONE}.`,
        `You receive proactive dispatch alerts, crew details prior to arrival, live GPS location links during transit, and post-delivery feedback checks. Whether you are coordinating society permissions in ${location} or tracking an intercity truck along ${waypoints || highwayCorridor}, our Bangalore command desk monitors your consignment round the clock.`,
      ],
    },
    {
      id: "call-to-action",
      heading: `Book Verified Packers and Movers in ${location} Today`,
      subheadings: [
        "Get Your Instant Fixed Quote in Under 60 Seconds",
      ],
      paragraphs: [
        `Ready to schedule your stress-free relocation ${isIntercity ? `from ${routeFrom} to ${routeTo}` : `in ${location} (${pincode})`}? Use our instant price calculator above to lock in verified rates starting at ${formatInr(basePrice)}, choose your preferred moving date, and reserve a GPS-tracked PackYatra crew.`,
        `For custom 3 BHK, villa, corporate office, or combo car+household estimates, call our 24/7 Relocation Desk at ${PHONE}, email ${EMAIL}, or visit our Contact page to book a free instant video survey.`,
      ],
    },
  ];

  // Build plain-text / markdown combined content and compute exact word count
  const contentMarkdown = sections
    .map(
      (sec) =>
        `## ${sec.heading}\n\n### ${sec.subheadings[0]}\n\n${sec.paragraphs.join("\n\n")}`
    )
    .join("\n\n");

  const wordCount = contentMarkdown
    .replace(/[#*_`>-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return { sections, contentMarkdown, wordCount };
};

// Generate complete SEO payload for a Bangalore 100KM Location Page
export const generateLocationSeoPayload = (localityOrSlug) => {
  const loc =
    typeof localityOrSlug === "string"
      ? findBangalore100KmLocality(localityOrSlug)
      : localityOrSlug || BANGALORE_100KM_LOCALITIES[0];

  if (!loc) return null;

  const seed = hashSeed(loc.slug);
  const slug = `/packers-and-movers-in-${loc.slug}`;
  const canonicalPath = WITHIN_CITY_SLUG_SET.has(loc.slug)
    ? `/within-city/${loc.slug}`
    : slug;
  const canonicalUrl = `${ORIGIN_SITE}${canonicalPath}`;
  const seoTitle = `Packers and Movers in ${loc.name} (${loc.pincode}) | ${BRAND_NAME}`;
  const metaDescription = `Hire trusted Packers and Movers in ${loc.name}, ${loc.district} (${loc.pincode}). 5-layer packing, same-day ${loc.avgTransitTime} shifting from ${formatInr(loc.startingPrice)}, GPS tracking & GST billing.`;
  const h1 = `Best Packers and Movers in ${loc.name}, ${loc.district}`;

  const ctx = {
    pageType: "location",
    location: loc.name,
    city: "Bangalore",
    district: loc.district,
    state: loc.state,
    pincode: loc.pincode,
    routeFrom: loc.name,
    routeTo: "Bangalore & Pan-India",
    landmarks: loc.localSeo.landmarks,
    nearbyAreas: loc.nearbyAreas,
    localSeo: loc.localSeo,
    category: loc.category,
    zone: loc.zone,
    taluk: loc.taluk,
    distanceKm: loc.distanceFromCbdKm,
    transitTime: loc.avgTransitTime,
    basePrice: loc.startingPrice,
    highwayCorridor: loc.highwayCorridor,
    waypoints: loc.nearbyAreas.join(", "),
    dispatchHub: loc.dispatchHub,
    seed,
  };

  const { sections, contentMarkdown, wordCount } = build18ContentSections(ctx);
  const faq = build15Faqs({ ...ctx, isIntercity: false });
  const pricingTable = buildPricingMatrix(loc.startingPrice, false, loc.distanceFromCbdKm);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Within-City Bangalore", path: "/within-city" },
    { name: `Packers and Movers in ${loc.name}`, path: slug },
  ];

  const schema = buildCompleteSchemaGraph({
    seoTitle,
    metaDescription,
    canonicalUrl,
    location: loc.name,
    city: "Bangalore",
    district: loc.district,
    state: loc.state,
    pincode: loc.pincode,
    lat: loc.lat,
    lon: loc.lon,
    basePrice: loc.startingPrice,
    breadcrumbs,
    faqs: faq,
    seed,
  });

  const nearbyMap = new Map();
  for (const n of loc.nearbyAreas || []) {
    const resolved = resolveCanonicalBangaloreLocation(n);
    if (resolved && resolved.slug !== canonicalPath && !nearbyMap.has(resolved.slug)) {
      nearbyMap.set(resolved.slug, resolved);
    }
  }
  const currentLocIdx = BANGALORE_100KM_LOCALITIES.findIndex((c) => c.slug === loc.slug);
  const startLocIdx = currentLocIdx >= 0 ? currentLocIdx : 0;
  const totalLocs = BANGALORE_100KM_LOCALITIES.length;
  for (let offset = 1; offset < totalLocs && nearbyMap.size < 12; offset++) {
    const candidate = BANGALORE_100KM_LOCALITIES[(startLocIdx + offset) % totalLocs];
    if (candidate.zone === loc.zone && candidate.slug !== loc.slug) {
      const targetPath = WITHIN_CITY_SLUG_SET.has(candidate.slug)
        ? `/within-city/${candidate.slug}`
        : `/${candidate.seoSlug}`;
      if (targetPath !== canonicalPath && !nearbyMap.has(targetPath)) {
        nearbyMap.set(targetPath, { name: candidate.name, slug: targetPath });
      }
    }
  }
  for (let offset = 1; offset < totalLocs && nearbyMap.size < 14; offset++) {
    const candidate = BANGALORE_100KM_LOCALITIES[(startLocIdx + offset) % totalLocs];
    if (candidate.slug !== loc.slug) {
      const targetPath = WITHIN_CITY_SLUG_SET.has(candidate.slug)
        ? `/within-city/${candidate.slug}`
        : `/${candidate.seoSlug}`;
      if (targetPath !== canonicalPath && !nearbyMap.has(targetPath)) {
        nearbyMap.set(targetPath, { name: candidate.name, slug: targetPath });
      }
    }
  }
  const nearbyLocations = Array.from(nearbyMap.values());

  const internalLinks = [
    ...ALL_SERVICE_INTERNAL_LINKS,
    ...nearbyLocations.map((n) => ({ label: `Packers and Movers in ${n.name}`, path: n.slug })),
    { label: "Within-City Bangalore Hub", path: "/within-city" },
  ];

  const keywords = [
    `Packers and Movers in ${loc.name}`,
    `Best Packers and Movers in ${loc.name}`,
    `Affordable Packers and Movers in ${loc.name}`,
    `Car Shifting from ${loc.name} Bangalore to India`,
    `Home Shifting Services in ${loc.name}`,
    `Household Relocation in ${loc.name}`,
    `Office Relocation in ${loc.name}`,
    `Bike Transport in ${loc.name}`,
    `${loc.name} ${loc.pincode} packers and movers`,
    `Local shifting ${loc.name} ${loc.district}`,
  ];

  return {
    pageType: "location",
    entity: loc,
    seoTitle,
    metaDescription,
    canonicalPath,
    canonicalUrl,
    slug,
    noIndex: false,
    h1,
    breadcrumbs,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: seoTitle,
      description: metaDescription,
      url: canonicalUrl,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    sections,
    content: contentMarkdown,
    wordCount,
    localSeo: loc.localSeo,
    pricingTable,
    faq,
    schema,
    internalLinks,
    nearbyLocations,
    keywords,
  };
};

// Generate complete SEO payload for Bangalore <-> India Route Pages
export const generateRouteSeoPayload = (routeSlugOrParsed) => {
  const parsed =
    typeof routeSlugOrParsed === "string"
      ? parseProgrammaticRouteSlug(routeSlugOrParsed)
      : routeSlugOrParsed;

  if (!parsed) return null;

  const { direction, origin, originState, destination, destinationState, cityObj, slug } = parsed;
  const fullSlug = slug.startsWith("/") ? slug : `/${slug}`;
  const canonicalCitySlug = ROUTE_CITY_ALIAS_MAP[cityObj.slug] || cityObj.slug;
  const isPrimaryOutboundOverlap =
    direction === "bangalore-to-india" && PRIMARY_OUTBOUND_ROUTE_SET.has(canonicalCitySlug);
  const isPrimaryInboundOverlap =
    direction === "india-to-bangalore" && PRIMARY_INBOUND_CORRIDOR_SET.has(canonicalCitySlug);
  const canonicalPath = isPrimaryOutboundOverlap
    ? `/bangalore-to-${canonicalCitySlug}`
    : isPrimaryInboundOverlap
    ? `/${canonicalCitySlug}-to-bangalore`
    : ROUTE_CITY_ALIAS_MAP[cityObj.slug]
    ? direction === "bangalore-to-india"
      ? `/bangalore-to-${canonicalCitySlug}-packers-and-movers`
      : `/${canonicalCitySlug}-to-bangalore-packers-and-movers`
    : fullSlug;
  const canonicalUrl = `${ORIGIN_SITE}${canonicalPath}`;
  const seed = hashSeed(fullSlug);

  const isToIndia = direction === "bangalore-to-india";
  const priceTag = `From ${formatInr(cityObj.basePrice)}`;
  const fullPricedTitle = `Packers & Movers ${origin} to ${destination} (${priceTag}) | ${BRAND_NAME}`;
  const seoTitle =
    fullPricedTitle.length <= 72
      ? fullPricedTitle
      : `Packers & Movers ${origin} to ${destination} | ${BRAND_NAME}`;
  const metaDescription = `Trusted Packers & Movers ${origin} to ${destination} (${cityObj.distanceKm.toLocaleString("en-IN")} km, ${cityObj.transitDays}) starting ${formatInr(cityObj.basePrice)}. 5-layer packing, enclosed car carrier, GPS & IBA GST bill.`;
  const h1 = `Packers and Movers from ${origin} to ${destination}`;

  const localSeo = {
    landmarks: cityObj.landmarks,
    schools: [`Delhi Public School ${cityObj.city}`, `Kendriya Vidyalaya ${cityObj.city}`, `National Public School Bangalore`],
    colleges: [`Central / State University ${cityObj.city}`, `Engineering & Management Institutes ${cityObj.city}`, `Bengaluru University Campuses`],
    hospitals: [`Apollo / Fortis Multi-Specialty ${cityObj.city}`, `District Medical Center ${cityObj.city}`, `Manipal Hospital Bangalore`],
    metroStations: ["Nadaprabhu Kempegowda Majestic Metro", "Whitefield Metro", `${cityObj.city} City Transit Corridor`],
    busStations: [cityObj.busTerminus, "Kempegowda Bus Station Bengaluru", `${cityObj.city} Intercity ISBT`],
    railwayStations: [cityObj.railwayStation, "KSR Bengaluru City Junction", "Yeshwanthpur Junction"],
    techParks: ["ITPL Whitefield", "Electronic City Bangalore", `${cityObj.city} IT & Commercial Zone`],
    industrialZones: [cityObj.industrialHubs, "Peenya Industrial Area", "Bommasandra KIADB"],
    shoppingMalls: [`Central City Mall ${cityObj.city}`, "Orion Mall Bangalore", "Phoenix Marketcity"],
    nearbyLocalities: isToIndia
      ? ["Whitefield", "Electronic City", "Koramangala", "Indiranagar", "Hebbal"]
      : [`${cityObj.city} Central`, `${cityObj.city} Civil Lines`, `${cityObj.city} Industrial Area`],
    nearbyCities: cityObj.nearbyCities,
    pincodeReferences: [cityObj.pincode, "560001", "560100"],
  };

  const ctx = {
    pageType: direction,
    location: isToIndia ? destination : origin,
    city: cityObj.city,
    district: cityObj.city,
    state: cityObj.state,
    pincode: cityObj.pincode,
    routeFrom: origin,
    routeTo: destination,
    landmarks: cityObj.landmarks,
    nearbyAreas: cityObj.nearbyCities,
    localSeo,
    category: cityObj.category,
    zone: cityObj.region,
    taluk: cityObj.city,
    distanceKm: cityObj.distanceKm,
    transitTime: cityObj.transitDays,
    basePrice: cityObj.basePrice,
    highwayCorridor: cityObj.highwayCorridor,
    waypoints: cityObj.waypoints,
    dispatchHub: `${origin} Central Hub & ${destination} Line-Haul Yard`,
    seed,
  };

  const { sections, contentMarkdown, wordCount } = build18ContentSections(ctx);
  const faq = build15Faqs({ ...ctx, isIntercity: true });
  const pricingTable = buildPricingMatrix(cityObj.basePrice, true, cityObj.distanceKm);

  const reverseDirection = isToIndia ? "india-to-bangalore" : "bangalore-to-india";
  const reverseSlug = resolveCanonicalRoutePath(cityObj, reverseDirection);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: `${origin} to ${destination}`, path: fullSlug },
  ];

  const schema = buildCompleteSchemaGraph({
    seoTitle,
    metaDescription,
    canonicalUrl,
    location: `${origin} to ${destination}`,
    city: cityObj.city,
    district: cityObj.city,
    state: cityObj.state,
    pincode: cityObj.pincode,
    routeFrom: origin,
    routeTo: destination,
    lat: cityObj.lat,
    lon: cityObj.lon,
    basePrice: cityObj.basePrice,
    breadcrumbs,
    faqs: faq,
    seed,
  });

  const nearbyMap = new Map();
  for (const nc of cityObj.nearbyCities || []) {
    const ncCity = findIndiaCityBySlug(nc);
    if (!ncCity) continue;
    const targetPath = resolveCanonicalRoutePath(ncCity, direction);
    if (targetPath !== canonicalPath && !nearbyMap.has(targetPath)) {
      nearbyMap.set(targetPath, {
        name: isToIndia ? `Bangalore to ${ncCity.city}` : `${ncCity.city} to Bangalore`,
        slug: targetPath,
      });
    }
  }
  const currentCityIdx = INDIA_CITIES_CATALOG.findIndex((c) => c.slug === cityObj.slug);
  const startCityIdx = currentCityIdx >= 0 ? currentCityIdx : 0;
  const totalCities = INDIA_CITIES_CATALOG.length;
  for (let offset = 1; offset < totalCities && nearbyMap.size < 10; offset++) {
    const candidate = INDIA_CITIES_CATALOG[(startCityIdx + offset) % totalCities];
    if (candidate.slug === cityObj.slug || ROUTE_CITY_ALIAS_MAP[candidate.slug]) continue;
    if (candidate.state === cityObj.state || candidate.region === cityObj.region) {
      const targetPath = resolveCanonicalRoutePath(candidate, direction);
      if (targetPath !== canonicalPath && !nearbyMap.has(targetPath)) {
        nearbyMap.set(targetPath, {
          name: isToIndia ? `Bangalore to ${candidate.city}` : `${candidate.city} to Bangalore`,
          slug: targetPath,
        });
      }
    }
  }
  const nearbyLocations = Array.from(nearbyMap.values());

  const matchingCityHub =
    findCitySeoHubBySlug(`packers-and-movers-${canonicalCitySlug}`) ||
    findCitySeoHubBySlug(`packers-and-movers-${cityObj.slug}`);
  const matchingStateHub = STATE_SEO_HUBS.find((s) => {
    const stateLower = (cityObj.state || "").toLowerCase();
    return (
      (s.name || "").toLowerCase() === stateLower ||
      (s.state || "").toLowerCase() === stateLower ||
      (s.catalogState || "").toLowerCase() === stateLower ||
      (s.catalogStateFallbackMatch || "").toLowerCase() === stateLower
    );
  });

  const internalLinks = [
    ...ALL_SERVICE_INTERNAL_LINKS,
    {
      label: isToIndia
        ? `Reverse Route: ${destination} to ${origin}`
        : `Reverse Route: ${destination} to ${origin}`,
      path: reverseSlug,
    },
    ...(matchingCityHub
      ? [{ label: `Packers and Movers in ${matchingCityHub.city}`, path: `/${matchingCityHub.canonicalSlug}` }]
      : []),
    ...(matchingStateHub
      ? [{ label: `All ${matchingStateHub.name} Relocation Hubs`, path: `/${matchingStateHub.canonicalSlug}` }]
      : []),
    ...nearbyLocations.map((n) => ({ label: `Packers and Movers ${n.name}`, path: n.slug })),
  ];

  const keywords = [
    `Packers and Movers ${origin} to ${destination}`,
    `Best Packers and Movers from ${origin} to ${destination}`,
    `${origin} to ${destination} home shifting charges`,
    `${origin} to ${destination} household relocation`,
    `${origin} to ${destination} car shifting`,
    `${origin} to ${destination} car transport`,
    `enclosed car carrier ${origin} to ${destination}`,
    `${origin} to ${destination} bike transport`,
    `Part load truck ${origin} to ${destination}`,
    `IBA approved packers and movers ${origin} to ${destination}`,
    `${cityObj.state} to Karnataka relocation`,
    `PackYatra ${origin} to ${destination}`,
  ];

  return {
    pageType: direction,
    entity: { ...cityObj, origin, originState, destination, destinationState },
    seoTitle,
    metaDescription,
    canonicalPath,
    canonicalUrl,
    slug: fullSlug,
    noIndex: false,
    h1,
    breadcrumbs,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: seoTitle,
      description: metaDescription,
      url: canonicalUrl,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    sections,
    content: contentMarkdown,
    wordCount,
    localSeo,
    pricingTable,
    faq,
    schema,
    internalLinks,
    nearbyLocations,
    keywords,
  };
};

// Generate SEO payload for Core Service Pages & Service-in-Locality Long-Tail Pages
export const generateServiceSeoPayload = (rawSlug) => {
  const match = findServicePageBySlug(rawSlug);
  if (!match) return null;

  const { service, localitySlug } = match;
  const loc = localitySlug
    ? findBangalore100KmLocality(`packers-and-movers-in-${localitySlug}`)
    : BANGALORE_100KM_LOCALITIES[0];

  const isPanIndiaCharges = service.slug === "packers-and-movers-charges-india";
  const locName = localitySlug ? loc.name : isPanIndiaCharges ? "India" : "Bangalore";
  const fullSlug = localitySlug ? `/${service.slug}-in-${loc.slug}` : `/${service.slug}`;
  const canonicalPath = `/${service.slug}`;
  const canonicalUrl = `${ORIGIN_SITE}${canonicalPath}`;
  const seed = hashSeed(fullSlug);

  const seoTitle = localitySlug
    ? `${service.name} in ${loc.name}, Bangalore | ${BRAND_NAME}`
    : service.seoTitle;
  const metaDescription = isPanIndiaCharges
    ? `Check 2026 Packers & Movers charges across India: local shifting from ₹2,700, intercity 1–3 BHK moves from ₹6,500 & enclosed car transport from ₹6,500. Instant fixed quote with IBA GST bill.`
    : `Book verified ${service.name} in ${locName} starting ${formatInr(service.startingPrice)}. 5-layer packing, GPS tracking, transit insurance & GST billing by PackYatra.`;
  const isBangaloreSpecificService = service.slug.includes("bangalore");
  const h1 = localitySlug
    ? `${service.name} in ${loc.name}, ${loc.district}`
    : isBangaloreSpecificService || isPanIndiaCharges
    ? service.name
    : `${service.name} in Bangalore & Pan-India`;

  const ctx = {
    pageType: localitySlug ? "service-in-locality" : "service",
    location: locName,
    city: "Bangalore",
    district: loc.district,
    state: loc.state,
    pincode: localitySlug ? loc.pincode : "560001",
    routeFrom: locName,
    routeTo: "Bangalore & Pan-India",
    landmarks: loc.localSeo.landmarks,
    nearbyAreas: loc.nearbyAreas,
    localSeo: loc.localSeo,
    category: service.name,
    zone: loc.zone,
    taluk: loc.taluk,
    distanceKm: localitySlug ? loc.distanceFromCbdKm : 25,
    transitTime: service.transitWindow,
    basePrice: service.startingPrice,
    highwayCorridor: loc.highwayCorridor,
    waypoints: loc.nearbyAreas.join(", "),
    dispatchHub: loc.dispatchHub,
    serviceObj: service,
    seed,
  };

  const { sections, contentMarkdown, wordCount } = build18ContentSections(ctx);
  const faq = build15Faqs({ ...ctx, isIntercity: false });
  const pricingTable = buildPricingMatrix(service.startingPrice, false, 20);
  const breadcrumbs = localitySlug
    ? [
        { name: "Home", path: "/" },
        { name: service.name, path: `/${service.slug}` },
        { name: `${service.name} in ${loc.name}`, path: fullSlug },
      ]
    : [
        { name: "Home", path: "/" },
        { name: service.name, path: fullSlug },
      ];

  const schema = buildCompleteSchemaGraph({
    seoTitle,
    metaDescription,
    canonicalUrl,
    location: locName,
    city: "Bangalore",
    district: loc.district,
    state: loc.state,
    pincode: ctx.pincode,
    lat: loc.lat,
    lon: loc.lon,
    basePrice: service.startingPrice,
    breadcrumbs,
    faqs: faq,
    seed,
  });

  const nearbyLocations = WITHIN_CITY_LOCALITIES.slice(0, 8).map((l) => ({
    name: `Packers and Movers in ${l.name}`,
    slug: `/within-city/${l.slug}`,
  }));

  const internalLinks = [
    ...ALL_SERVICE_INTERNAL_LINKS,
    ...nearbyLocations.map((n) => ({ label: n.name, path: n.slug })),
  ];

  const isCarService =
    service.slug === "car-transport" || service.slug === "car-shifting";
  const keywords = isCarService
    ? [
        `Car Shifting from ${locName} to Pan-India`,
        `Car Shifting Bangalore to All Cities`,
        `Car Transport from ${locName} to Mumbai Delhi Hyderabad Pune`,
        `Enclosed Car Carrier Bangalore to India`,
        `Hydraulic Car Carrier Service ${locName}`,
        `Hatchback Sedan SUV EV Car Shifting India`,
        `Door to Door Intercity Car Shifting`,
        `PackYatra Car Shifting`,
      ]
    : [
        `${service.name} in ${locName}`,
        `Best ${service.name} in ${locName}`,
        `Affordable ${service.name} ${locName}`,
        `Packers and Movers in ${locName}`,
        `PackYatra ${service.name}`,
      ];
  const serviceOgImage = isCarService
    ? `${ORIGIN_SITE}/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.23.19_AM_481eee46.jpeg`
    : `${ORIGIN_SITE}/Images/moving-team.webp`;

  return {
    pageType: ctx.pageType,
    entity: { service, locality: loc },
    seoTitle,
    metaDescription,
    canonicalPath,
    canonicalUrl,
    slug: fullSlug,
    noIndex: false,
    redirectToCanonical: Boolean(localitySlug),
    h1,
    breadcrumbs,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: seoTitle,
      description: metaDescription,
      url: canonicalUrl,
      image: serviceOgImage,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      image: serviceOgImage,
    },
    sections,
    content: contentMarkdown,
    wordCount,
    localSeo: loc.localSeo,
    pricingTable,
    faq,
    schema,
    internalLinks,
    nearbyLocations,
    keywords,
  };
};

// Generate complete SEO payload for major City-Level Packers & Movers Hubs (Patna, Ranchi, Delhi, Hubli, Kochi, Coimbatore)
export const generateCityHubSeoPayload = (slugOrHub) => {
  const raw = typeof slugOrHub === "string" ? slugOrHub.replace(/^\/+/, "").toLowerCase().trim() : "";
  const hub =
    typeof slugOrHub === "string"
      ? findCitySeoHubBySlug(slugOrHub)
      : slugOrHub;

  if (!hub) return null;

  const isState = Boolean(hub.isStateHub);
  const seed = hashSeed(hub.canonicalSlug);
  const canonicalPath = `/${hub.canonicalSlug}`;
  const requestedSlug = raw ? `/${raw}` : canonicalPath;
  const canonicalUrl = `${ORIGIN_SITE}${canonicalPath}`;

  const hubPriceTag = `From ${formatInr(hub.startingPrice)}`;
  const stateTitleCandidate =
    hub.slug === "delhi"
      ? `Packers & Movers in Delhi NCR (${hubPriceTag}) | ${BRAND_NAME}`
      : `Packers & Movers in ${hub.name} (${hubPriceTag}) | ${BRAND_NAME}`;
  const cityTitleWithState = `Packers & Movers in ${hub.city}, ${hub.state} (${hubPriceTag}) | ${BRAND_NAME}`;
  const cityTitleShort = `Packers & Movers in ${hub.city} (${hubPriceTag}) | ${BRAND_NAME}`;

  const seoTitle = isState
    ? stateTitleCandidate.length <= 72
      ? stateTitleCandidate
      : `Packers & Movers in ${hub.name} | ${BRAND_NAME}`
    : cityTitleWithState.length <= 72
    ? cityTitleWithState
    : cityTitleShort.length <= 72
    ? cityTitleShort
    : `Packers & Movers in ${hub.city}, ${hub.state} | ${BRAND_NAME}`;

  const metaDescription = isState
    ? `Book verified Packers & Movers across ${hub.name} (${hub.waypoints}). Local home shifting from ${formatInr(hub.startingPrice)} & pan-India moves from ${formatInr(hub.intercityStartingPrice)} with 5-layer packing, GPS & IBA GST bill.`
    : `Hire verified Packers & Movers in ${hub.city}, ${hub.state} (${hub.pincode}). Home shifting from ${formatInr(hub.startingPrice)} & interstate moves from ${formatInr(hub.intercityStartingPrice)}. 5-layer packing, car carrier & GPS tracking.`;

  const h1 = isState
    ? hub.slug === "delhi"
      ? `Packers and Movers in Delhi – All Districts & Areas`
      : `Packers and Movers in ${hub.name}`
    : `Packers and Movers in ${hub.city}, ${hub.state}`;

  const ctx = {
    pageType: "city-hub",
    location: hub.city,
    city: hub.city,
    district: hub.district,
    state: hub.state,
    pincode: hub.pincode,
    routeFrom: hub.city,
    routeTo: "Bangalore & Pan-India",
    landmarks: hub.localSeo.landmarks,
    nearbyAreas: hub.nearbyAreas,
    localSeo: hub.localSeo,
    category: hub.category,
    zone: hub.zone,
    taluk: hub.taluk,
    distanceKm: hub.distanceKm,
    transitTime: hub.avgTransitTime,
    basePrice: hub.startingPrice,
    highwayCorridor: hub.highwayCorridor,
    waypoints: hub.waypoints,
    dispatchHub: hub.dispatchHub,
    seed,
  };

  const { sections, contentMarkdown, wordCount } = build18ContentSections(ctx);
  const faq = build15Faqs({ ...ctx, isIntercity: false });
  const pricingTable = buildPricingMatrix(hub.startingPrice, false, hub.distanceKm);
  const breadcrumbs = isState
    ? [
        { name: "Home", path: "/" },
        { name: "All States & Districts", path: "/sitemap" },
        { name: `Packers and Movers in ${hub.name}`, path: canonicalPath },
      ]
    : [
        { name: "Home", path: "/" },
        ...(hub.stateHubLink ? [{ name: hub.stateHubLink.name, path: hub.stateHubLink.path }] : [{ name: "All Cities", path: "/sitemap" }]),
        { name: `Packers and Movers ${hub.city}`, path: canonicalPath },
      ];

  const schema = buildCompleteSchemaGraph({
    seoTitle,
    metaDescription,
    canonicalUrl,
    location: hub.city,
    city: hub.city,
    district: hub.district,
    state: hub.state,
    pincode: hub.pincode,
    lat: hub.lat,
    lon: hub.lon,
    basePrice: hub.startingPrice,
    breadcrumbs,
    faqs: faq,
    seed,
  });

  const nearbyMap = new Map();
  for (const c of hub.corridorLinks || []) {
    if (!nearbyMap.has(c.path)) {
      nearbyMap.set(c.path, { name: c.label, slug: c.path });
    }
  }
  if (isState) {
    const stateMatchNames = new Set(
      [hub.name, hub.state, hub.catalogState, hub.catalogStateFallbackMatch]
        .filter(Boolean)
        .map((s) => s.toLowerCase())
    );
    for (const d of DISTRICT_SEO_HUBS) {
      const dState = (d.state || "").toLowerCase();
      if (stateMatchNames.has(dState)) {
        const dPath = `/${d.canonicalSlug}`;
        if (!nearbyMap.has(dPath)) {
          nearbyMap.set(dPath, { name: `Packers and Movers ${d.city}`, slug: dPath });
        }
      }
    }
    for (const c of INDIA_CITIES_CATALOG) {
      if (ROUTE_CITY_ALIAS_MAP[c.slug]) continue;
      if (stateMatchNames.has((c.state || "").toLowerCase())) {
        const outPath = resolveCanonicalRoutePath(c, "bangalore-to-india");
        const inPath = resolveCanonicalRoutePath(c, "india-to-bangalore");
        if (!nearbyMap.has(outPath)) {
          nearbyMap.set(outPath, { name: `Bangalore to ${c.city}`, slug: outPath });
        }
        if (!nearbyMap.has(inPath)) {
          nearbyMap.set(inPath, { name: `${c.city} to Bangalore`, slug: inPath });
        }
      }
    }
  } else {
    const hubStateLower = (hub.state || "").toLowerCase();
    const sameStateDistricts = DISTRICT_SEO_HUBS.filter(
      (d) => (d.state || "").toLowerCase() === hubStateLower
    );
    const currentDistrictIdx = sameStateDistricts.findIndex(
      (d) => d.canonicalSlug === hub.canonicalSlug
    );
    const startDistrictIdx = currentDistrictIdx >= 0 ? currentDistrictIdx : 0;
    for (let offset = 1; offset < sameStateDistricts.length && nearbyMap.size < 12; offset++) {
      const sibling = sameStateDistricts[(startDistrictIdx + offset) % sameStateDistricts.length];
      const sibPath = `/${sibling.canonicalSlug}`;
      if (sibPath !== canonicalPath && !nearbyMap.has(sibPath)) {
        nearbyMap.set(sibPath, { name: `Packers and Movers ${sibling.city}`, slug: sibPath });
      }
    }
    const matchingCity = findIndiaCityBySlug(hub.slug);
    if (matchingCity && !ROUTE_CITY_ALIAS_MAP[matchingCity.slug]) {
      const outPath = resolveCanonicalRoutePath(matchingCity, "bangalore-to-india");
      const inPath = resolveCanonicalRoutePath(matchingCity, "india-to-bangalore");
      if (!nearbyMap.has(outPath)) {
        nearbyMap.set(outPath, { name: `Bangalore to ${matchingCity.city}`, slug: outPath });
      }
      if (!nearbyMap.has(inPath)) {
        nearbyMap.set(inPath, { name: `${matchingCity.city} to Bangalore`, slug: inPath });
      }
    }
  }
  const nearbyLocations = Array.from(nearbyMap.values());

  const internalLinks = [
    ...ALL_SERVICE_INTERNAL_LINKS,
    ...(hub.corridorLinks || []).slice(0, 6),
    ...(hub.stateHubLink && !isState ? [{ label: `All ${hub.stateHubLink.name} Districts`, path: hub.stateHubLink.path }] : []),
    ...nearbyLocations.map((n) => ({ label: n.name, path: n.slug })),
    { label: "All States & Cities Directory", path: "/sitemap" },
  ];

  const keywords = isState
    ? [
        `Packers and Movers ${hub.name}`,
        `Packers and Movers in ${hub.name}`,
        `Best Packers and Movers in ${hub.name}`,
        `IBA Approved Packers and Movers ${hub.name}`,
        `All District Packers and Movers ${hub.name}`,
        `Home Shifting Services in ${hub.name}`,
        `Office Relocation in ${hub.name}`,
        `Car Shifting in ${hub.name}`,
        `Car Transport ${hub.name}`,
        `Enclosed Car Carrier ${hub.name}`,
        `Bike Transport ${hub.name}`,
        `${hub.name} to Bangalore Packers and Movers`,
      ]
    : [
        `Packers and Movers ${hub.city}`,
        `Packers and Movers in ${hub.city}`,
        `Best Packers and Movers in ${hub.city}`,
        `IBA Approved Packers and Movers ${hub.city}`,
        `Home Shifting Services in ${hub.city}`,
        `Office Relocation in ${hub.city}`,
        `Car Shifting in ${hub.city}`,
        `Car Transport ${hub.city}`,
        `Enclosed Car Carrier ${hub.city}`,
        `Bike Transport ${hub.city}`,
        `${hub.city} to Bangalore Packers and Movers`,
        `${hub.city} ${hub.state} packers and movers`,
      ];

  return {
    pageType: "city-hub",
    entity: hub,
    seoTitle,
    metaDescription,
    canonicalPath,
    canonicalUrl,
    slug: requestedSlug,
    noIndex: false,
    h1,
    breadcrumbs,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: seoTitle,
      description: metaDescription,
      url: canonicalUrl,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    sections,
    content: contentMarkdown,
    wordCount,
    localSeo: hub.localSeo,
    pricingTable,
    faq,
    schema,
    internalLinks,
    nearbyLocations,
    keywords,
  };
};

// Generate SEO payload for non-Bangalore Pan-India Metro-to-Metro Corridors
export const generatePanIndiaCorridorSeoPayload = (slugOrCorridor) => {
  const corridor =
    typeof slugOrCorridor === "string"
      ? findPanIndiaCorridorBySlug(slugOrCorridor)
      : slugOrCorridor;
  if (!corridor) return null;

  const fullSlug = `/${corridor.slug}`;
  const canonicalPath = fullSlug;
  const canonicalUrl = `${ORIGIN_SITE}${canonicalPath}`;
  const seed = hashSeed(fullSlug);

  const priceTag = `From ${formatInr(corridor.basePrice)}`;
  const fullTitle = `Packers & Movers ${corridor.origin} to ${corridor.destination} (${priceTag}) | ${BRAND_NAME}`;
  const seoTitle =
    fullTitle.length <= 72
      ? fullTitle
      : `Packers & Movers ${corridor.origin} to ${corridor.destination} | ${BRAND_NAME}`;
  const metaDescription = `Trusted Packers & Movers ${corridor.origin} to ${corridor.destination} (${corridor.distanceKm.toLocaleString("en-IN")} km, ${corridor.transitDays}) starting ${formatInr(corridor.basePrice)}. 5-layer packing, enclosed car carrier, GPS & IBA GST bill.`;
  const h1 = `Packers and Movers from ${corridor.origin} to ${corridor.destination}`;

  const localSeo = {
    landmarks: corridor.landmarks,
    schools: [`Delhi Public School ${corridor.origin}`, `Kendriya Vidyalaya ${corridor.destination}`, `National Public Schools`],
    colleges: [`University Campuses ${corridor.origin}`, `Engineering & Management Institutes ${corridor.destination}`],
    hospitals: [`Apollo / Fortis Multi-Specialty ${corridor.origin}`, `District Medical Centers ${corridor.destination}`],
    metroStations: [`${corridor.origin} Metro Corridor`, `${corridor.destination} Metro Grid`],
    busStations: corridor.busStations,
    railwayStations: corridor.railwayStations,
    techParks: [`${corridor.origin} Business & IT Hub`, `${corridor.destination} IT Park Corridor`],
    industrialZones: corridor.industrialZones,
    shoppingMalls: [`Central City Malls ${corridor.origin}`, `Major Retail Hubs ${corridor.destination}`],
    nearbyLocalities: corridor.landmarks,
    nearbyCities: corridor.nearbyCities,
    pincodeReferences: [corridor.originPincode, corridor.destinationPincode],
  };

  const ctx = {
    pageType: "pan-india-route",
    location: `${corridor.origin} to ${corridor.destination}`,
    city: corridor.origin,
    district: corridor.origin,
    state: corridor.originState,
    pincode: corridor.originPincode,
    routeFrom: corridor.origin,
    routeTo: corridor.destination,
    landmarks: localSeo.landmarks,
    nearbyAreas: corridor.landmarks,
    localSeo,
    category: corridor.category,
    zone: `${corridor.originState} – ${corridor.destinationState} Express Belt`,
    taluk: `${corridor.origin} – ${corridor.destination}`,
    distanceKm: corridor.distanceKm,
    transitTime: corridor.transitDays,
    basePrice: corridor.basePrice,
    highwayCorridor: corridor.highwayCorridor,
    waypoints: corridor.waypoints,
    dispatchHub: `${corridor.origin} Regional Dispatch Hub & ${corridor.destination} Receiving Terminal`,
    seed,
  };

  const { sections, contentMarkdown, wordCount } = build18ContentSections(ctx);
  const faq = build15Faqs({ ...ctx, isIntercity: true });
  const pricingTable = buildPricingMatrix(corridor.basePrice, true, corridor.distanceKm);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "India Shifting Charges", path: "/packers-and-movers-charges-india" },
    { name: `${corridor.origin} to ${corridor.destination}`, path: fullSlug },
  ];

  const schema = buildCompleteSchemaGraph({
    seoTitle,
    metaDescription,
    canonicalUrl,
    location: corridor.origin,
    city: corridor.origin,
    district: corridor.origin,
    state: corridor.originState,
    pincode: corridor.originPincode,
    routeFrom: corridor.origin,
    routeTo: corridor.destination,
    lat: corridor.originCoords.lat,
    lon: corridor.originCoords.lon,
    basePrice: corridor.basePrice,
    breadcrumbs,
    faqs: faq,
    seed,
  });

  const relatedCorridors = PAN_INDIA_CORRIDORS.filter(
    (c) =>
      c.slug !== corridor.slug &&
      (c.originKey === corridor.originKey || c.destinationKey === corridor.destinationKey)
  ).slice(0, 10);

  const nearbyLocations = relatedCorridors.map((c) => ({
    name: `${c.origin} to ${c.destination}`,
    slug: `/${c.slug}`,
  }));

  const originHub = findCitySeoHubBySlug(`packers-and-movers-${corridor.originKey}`);
  const destHub = findCitySeoHubBySlug(`packers-and-movers-${corridor.destinationKey}`);

  const internalLinks = [
    ...ALL_SERVICE_INTERNAL_LINKS,
    { label: `Reverse Route: ${corridor.destination} to ${corridor.origin}`, path: corridor.reverseSlug },
    ...(originHub ? [{ label: `Packers and Movers in ${originHub.city}`, path: `/${originHub.canonicalSlug}` }] : []),
    ...(destHub ? [{ label: `Packers and Movers in ${destHub.city}`, path: `/${destHub.canonicalSlug}` }] : []),
    ...nearbyLocations.map((n) => ({ label: `Packers and Movers ${n.name}`, path: n.slug })),
  ];

  const keywords = [
    `Packers and Movers ${corridor.origin} to ${corridor.destination}`,
    `${corridor.origin} to ${corridor.destination} shifting charges`,
    `${corridor.origin} to ${corridor.destination} home shifting`,
    `${corridor.origin} to ${corridor.destination} car transport`,
    `${corridor.origin} to ${corridor.destination} bike shifting`,
    `IBA approved packers and movers ${corridor.origin} to ${corridor.destination}`,
    `PackYatra ${corridor.origin} to ${corridor.destination}`,
  ];

  return {
    pageType: "pan-india-route",
    entity: { ...corridor, state: corridor.originState },
    seoTitle,
    metaDescription,
    canonicalPath,
    canonicalUrl,
    slug: fullSlug,
    noIndex: false,
    h1,
    breadcrumbs,
    openGraph: {
      type: "website",
      siteName: BRAND_NAME,
      title: seoTitle,
      description: metaDescription,
      url: canonicalUrl,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
      image: `${ORIGIN_SITE}/Images/moving-team.webp`,
    },
    sections,
    content: contentMarkdown,
    wordCount,
    localSeo,
    pricingTable,
    faq,
    schema,
    internalLinks,
    nearbyLocations,
    keywords,
  };
};

// Universal resolver from ANY path or slug
export const resolveProgrammaticSeoBySlug = (rawSlug) => {
  if (!rawSlug) return null;
  const clean = rawSlug.replace(/^\/+/, "").toLowerCase().trim();

  if (findCitySeoHubBySlug(clean)) {
    return generateCityHubSeoPayload(clean);
  }
  if (clean.startsWith("packers-and-movers-in-")) {
    return generateLocationSeoPayload(clean);
  }
  if (
    (clean.startsWith("bangalore-to-") && clean.endsWith("-packers-and-movers")) ||
    clean.endsWith("-to-bangalore-packers-and-movers")
  ) {
    return generateRouteSeoPayload(clean);
  }
  if (findPanIndiaCorridorBySlug(clean)) {
    return generatePanIndiaCorridorSeoPayload(clean);
  }
  if (findServicePageBySlug(clean)) {
    return generateServiceSeoPayload(clean);
  }
  return null;
};

// Exact JSON output formatter matching the requested contract:
// { seoTitle, metaDescription, slug, h1, content, faq, schema, internalLinks, nearbyLocations, keywords }
export const toOutputJsonFormat = (payload) => {
  if (!payload) return null;
  return {
    seoTitle: payload.seoTitle,
    metaDescription: payload.metaDescription,
    slug: payload.slug,
    h1: payload.h1,
    content: payload.content,
    faq: payload.faq,
    schema: payload.schema,
    internalLinks: payload.internalLinks.map((l) => l.path || l),
    nearbyLocations: payload.nearbyLocations.map((n) => n.name || n),
    keywords: payload.keywords,
  };
};

export const PROGRAMMATIC_STATS = {
  bangaloreLocalitiesCount: BANGALORE_100KM_LOCALITIES.length,
  citySeoHubsCount: CITY_SEO_HUBS.length,
  stateSeoHubsCount: STATE_SEO_HUBS.length,
  districtSeoHubsCount: DISTRICT_SEO_HUBS.length,
  allIndiaSeoHubsCount: ALL_INDIA_SEO_HUBS.length,
  indiaCitiesCount: INDIA_CITIES_CATALOG.length,
  bidirectionalRoutePagesCount: INDIA_CITIES_CATALOG.length * 2,
  coreServicesCount: SERVICE_PAGES_CATALOG.length,
  serviceLocationCombinationsCount:
    SERVICE_PAGES_CATALOG.length * BANGALORE_100KM_LOCALITIES.length,
};
