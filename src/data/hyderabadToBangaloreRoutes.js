// src/data/hyderabadToBangaloreRoutes.js

export const BANGALORE_DESTINATION = {
  city: "Bangalore",
  state: "Karnataka",
  formatted: "Bangalore, Karnataka, India",
  coords: { lat: 12.9716, lon: 77.5946 },
};

const RAW_HYDERABAD_LOCATIONS = [
  { originLocation: "Gachibowli", zone: "West IT Corridor", pincode: "500032", distanceKm: 572, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4401, lon: 78.3489 },
  { originLocation: "Madhapur", zone: "West IT Corridor", pincode: "500081", distanceKm: 576, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4483, lon: 78.3915 },
  { originLocation: "HITEC City", zone: "West IT Corridor", pincode: "500081", distanceKm: 575, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4435, lon: 78.3772 },
  { originLocation: "Kondapur", zone: "West IT Corridor", pincode: "500084", distanceKm: 578, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4622, lon: 78.3568 },
  { originLocation: "Jubilee Hills", zone: "Central & West", pincode: "500033", distanceKm: 574, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4326, lon: 78.4071 },
  { originLocation: "Banjara Hills", zone: "Central Hyderabad", pincode: "500034", distanceKm: 573, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4156, lon: 78.4347 },
  { originLocation: "Kukatpally", zone: "North-West Hyderabad", pincode: "500072", distanceKm: 583, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4948, lon: 78.3996 },
  { originLocation: "KPHB Colony", zone: "North-West Hyderabad", pincode: "500072", distanceKm: 582, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4933, lon: 78.3914 },
  { originLocation: "Miyapur", zone: "North-West Hyderabad", pincode: "500049", distanceKm: 586, transitDays: "1–2 Days", basePrice: 9300, lat: 17.4968, lon: 78.3614 },
  { originLocation: "Manikonda", zone: "West IT Corridor", pincode: "500089", distanceKm: 568, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4059, lon: 78.3827 },
  { originLocation: "Financial District", zone: "West IT Corridor", pincode: "500032", distanceKm: 569, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4165, lon: 78.3426 },
  { originLocation: "Nanakramguda", zone: "West IT Corridor", pincode: "500032", distanceKm: 570, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4202, lon: 78.3444 },
  { originLocation: "Kokapet", zone: "West IT Corridor", pincode: "500075", distanceKm: 566, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3924, lon: 78.3324 },
  { originLocation: "Nallagandla", zone: "West IT Corridor", pincode: "500019", distanceKm: 580, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4666, lon: 78.3106 },
  { originLocation: "Tellapur", zone: "West IT Corridor", pincode: "502032", distanceKm: 581, transitDays: "1–2 Days", basePrice: 9300, lat: 17.4658, lon: 78.2827 },
  { originLocation: "Chandanagar", zone: "North-West Hyderabad", pincode: "500050", distanceKm: 585, transitDays: "1–2 Days", basePrice: 9300, lat: 17.4937, lon: 78.3292 },
  { originLocation: "Bachupally", zone: "North-West Hyderabad", pincode: "500090", distanceKm: 590, transitDays: "1–2 Days", basePrice: 9400, lat: 17.5471, lon: 78.3853 },
  { originLocation: "Nizampet", zone: "North-West Hyderabad", pincode: "500090", distanceKm: 587, transitDays: "1–2 Days", basePrice: 9300, lat: 17.5169, lon: 78.3788 },
  { originLocation: "Pragathi Nagar", zone: "North-West Hyderabad", pincode: "500090", distanceKm: 588, transitDays: "1–2 Days", basePrice: 9300, lat: 17.5194, lon: 78.3961 },
  { originLocation: "Begumpet", zone: "Central Hyderabad", pincode: "500016", distanceKm: 577, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4437, lon: 78.4614 },
  { originLocation: "Ameerpet", zone: "Central Hyderabad", pincode: "500016", distanceKm: 575, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4375, lon: 78.4482 },
  { originLocation: "Somajiguda", zone: "Central Hyderabad", pincode: "500082", distanceKm: 574, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4254, lon: 78.4596 },
  { originLocation: "Panjagutta", zone: "Central Hyderabad", pincode: "500082", distanceKm: 574, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4262, lon: 78.4519 },
  { originLocation: "Khairatabad", zone: "Central Hyderabad", pincode: "500004", distanceKm: 572, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4105, lon: 78.4609 },
  { originLocation: "Secunderabad", zone: "North & Secunderabad", pincode: "500003", distanceKm: 580, transitDays: "1–2 Days", basePrice: 9100, lat: 17.4399, lon: 78.4983 },
  { originLocation: "Sainikpuri", zone: "North & Secunderabad", pincode: "500094", distanceKm: 588, transitDays: "1–2 Days", basePrice: 9300, lat: 17.4882, lon: 78.5453 },
  { originLocation: "Kompally", zone: "North & Secunderabad", pincode: "500014", distanceKm: 593, transitDays: "1–2 Days", basePrice: 9400, lat: 17.5376, lon: 78.4847 },
  { originLocation: "Alwal", zone: "North & Secunderabad", pincode: "500010", distanceKm: 589, transitDays: "1–2 Days", basePrice: 9300, lat: 17.5034, lon: 78.5067 },
  { originLocation: "Malkajgiri", zone: "North & Secunderabad", pincode: "500047", distanceKm: 584, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4472, lon: 78.5326 },
  { originLocation: "Bowenpally", zone: "North & Secunderabad", pincode: "500011", distanceKm: 582, transitDays: "1–2 Days", basePrice: 9100, lat: 17.4728, lon: 78.4774 },
  { originLocation: "Tarnaka", zone: "East Hyderabad", pincode: "500017", distanceKm: 581, transitDays: "1–2 Days", basePrice: 9100, lat: 17.4275, lon: 78.5349 },
  { originLocation: "Habsiguda", zone: "East Hyderabad", pincode: "500007", distanceKm: 582, transitDays: "1–2 Days", basePrice: 9100, lat: 17.4191, lon: 78.5446 },
  { originLocation: "Uppal", zone: "East Hyderabad", pincode: "500039", distanceKm: 584, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4018, lon: 78.5602 },
  { originLocation: "Nacharam", zone: "East Hyderabad", pincode: "500076", distanceKm: 585, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4328, lon: 78.5612 },
  { originLocation: "ECIL", zone: "East Hyderabad", pincode: "500062", distanceKm: 589, transitDays: "1–2 Days", basePrice: 9300, lat: 17.4757, lon: 78.5734 },
  { originLocation: "LB Nagar", zone: "South-East Hyderabad", pincode: "500074", distanceKm: 576, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3457, lon: 78.5522 },
  { originLocation: "Dilsukhnagar", zone: "South-East Hyderabad", pincode: "500060", distanceKm: 574, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3688, lon: 78.5247 },
  { originLocation: "Kothapet", zone: "South-East Hyderabad", pincode: "500035", distanceKm: 575, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3728, lon: 78.5416 },
  { originLocation: "Vanasthalipuram", zone: "South-East Hyderabad", pincode: "500070", distanceKm: 579, transitDays: "1–2 Days", basePrice: 9100, lat: 17.3267, lon: 78.5735 },
  { originLocation: "Shamshabad", zone: "South Hyderabad", pincode: "501218", distanceKm: 552, transitDays: "1–2 Days", basePrice: 8800, lat: 17.2588, lon: 78.4071 },
  { originLocation: "Attapur", zone: "South Hyderabad", pincode: "500048", distanceKm: 562, transitDays: "1–2 Days", basePrice: 8900, lat: 17.3666, lon: 78.4316 },
  { originLocation: "Rajendranagar", zone: "South Hyderabad", pincode: "500030", distanceKm: 558, transitDays: "1–2 Days", basePrice: 8900, lat: 17.3249, lon: 78.4018 },
  { originLocation: "Mehdipatnam", zone: "Central & South", pincode: "500028", distanceKm: 566, transitDays: "1–2 Days", basePrice: 8900, lat: 17.3959, lon: 78.4399 },
  { originLocation: "Tolichowki", zone: "West & Central", pincode: "500008", distanceKm: 568, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3999, lon: 78.4148 },
  { originLocation: "Shaikpet", zone: "West IT Corridor", pincode: "500008", distanceKm: 569, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4079, lon: 78.3995 },
  { originLocation: "Himayatnagar", zone: "Central Hyderabad", pincode: "500029", distanceKm: 573, transitDays: "1–2 Days", basePrice: 9000, lat: 17.4027, lon: 78.4839 },
  { originLocation: "Abids", zone: "Central Hyderabad", pincode: "500001", distanceKm: 571, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3906, lon: 78.4777 },
  { originLocation: "Nampally", zone: "Central Hyderabad", pincode: "500001", distanceKm: 571, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3917, lon: 78.4671 },
  { originLocation: "Lingampally", zone: "North-West Hyderabad", pincode: "500019", distanceKm: 584, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4883, lon: 78.3168 },
  { originLocation: "Hafeezpet", zone: "North-West Hyderabad", pincode: "500049", distanceKm: 581, transitDays: "1–2 Days", basePrice: 9200, lat: 17.4793, lon: 78.3602 },
];

export const toHyderabadToBangaloreSlug = (originLocation) =>
  `${originLocation
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}-hyderabad-to-bangalore`;

export const HYDERABAD_TO_BANGALORE_ROUTES = RAW_HYDERABAD_LOCATIONS.map(
  (item) => ({
    ...item,
    slug: toHyderabadToBangaloreSlug(item.originLocation),
    title: `Packers And Movers from ${item.originLocation}, Hyderabad to Bangalore`,
    shortTitle: `${item.originLocation} to Bangalore`,
    formattedOrigin: `${item.originLocation}, Hyderabad, Telangana ${item.pincode}, India`,
    coords: { lat: item.lat, lon: item.lon },
  })
);

export const findHyderabadRouteBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  const exact = HYDERABAD_TO_BANGALORE_ROUTES.find(
    (r) =>
      r.slug === normalized ||
      r.originLocation
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") === normalized
  );
  if (exact) return exact;

  // Support fallback for any "<area>-hyderabad-to-bangalore" URL
  if (
    normalized.endsWith("-hyderabad-to-bangalore") &&
    normalized !== "hyderabad-to-bangalore"
  ) {
    const areaPart = normalized
      .replace(/-hyderabad-to-bangalore$/, "")
      .replace(/-/g, " ");
    const formattedArea = areaPart.replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      originLocation: formattedArea,
      zone: "Hyderabad Metropolitan Area",
      pincode: "500001",
      distanceKm: 575,
      transitDays: "1–2 Days",
      basePrice: 9000,
      slug: normalized,
      title: `Packers And Movers from ${formattedArea}, Hyderabad to Bangalore`,
      shortTitle: `${formattedArea} to Bangalore`,
      formattedOrigin: `${formattedArea}, Hyderabad, Telangana, India`,
      coords: { lat: 17.385, lon: 78.4867 },
    };
  }

  return null;
};
