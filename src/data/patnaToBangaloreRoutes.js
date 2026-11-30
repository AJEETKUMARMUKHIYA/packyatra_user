// src/data/patnaToBangaloreRoutes.js

export const BANGALORE_DESTINATION = {
  city: "Bangalore",
  state: "Karnataka",
  formatted: "Bangalore, Karnataka, India",
  coords: { lat: 12.9716, lon: 77.5946 },
};

const RAW_PATNA_LOCATIONS = [
  { originLocation: "Kankarbagh", zone: "South-Central Patna", pincode: "800020", distanceKm: 2068, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6004, lon: 85.1578 },
  { originLocation: "Boring Road", zone: "Central Patna", pincode: "800001", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6155, lon: 85.1174 },
  { originLocation: "Bailey Road", zone: "West Patna Corridor", pincode: "800014", distanceKm: 2072, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6095, lon: 85.0885 },
  { originLocation: "Patliputra Colony", zone: "North-West Patna", pincode: "800013", distanceKm: 2074, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6263, lon: 85.1072 },
  { originLocation: "Rajendra Nagar", zone: "Central-East Patna", pincode: "800016", distanceKm: 2069, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6025, lon: 85.1636 },
  { originLocation: "Danapur", zone: "West Patna", pincode: "801503", distanceKm: 2076, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6290, lon: 85.0442 },
  { originLocation: "Raja Bazar", zone: "West Patna Corridor", pincode: "800014", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6096, lon: 85.0837 },
  { originLocation: "Ashiana Nagar", zone: "West Patna", pincode: "800025", distanceKm: 2073, transitDays: "4–6 Days", basePrice: 18100, lat: 25.6197, lon: 85.0757 },
  { originLocation: "Fraser Road", zone: "Central CBD Patna", pincode: "800001", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6080, lon: 85.1380 },
  { originLocation: "Exhibition Road", zone: "Central CBD Patna", pincode: "800001", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6088, lon: 85.1436 },
  { originLocation: "Dakbungalow Crossing", zone: "Central CBD Patna", pincode: "800001", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6104, lon: 85.1376 },
  { originLocation: "Gandhi Maidan", zone: "Central CBD Patna", pincode: "800001", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6177, lon: 85.1445 },
  { originLocation: "Kidwaipuri", zone: "Central Patna", pincode: "800001", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6119, lon: 85.1260 },
  { originLocation: "Sri Krishna Puri", zone: "Central Patna", pincode: "800001", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6161, lon: 85.1145 },
  { originLocation: "Shastri Nagar", zone: "West-Central Patna", pincode: "800023", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6114, lon: 85.0982 },
  { originLocation: "Gardanibagh", zone: "South-Central Patna", pincode: "800002", distanceKm: 2067, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5968, lon: 85.1189 },
  { originLocation: "Anisabad", zone: "South-West Patna", pincode: "800002", distanceKm: 2065, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5882, lon: 85.1003 },
  { originLocation: "Phulwari Sharif", zone: "South-West Patna", pincode: "801505", distanceKm: 2063, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5761, lon: 85.0761 },
  { originLocation: "Khagaul", zone: "West Patna", pincode: "801105", distanceKm: 2069, transitDays: "4–6 Days", basePrice: 18100, lat: 25.5797, lon: 85.0439 },
  { originLocation: "Saguna More", zone: "West Patna", pincode: "801503", distanceKm: 2074, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6152, lon: 85.0450 },
  { originLocation: "Rupaspur", zone: "West Patna", pincode: "801503", distanceKm: 2073, transitDays: "4–6 Days", basePrice: 18100, lat: 25.6134, lon: 85.0604 },
  { originLocation: "Gola Road", zone: "West Patna", pincode: "801503", distanceKm: 2075, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6238, lon: 85.0537 },
  { originLocation: "Digha", zone: "North-West Patna", pincode: "800011", distanceKm: 2077, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6433, lon: 85.0844 },
  { originLocation: "Kurji", zone: "North Patna", pincode: "800010", distanceKm: 2076, transitDays: "4–6 Days", basePrice: 18200, lat: 25.6391, lon: 85.1077 },
  { originLocation: "Rajiv Nagar", zone: "North-West Patna", pincode: "800024", distanceKm: 2074, transitDays: "4–6 Days", basePrice: 18100, lat: 25.6279, lon: 85.0878 },
  { originLocation: "Patrakar Nagar", zone: "South-Central Patna", pincode: "800020", distanceKm: 2067, transitDays: "4–6 Days", basePrice: 18000, lat: 25.5955, lon: 85.1544 },
  { originLocation: "Hanuman Nagar", zone: "South-Central Patna", pincode: "800020", distanceKm: 2067, transitDays: "4–6 Days", basePrice: 18000, lat: 25.5924, lon: 85.1631 },
  { originLocation: "Kumhrar", zone: "East Patna", pincode: "800026", distanceKm: 2068, transitDays: "4–6 Days", basePrice: 18000, lat: 25.5988, lon: 85.1820 },
  { originLocation: "Agamkuan", zone: "East Patna", pincode: "800007", distanceKm: 2069, transitDays: "4–6 Days", basePrice: 18000, lat: 25.5973, lon: 85.1932 },
  { originLocation: "Zero Mile", zone: "South-East Patna", pincode: "800007", distanceKm: 2065, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5829, lon: 85.1912 },
  { originLocation: "Patna City", zone: "East Patna", pincode: "800008", distanceKm: 2072, transitDays: "4–6 Days", basePrice: 18100, lat: 25.5964, lon: 85.2271 },
  { originLocation: "Gulzarbagh", zone: "East Patna", pincode: "800007", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6039, lon: 85.2036 },
  { originLocation: "Alamganj", zone: "East Patna", pincode: "800007", distanceKm: 2071, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6079, lon: 85.1965 },
  { originLocation: "Mahendru", zone: "North-East Patna", pincode: "800006", distanceKm: 2072, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6171, lon: 85.1743 },
  { originLocation: "Ashok Rajpath", zone: "North-East Patna", pincode: "800004", distanceKm: 2072, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6199, lon: 85.1640 },
  { originLocation: "Kadamkuan", zone: "Central-East Patna", pincode: "800003", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6111, lon: 85.1544 },
  { originLocation: "Buddha Colony", zone: "North-Central Patna", pincode: "800001", distanceKm: 2072, transitDays: "4–6 Days", basePrice: 18000, lat: 25.6227, lon: 85.1266 },
  { originLocation: "Mithapur", zone: "South-Central Patna", pincode: "800001", distanceKm: 2067, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5965, lon: 85.1341 },
  { originLocation: "Jakkanpur", zone: "South-Central Patna", pincode: "800001", distanceKm: 2068, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5993, lon: 85.1286 },
  { originLocation: "Sipara", zone: "South Patna", pincode: "800020", distanceKm: 2063, transitDays: "4–6 Days", basePrice: 17800, lat: 25.5739, lon: 85.1342 },
  { originLocation: "Beur", zone: "South-West Patna", pincode: "800002", distanceKm: 2063, transitDays: "4–6 Days", basePrice: 17800, lat: 25.5742, lon: 85.1066 },
  { originLocation: "Bihta", zone: "Greater Patna West", pincode: "801103", distanceKm: 2079, transitDays: "5–6 Days", basePrice: 18500, lat: 25.5579, lon: 84.8726 },
  { originLocation: "Fatuha", zone: "Greater Patna East", pincode: "803201", distanceKm: 2076, transitDays: "5–6 Days", basePrice: 18400, lat: 25.5091, lon: 85.3075 },
  { originLocation: "Sampatchak", zone: "South-East Patna", pincode: "800007", distanceKm: 2061, transitDays: "4–6 Days", basePrice: 17800, lat: 25.5458, lon: 85.1743 },
  { originLocation: "Ramkrishna Nagar", zone: "South Patna", pincode: "800027", distanceKm: 2064, transitDays: "4–6 Days", basePrice: 17900, lat: 25.5761, lon: 85.1588 },
];

export const toPatnaToBangaloreSlug = (originLocation) =>
  `${originLocation
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}-patna-to-bangalore`;

export const PATNA_TO_BANGALORE_ROUTES = RAW_PATNA_LOCATIONS.map((item) => ({
  ...item,
  slug: toPatnaToBangaloreSlug(item.originLocation),
  title: `Packers And Movers from ${item.originLocation}, Patna to Bangalore`,
  shortTitle: `${item.originLocation} to Bangalore`,
  formattedOrigin: `${item.originLocation}, Patna, Bihar ${item.pincode}, India`,
  coords: { lat: item.lat, lon: item.lon },
}));

export const findPatnaRouteBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  const exact = PATNA_TO_BANGALORE_ROUTES.find(
    (r) =>
      r.slug === normalized ||
      r.originLocation
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") === normalized
  );
  if (exact) return exact;

  // Support fallback for any "<area>-patna-to-bangalore" URL
  if (
    normalized.endsWith("-patna-to-bangalore") &&
    normalized !== "patna-to-bangalore"
  ) {
    const areaPart = normalized
      .replace(/-patna-to-bangalore$/, "")
      .replace(/-/g, " ");
    const formattedArea = areaPart.replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      originLocation: formattedArea,
      zone: "Patna Metropolitan Area",
      pincode: "800001",
      distanceKm: 2070,
      transitDays: "4–6 Days",
      basePrice: 18000,
      slug: normalized,
      title: `Packers And Movers from ${formattedArea}, Patna to Bangalore`,
      shortTitle: `${formattedArea} to Bangalore`,
      formattedOrigin: `${formattedArea}, Patna, Bihar, India`,
      coords: { lat: 25.5941, lon: 85.1376 },
    };
  }

  return null;
};
