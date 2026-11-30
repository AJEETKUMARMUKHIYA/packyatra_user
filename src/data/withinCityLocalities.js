// src/data/withinCityLocalities.js

export const BANGALORE_CITY_CENTER = {
  city: "Bangalore",
  state: "Karnataka",
  formatted: "Bengaluru, Karnataka, India",
  coords: { lat: 12.9716, lon: 77.5946 },
};

export const WITHIN_CITY_ZONES = [
  "All Zones",
  "South-East IT Corridor",
  "East Tech Belt",
  "South Bengaluru",
  "Central & CBD",
  "North Bengaluru",
  "West Bengaluru",
];

const RAW_LOCALITIES = [
  { name: "Electronic City", zone: "South-East IT Corridor", pincode: "560100", lat: 12.8452, lon: 77.6602, avgTransitTime: "3–5 Hours", startingPrice: 2800, dispatchHub: "Hosur Road & Bommasandra Hub", propertyMix: "IT Tech Campuses · Gated Townships · Studio Apartments", nearbyCorridors: ["HSR Layout", "Bommanahalli", "Singasandra", "Begur Road"] },
  { name: "Whitefield", zone: "East Tech Belt", pincode: "560066", lat: 12.9698, lon: 77.7500, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "ITPL & Kadugodi Dispatch Yard", propertyMix: "High-Rise Apartments · Villa Enclaves · Tech Parks", nearbyCorridors: ["Kadugodi", "Brookefield", "Marathahalli", "Mahadevapura"] },
  { name: "Marathahalli", zone: "East Tech Belt", pincode: "560037", lat: 12.9591, lon: 77.6974, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Outer Ring Road East Hub", propertyMix: "Residential Complexes · Service Apartments · Independent Flats", nearbyCorridors: ["Bellandur", "Brookefield", "Whitefield", "CV Raman Nagar"] },
  { name: "Sarjapur Road", zone: "South-East IT Corridor", pincode: "560035", lat: 12.9102, lon: 77.6870, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Bellandur & Carmelaram Hub", propertyMix: "Gated Villa Communities · Mega Societies · Tech Corridors", nearbyCorridors: ["Bellandur", "HSR Layout", "Koramangala", "Whitefield"] },
  { name: "HSR Layout", zone: "South-East IT Corridor", pincode: "560102", lat: 12.9121, lon: 77.6446, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Agara & Silk Board Dispatch Point", propertyMix: "Sector Homes · Boutique Startups · Mid-Rise Flats", nearbyCorridors: ["Koramangala", "BTM Layout", "Bellandur", "Bommanahalli"] },
  { name: "Koramangala", zone: "South-East IT Corridor", pincode: "560034", lat: 12.9352, lon: 77.6245, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Sony Signal & Dairy Circle Hub", propertyMix: "Bungalows · Startup Offices · Multi-Storey Apartments", nearbyCorridors: ["HSR Layout", "Indiranagar", "BTM Layout", "Domlur"] },
  { name: "BTM Layout", zone: "South Bengaluru", pincode: "560076", lat: 12.9166, lon: 77.6101, avgTransitTime: "2–4 Hours", startingPrice: 2700, dispatchHub: "Silk Board & Bannerghatta Hub", propertyMix: "Independent Floors · Student Residences · Family Flats", nearbyCorridors: ["HSR Layout", "Jayanagar", "JP Nagar", "Koramangala"] },
  { name: "Jayanagar", zone: "South Bengaluru", pincode: "560011", lat: 12.9308, lon: 77.5838, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "South End Circle Operations Hub", propertyMix: "Heritage Homes · Tree-Lined Blocks · Luxury Flats", nearbyCorridors: ["JP Nagar", "Basavanagudi", "BTM Layout", "Banashankari"] },
  { name: "JP Nagar", zone: "South Bengaluru", pincode: "560078", lat: 12.9063, lon: 77.5857, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Outer Ring Road South Hub", propertyMix: "Residential Phases · Gated Condominiums · Independent Houses", nearbyCorridors: ["Jayanagar", "Bannerghatta Road", "Banashankari", "Arekere"] },
  { name: "Banashankari", zone: "South Bengaluru", pincode: "560070", lat: 12.9255, lon: 77.5468, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Kathriguppe & Ring Road Hub", propertyMix: "Bungalows · Residential Stages · Modern Apartments", nearbyCorridors: ["Jayanagar", "JP Nagar", "Basavanagudi", "Rajarajeshwari Nagar"] },
  { name: "Indiranagar", zone: "Central & CBD", pincode: "560038", lat: 12.9784, lon: 77.6408, avgTransitTime: "2–4 Hours", startingPrice: 2900, dispatchHub: "100 Feet Road & Domlur Hub", propertyMix: "Boutique Villas · Design Studios · Upscale Apartments", nearbyCorridors: ["Domlur", "Ulsoor", "Koramangala", "CV Raman Nagar"] },
  { name: "Bellandur", zone: "South-East IT Corridor", pincode: "560103", lat: 12.9260, lon: 77.6762, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "EcoSpace & ORR Bellandur Hub", propertyMix: "High-Rise Tech Societies · Executive Residences · Offices", nearbyCorridors: ["Sarjapur Road", "Marathahalli", "HSR Layout", "Koramangala"] },
  { name: "Hebbal", zone: "North Bengaluru", pincode: "560024", lat: 13.0358, lon: 77.5970, avgTransitTime: "2–4 Hours", startingPrice: 2900, dispatchHub: "Hebbal Ring Road Logistics Hub", propertyMix: "Lakefront Towers · Corporate Campuses · Row Villas", nearbyCorridors: ["Manyata Tech Park", "Sahakar Nagar", "Nagawara", "Yelahanka"] },
  { name: "Yelahanka", zone: "North Bengaluru", pincode: "560064", lat: 13.1007, lon: 77.5963, avgTransitTime: "3–5 Hours", startingPrice: 3000, dispatchHub: "New Town & Airport Corridor Hub", propertyMix: "Integrated Townships · Defence Enclaves · Villa Plots", nearbyCorridors: ["Jakkur", "Sahakar Nagar", "Hebbal", "Devanahalli"] },
  { name: "KR Puram", zone: "East Tech Belt", pincode: "560036", lat: 13.0012, lon: 77.6962, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Tin Factory & Old Madras Road Hub", propertyMix: "Gated Apartments · Independent Houses · Industrial Units", nearbyCorridors: ["Mahadevapura", "Ramamurthy Nagar", "Whitefield", "CV Raman Nagar"] },
  { name: "Mahadevapura", zone: "East Tech Belt", pincode: "560048", lat: 12.9882, lon: 77.6897, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Bagmane & Phoenix ORR Hub", propertyMix: "IT Park Residences · High-Rise Condominiums · Flats", nearbyCorridors: ["KR Puram", "Brookefield", "Whitefield", "CV Raman Nagar"] },
  { name: "Brookefield", zone: "East Tech Belt", pincode: "560037", lat: 12.9665, lon: 77.7176, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "AECS Layout & Kundalahalli Hub", propertyMix: "AECS Villas · Tech Professional Flats · Gated Complexes", nearbyCorridors: ["Whitefield", "Marathahalli", "Mahadevapura", "Kadugodi"] },
  { name: "Hennur", zone: "North Bengaluru", pincode: "560043", lat: 13.0427, lon: 77.6416, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Hennur Cross & ORR North Hub", propertyMix: "New Townships · Gated Villas · Residential Layouts", nearbyCorridors: ["Kalyan Nagar", "Nagawara", "Thanisandra", "Manyata Tech Park"] },
  { name: "Kalyan Nagar", zone: "North Bengaluru", pincode: "560043", lat: 13.0280, lon: 77.6408, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "HRBR Layout Dispatch Point", propertyMix: "HRBR Independent Houses · Boutique Flats · Offices", nearbyCorridors: ["Hennur", "Ramamurthy Nagar", "Nagawara", "Ulsoor"] },
  { name: "CV Raman Nagar", zone: "East Tech Belt", pincode: "560093", lat: 12.9855, lon: 77.6639, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Bagmane & Baiyappanahalli Hub", propertyMix: "Defence Quarters · Mid-Rise Flats · Tech Residences", nearbyCorridors: ["Indiranagar", "KR Puram", "Mahadevapura", "Marathahalli"] },
  { name: "Domlur", zone: "Central & CBD", pincode: "560071", lat: 12.9609, lon: 77.6387, avgTransitTime: "2–3 Hours", startingPrice: 2800, dispatchHub: "EGL & Inner Ring Road Hub", propertyMix: "Executive Condos · Business Suites · Bungalows", nearbyCorridors: ["Indiranagar", "Koramangala", "Ulsoor", "Richmond Town"] },
  { name: "Ulsoor", zone: "Central & CBD", pincode: "560008", lat: 12.9817, lon: 77.6285, avgTransitTime: "2–3 Hours", startingPrice: 2800, dispatchHub: "MG Road & Ulsoor Lake Hub", propertyMix: "Central Apartments · Heritage Residences · CBD Offices", nearbyCorridors: ["Indiranagar", "Richmond Town", "Domlur", "CV Raman Nagar"] },
  { name: "Malleshwaram", zone: "West Bengaluru", pincode: "560003", lat: 13.0055, lon: 77.5692, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "West of Chord Road HQ Hub", propertyMix: "Classic Bungalows · Luxury Apartments · Heritage Crosses", nearbyCorridors: ["Rajajinagar", "Yeshwanthpur", "Hebbal", "Basavanagudi"] },
  { name: "Rajajinagar", zone: "West Bengaluru", pincode: "560010", lat: 12.9982, lon: 77.5530, avgTransitTime: "2–3 Hours", startingPrice: 2700, dispatchHub: "PackYatra West Chord HQ", propertyMix: "Blocks & Stages · Commercial Showrooms · High-Rises", nearbyCorridors: ["Malleshwaram", "Vijayanagar", "Yeshwanthpur", "Magadi Road"] },
  { name: "Basavanagudi", zone: "South Bengaluru", pincode: "560004", lat: 12.9406, lon: 77.5738, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Lalbagh & Gandhi Bazaar Hub", propertyMix: "Heritage Homes · Independent Floors · Boutique Flats", nearbyCorridors: ["Jayanagar", "Banashankari", "Richmond Town", "Vijayanagar"] },
  { name: "Vijayanagar", zone: "West Bengaluru", pincode: "560040", lat: 12.9719, lon: 77.5327, avgTransitTime: "2–4 Hours", startingPrice: 2700, dispatchHub: "Chord Road & Magadi Hub", propertyMix: "Family Residences · Metro-Belt Flats · Commercial Floors", nearbyCorridors: ["Rajajinagar", "Chandra Layout", "Nagarbhavi", "Magadi Road"] },
  { name: "Nagarbhavi", zone: "West Bengaluru", pincode: "560072", lat: 12.9592, lon: 77.5112, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Outer Ring Road West Hub", propertyMix: "BDA Layouts · University Enclaves · Duplex Homes", nearbyCorridors: ["Chandra Layout", "Vijayanagar", "Kengeri", "Rajarajeshwari Nagar"] },
  { name: "Rajarajeshwari Nagar", zone: "West Bengaluru", pincode: "560098", lat: 12.9279, lon: 77.5150, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "RR Nagar Arch & Mysore Road Hub", propertyMix: "Gated Layouts · Villa Plots · Tech Campus Homes", nearbyCorridors: ["Kengeri", "Mysore Road", "Banashankari", "Nagarbhavi"] },
  { name: "Mysore Road", zone: "West Bengaluru", pincode: "560039", lat: 12.9452, lon: 77.5236, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Nayandahalli & Kengeri Hub", propertyMix: "Metro Corridor Flats · Industrial Warehouses · Societies", nearbyCorridors: ["Vijayanagar", "Rajarajeshwari Nagar", "Kengeri", "Chandra Layout"] },
  { name: "Bannerghatta Road", zone: "South Bengaluru", pincode: "560076", lat: 12.8891, lon: 77.5968, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "IIMB & Hulimavu Operations Hub", propertyMix: "High-Rise Societies · Villa Townships · Corporate Offices", nearbyCorridors: ["Arekere", "Hulimavu", "JP Nagar", "BTM Layout"] },
  { name: "Begur Road", zone: "South-East IT Corridor", pincode: "560068", lat: 12.8788, lon: 77.6305, avgTransitTime: "3–5 Hours", startingPrice: 2800, dispatchHub: "Bommanahalli & Begur Dispatch", propertyMix: "Mega Apartments · Upcoming Townships · Row Houses", nearbyCorridors: ["Bommanahalli", "Hulimavu", "Electronic City", "Singasandra"] },
  { name: "Bommanahalli", zone: "South-East IT Corridor", pincode: "560068", lat: 12.9006, lon: 77.6249, avgTransitTime: "2–4 Hours", startingPrice: 2700, dispatchHub: "Silk Board & Hosur Road Hub", propertyMix: "Residential Blocks · Independent Floors · Commercial Hubs", nearbyCorridors: ["HSR Layout", "Begur Road", "Singasandra", "BTM Layout"] },
  { name: "Singasandra", zone: "South-East IT Corridor", pincode: "560068", lat: 12.8808, lon: 77.6485, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Hosur Road & Kudlu Gate Hub", propertyMix: "Gated Apartments · IT Residences · Compact Flats", nearbyCorridors: ["Electronic City", "Bommanahalli", "Begur Road", "HSR Layout"] },
  { name: "Arekere", zone: "South Bengaluru", pincode: "560076", lat: 12.8869, lon: 77.6003, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Bannerghatta & Meenakshi Hub", propertyMix: "Lakeview Apartments · Family Layouts · Duplex Homes", nearbyCorridors: ["Hulimavu", "Bannerghatta Road", "JP Nagar", "BTM Layout"] },
  { name: "Hulimavu", zone: "South Bengaluru", pincode: "560076", lat: 12.8772, lon: 77.6032, avgTransitTime: "3–4 Hours", startingPrice: 2800, dispatchHub: "Bannerghatta South Dispatch", propertyMix: "Residential Enclaves · Gated Flats · Villas", nearbyCorridors: ["Arekere", "Bannerghatta Road", "Begur Road", "JP Nagar"] },
  { name: "Kadugodi", zone: "East Tech Belt", pincode: "560067", lat: 12.9968, lon: 77.7611, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Whitefield Metro & Hope Farm Hub", propertyMix: "Metro-Linked Societies · Township Villas · Apartments", nearbyCorridors: ["Whitefield", "Brookefield", "KR Puram", "Mahadevapura"] },
  { name: "Ramamurthy Nagar", zone: "East Tech Belt", pincode: "560016", lat: 13.0160, lon: 77.6788, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "ORR East & KR Puram Bridge Hub", propertyMix: "Independent Homes · Multi-Unit Flats · Layouts", nearbyCorridors: ["KR Puram", "Kalyan Nagar", "Hennur", "CV Raman Nagar"] },
  { name: "Thanisandra", zone: "North Bengaluru", pincode: "560077", lat: 13.0588, lon: 77.6303, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Manyata & Bhartiya City Hub", propertyMix: "Integrated Townships · Tech Residences · High-Rises", nearbyCorridors: ["Manyata Tech Park", "Nagawara", "Hennur", "Jakkur"] },
  { name: "Jakkur", zone: "North Bengaluru", pincode: "560064", lat: 13.0764, lon: 77.6059, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Airport Road & Jakkur Hub", propertyMix: "Lakefront Condominiums · Luxury Villas · Plots", nearbyCorridors: ["Yelahanka", "Sahakar Nagar", "Thanisandra", "Hebbal"] },
  { name: "Nagawara", zone: "North Bengaluru", pincode: "560045", lat: 13.0446, lon: 77.6203, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Manyata Outer Ring Road Hub", propertyMix: "Tech Park Housing · Executive Flats · Commercial Suites", nearbyCorridors: ["Manyata Tech Park", "Hebbal", "Thanisandra", "Kalyan Nagar"] },
  { name: "Sahakar Nagar", zone: "North Bengaluru", pincode: "560092", lat: 13.0620, lon: 77.5835, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Kodigehalli & NH-44 Hub", propertyMix: "BDA Independent Houses · Family Apartments · Villas", nearbyCorridors: ["Hebbal", "Yelahanka", "Jakkur", "Manyata Tech Park"] },
  { name: "Manyata Tech Park", zone: "North Bengaluru", pincode: "560045", lat: 13.0457, lon: 77.6206, avgTransitTime: "2–4 Hours", startingPrice: 2900, dispatchHub: "Nagawara ORR Tech Hub", propertyMix: "Corporate Offices · IT Workstations · Serviced Residences", nearbyCorridors: ["Nagawara", "Hebbal", "Thanisandra", "Hennur"] },
  { name: "Peenya", zone: "West Bengaluru", pincode: "560058", lat: 13.0285, lon: 77.5197, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Tumkur Road & Peenya Industrial Hub", propertyMix: "Industrial Machinery · Warehouses · Residential Blocks", nearbyCorridors: ["Yeshwanthpur", "Nelamangala", "Rajajinagar", "Malleshwaram"] },
  { name: "Yeshwanthpur", zone: "West Bengaluru", pincode: "560022", lat: 13.0250, lon: 77.5408, avgTransitTime: "2–4 Hours", startingPrice: 2800, dispatchHub: "Tumkur Road & Orion Hub", propertyMix: "Luxury High-Rises · Commercial Warehouses · Flats", nearbyCorridors: ["Malleshwaram", "Rajajinagar", "Peenya", "Hebbal"] },
  { name: "Nelamangala", zone: "West Bengaluru", pincode: "562123", lat: 13.0997, lon: 77.3941, avgTransitTime: "3–5 Hours", startingPrice: 3100, dispatchHub: "NH-48 Logistics Corridor Hub", propertyMix: "Township Plots · Industrial Godowns · Independent Homes", nearbyCorridors: ["Peenya", "Yeshwanthpur", "Magadi Road", "Rajajinagar"] },
  { name: "Devanahalli", zone: "North Bengaluru", pincode: "562110", lat: 13.2473, lon: 77.7131, avgTransitTime: "4–6 Hours", startingPrice: 3200, dispatchHub: "KIA Airport Cargo & Tech Hub", propertyMix: "Airport Villas · Aerospace Park Offices · Gated Plotted Homes", nearbyCorridors: ["Yelahanka", "Jakkur", "Hebbal", "Thanisandra"] },
  { name: "Kengeri", zone: "West Bengaluru", pincode: "560060", lat: 12.9177, lon: 77.4833, avgTransitTime: "3–5 Hours", startingPrice: 2900, dispatchHub: "Satellite Town & NICE Road Hub", propertyMix: "Satellite Town Flats · Villa Communities · Family Homes", nearbyCorridors: ["Rajarajeshwari Nagar", "Mysore Road", "Nagarbhavi", "Banashankari"] },
  { name: "Magadi Road", zone: "West Bengaluru", pincode: "560023", lat: 12.9765, lon: 77.5425, avgTransitTime: "2–4 Hours", startingPrice: 2700, dispatchHub: "Tollgate & Chord Road Hub", propertyMix: "Residential Layouts · Commercial Units · Apartments", nearbyCorridors: ["Rajajinagar", "Vijayanagar", "Chandra Layout", "Peenya"] },
  { name: "Chandra Layout", zone: "West Bengaluru", pincode: "560040", lat: 12.9585, lon: 77.5269, avgTransitTime: "2–4 Hours", startingPrice: 2700, dispatchHub: "Attiguppe & Vijayanagar Hub", propertyMix: "Duplex Homes · BDA Plots · Boutique Apartments", nearbyCorridors: ["Vijayanagar", "Nagarbhavi", "Mysore Road", "Magadi Road"] },
  { name: "Richmond Town", zone: "Central & CBD", pincode: "560025", lat: 12.9660, lon: 77.6030, avgTransitTime: "2–3 Hours", startingPrice: 3000, dispatchHub: "MG Road & Residency Road Hub", propertyMix: "Luxury Penthouses · Heritage Bungalows · CBD Suites", nearbyCorridors: ["Ulsoor", "Domlur", "Koramangala", "Indiranagar"] },
];

export const toLocalitySlug = (name) =>
  name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const WITHIN_CITY_LOCALITIES = RAW_LOCALITIES.map((item) => ({
  ...item,
  slug: toLocalitySlug(item.name),
  title: `Packers And Movers in ${item.name}, Bangalore`,
  formattedAddress: `${item.name}, Bengaluru, Karnataka ${item.pincode}, India`,
  coords: { lat: item.lat, lon: item.lon },
}));

export const findLocalityBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  return (
    WITHIN_CITY_LOCALITIES.find(
      (loc) =>
        loc.slug === normalized ||
        `packers-and-movers-in-${loc.slug}` === normalized ||
        `${loc.slug}-bangalore` === normalized
    ) || null
  );
};
