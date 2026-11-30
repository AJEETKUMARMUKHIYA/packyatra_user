// src/data/intercityRoutes.js

export const BANGALORE_ORIGIN = {
  city: "Bangalore",
  state: "Karnataka",
  formatted: "Bangalore, Karnataka, India",
  coords: { lat: 12.9716, lon: 77.5946 },
};

const RAW_ROUTES = [
  { destination: "Mumbai", state: "Maharashtra", distanceKm: 984, transitDays: "2–3 Days", basePrice: 13500, lat: 19.076, lon: 72.8777 },
  { destination: "Pune", state: "Maharashtra", distanceKm: 842, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5204, lon: 73.8567 },
  { destination: "Chennai", state: "Tamil Nadu", distanceKm: 346, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0827, lon: 80.2707 },
  { destination: "Gurgaon", state: "Haryana", distanceKm: 2150, transitDays: "4–5 Days", basePrice: 18500, lat: 28.4595, lon: 77.0266 },
  { destination: "Hyderabad", state: "Telangana", distanceKm: 575, transitDays: "1–2 Days", basePrice: 9000, lat: 17.385, lon: 78.4867 },
  { destination: "Delhi", state: "Delhi NCR", distanceKm: 2175, transitDays: "4–5 Days", basePrice: 18500, lat: 28.7041, lon: 77.1025 },
  { destination: "Greater Noida", state: "Uttar Pradesh", distanceKm: 2160, transitDays: "4–5 Days", basePrice: 18500, lat: 28.4744, lon: 77.504 },
  { destination: "Faridabad", state: "Haryana", distanceKm: 2140, transitDays: "4–5 Days", basePrice: 18000, lat: 28.4089, lon: 77.3178 },
  { destination: "Noida", state: "Uttar Pradesh", distanceKm: 2170, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5355, lon: 77.391 },
  { destination: "Ghaziabad", state: "Uttar Pradesh", distanceKm: 2180, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6692, lon: 77.4538 },
  { destination: "Kolkata", state: "West Bengal", distanceKm: 1870, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5726, lon: 88.3639 },
  { destination: "Surat", state: "Gujarat", distanceKm: 1260, transitDays: "3–4 Days", basePrice: 14500, lat: 21.1702, lon: 72.8311 },
  { destination: "Indore", state: "Madhya Pradesh", distanceKm: 1400, transitDays: "3–4 Days", basePrice: 15000, lat: 22.7196, lon: 75.8577 },
  { destination: "Jaipur", state: "Rajasthan", distanceKm: 1920, transitDays: "4–5 Days", basePrice: 17500, lat: 26.9124, lon: 75.7873 },
  { destination: "Coimbatore", state: "Tamil Nadu", distanceKm: 365, transitDays: "1–2 Days", basePrice: 7500, lat: 11.0168, lon: 76.9558 },
  { destination: "Ahmedabad", state: "Gujarat", distanceKm: 1490, transitDays: "3–4 Days", basePrice: 15500, lat: 23.0225, lon: 72.5714 },
  { destination: "Belgaum", state: "Karnataka", distanceKm: 505, transitDays: "1–2 Days", basePrice: 8500, lat: 15.8497, lon: 74.4977 },
  { destination: "Bhopal", state: "Madhya Pradesh", distanceKm: 1440, transitDays: "3–4 Days", basePrice: 15000, lat: 23.2599, lon: 77.4126 },
  { destination: "Bhubaneswar", state: "Odisha", distanceKm: 1420, transitDays: "3–4 Days", basePrice: 15000, lat: 20.2961, lon: 85.8245 },
  { destination: "Hubli", state: "Karnataka", distanceKm: 410, transitDays: "1–2 Days", basePrice: 8000, lat: 15.3647, lon: 75.124 },
  { destination: "Kanpur", state: "Uttar Pradesh", distanceKm: 1880, transitDays: "4–5 Days", basePrice: 17000, lat: 26.4499, lon: 80.3319 },
  { destination: "Kochi", state: "Kerala", distanceKm: 548, transitDays: "1–2 Days", basePrice: 9000, lat: 9.9312, lon: 76.2673 },
  { destination: "Lucknow", state: "Uttar Pradesh", distanceKm: 1960, transitDays: "4–5 Days", basePrice: 17500, lat: 26.8467, lon: 80.9462 },
  { destination: "Madurai", state: "Tamil Nadu", distanceKm: 435, transitDays: "1–2 Days", basePrice: 8000, lat: 9.9252, lon: 78.1198 },
  { destination: "Mangalore", state: "Karnataka", distanceKm: 352, transitDays: "1–2 Days", basePrice: 7500, lat: 12.9141, lon: 74.856 },
  { destination: "Mysore", state: "Karnataka", distanceKm: 145, transitDays: "1 Day", basePrice: 5500, lat: 12.2958, lon: 76.6394 },
  { destination: "Nagpur", state: "Maharashtra", distanceKm: 1080, transitDays: "2–3 Days", basePrice: 13500, lat: 21.1458, lon: 79.0882 },
  { destination: "Nellore", state: "Andhra Pradesh", distanceKm: 385, transitDays: "1–2 Days", basePrice: 7800, lat: 14.4426, lon: 79.9865 },
  { destination: "Patna", state: "Bihar", distanceKm: 2070, transitDays: "4–6 Days", basePrice: 18000, lat: 25.5941, lon: 85.1376 },
  { destination: "Ranchi", state: "Jharkhand", distanceKm: 1750, transitDays: "4–5 Days", basePrice: 16500, lat: 23.3441, lon: 85.3096 },
  { destination: "Trivandrum", state: "Kerala", distanceKm: 730, transitDays: "2–3 Days", basePrice: 10500, lat: 8.5241, lon: 76.9366 },
  { destination: "Tirupati", state: "Andhra Pradesh", distanceKm: 250, transitDays: "1 Day", basePrice: 6500, lat: 13.6288, lon: 79.4192 },
  { destination: "Vijayawada", state: "Andhra Pradesh", distanceKm: 660, transitDays: "2 Days", basePrice: 10000, lat: 16.5062, lon: 80.648 },
  { destination: "Visakhapatnam", state: "Andhra Pradesh", distanceKm: 1010, transitDays: "2–3 Days", basePrice: 13000, lat: 17.6868, lon: 83.2185 },
  { destination: "Goa", state: "Goa", distanceKm: 560, transitDays: "1–2 Days", basePrice: 9200, lat: 15.2993, lon: 74.124 },
  { destination: "Odisha", state: "Odisha", distanceKm: 1420, transitDays: "3–4 Days", basePrice: 15000, lat: 20.9517, lon: 85.0985 },
  { destination: "Anantapur", state: "Andhra Pradesh", distanceKm: 215, transitDays: "1 Day", basePrice: 6200, lat: 14.6819, lon: 77.6006 },
  { destination: "Trichy", state: "Tamil Nadu", distanceKm: 340, transitDays: "1–2 Days", basePrice: 7500, lat: 10.7905, lon: 78.7047 },
  { destination: "Udupi", state: "Karnataka", distanceKm: 405, transitDays: "1–2 Days", basePrice: 7800, lat: 13.3409, lon: 74.7421 },
  { destination: "Salem", state: "Tamil Nadu", distanceKm: 205, transitDays: "1 Day", basePrice: 6000, lat: 11.6643, lon: 78.146 },
  { destination: "Vadodara", state: "Gujarat", distanceKm: 1380, transitDays: "3–4 Days", basePrice: 15000, lat: 22.3072, lon: 73.1812 },
  { destination: "Nagercoil", state: "Tamil Nadu", distanceKm: 660, transitDays: "2 Days", basePrice: 10000, lat: 8.1833, lon: 77.4119 },
  { destination: "Hosur", state: "Tamil Nadu", distanceKm: 42, transitDays: "Same Day / 1 Day", basePrice: 4500, lat: 12.7409, lon: 77.8253 },
  { destination: "Erode", state: "Tamil Nadu", distanceKm: 265, transitDays: "1 Day", basePrice: 6800, lat: 11.341, lon: 77.7172 },
  { destination: "Agra", state: "Uttar Pradesh", distanceKm: 1970, transitDays: "4–5 Days", basePrice: 17500, lat: 27.1767, lon: 78.0081 },
  { destination: "Chandigarh", state: "Chandigarh", distanceKm: 2420, transitDays: "5–6 Days", basePrice: 19500, lat: 30.7333, lon: 76.7794 },
  { destination: "Raipur", state: "Chhattisgarh", distanceKm: 1260, transitDays: "3–4 Days", basePrice: 14500, lat: 21.2514, lon: 81.6296 },
  { destination: "Allahabad", state: "Uttar Pradesh", distanceKm: 1790, transitDays: "4–5 Days", basePrice: 16800, lat: 25.4358, lon: 81.8463 },
  { destination: "Bellary", state: "Karnataka", distanceKm: 310, transitDays: "1–2 Days", basePrice: 7200, lat: 15.1394, lon: 76.9214 },
  { destination: "Calicut", state: "Kerala", distanceKm: 355, transitDays: "1–2 Days", basePrice: 7500, lat: 11.2588, lon: 75.7804 },
  { destination: "Chittoor", state: "Andhra Pradesh", distanceKm: 185, transitDays: "1 Day", basePrice: 6000, lat: 13.2172, lon: 79.1003 },
  { destination: "Cuttack", state: "Odisha", distanceKm: 1445, transitDays: "3–4 Days", basePrice: 15000, lat: 20.4625, lon: 85.883 },
  { destination: "Davangere", state: "Karnataka", distanceKm: 265, transitDays: "1 Day", basePrice: 6800, lat: 14.4644, lon: 75.9218 },
  { destination: "Dharwad", state: "Karnataka", distanceKm: 430, transitDays: "1–2 Days", basePrice: 8000, lat: 15.4589, lon: 75.0078 },
  { destination: "Dindigul", state: "Tamil Nadu", distanceKm: 385, transitDays: "1–2 Days", basePrice: 7800, lat: 10.3673, lon: 77.9803 },
  { destination: "Guntur", state: "Andhra Pradesh", distanceKm: 635, transitDays: "2 Days", basePrice: 9800, lat: 16.3067, lon: 80.4365 },
  { destination: "Jammu", state: "Jammu & Kashmir", distanceKm: 2760, transitDays: "6–7 Days", basePrice: 22000, lat: 32.7266, lon: 74.857 },
  { destination: "Kadapa", state: "Andhra Pradesh", distanceKm: 255, transitDays: "1 Day", basePrice: 6500, lat: 14.4673, lon: 78.8242 },
  { destination: "Karur", state: "Tamil Nadu", distanceKm: 325, transitDays: "1–2 Days", basePrice: 7200, lat: 10.9601, lon: 78.0766 },
  { destination: "Kottayam", state: "Kerala", distanceKm: 580, transitDays: "2 Days", basePrice: 9500, lat: 9.5916, lon: 76.5222 },
  { destination: "Kurnool", state: "Andhra Pradesh", distanceKm: 360, transitDays: "1–2 Days", basePrice: 7500, lat: 15.8281, lon: 78.0373 },
  { destination: "Namakkal", state: "Tamil Nadu", distanceKm: 255, transitDays: "1 Day", basePrice: 6500, lat: 11.2189, lon: 78.1674 },
  { destination: "Ongole", state: "Andhra Pradesh", distanceKm: 510, transitDays: "1–2 Days", basePrice: 8600, lat: 15.5057, lon: 80.0499 },
  { destination: "Palakkad", state: "Kerala", distanceKm: 415, transitDays: "1–2 Days", basePrice: 8000, lat: 10.7867, lon: 76.6548 },
  { destination: "Pollachi", state: "Tamil Nadu", distanceKm: 405, transitDays: "1–2 Days", basePrice: 7800, lat: 10.6589, lon: 77.0082 },
  { destination: "Thanjavur", state: "Tamil Nadu", distanceKm: 395, transitDays: "1–2 Days", basePrice: 7800, lat: 10.787, lon: 79.1378 },
  { destination: "Tirupur", state: "Tamil Nadu", distanceKm: 320, transitDays: "1–2 Days", basePrice: 7200, lat: 11.1085, lon: 77.3411 },
  { destination: "Vellore", state: "Tamil Nadu", distanceKm: 215, transitDays: "1 Day", basePrice: 6200, lat: 12.9165, lon: 79.1325 },
  { destination: "Gulbarga", state: "Karnataka", distanceKm: 575, transitDays: "1–2 Days", basePrice: 9000, lat: 17.3297, lon: 76.8343 },
];

export const toRouteSlug = (destination) =>
  `bangalore-to-${destination.toLowerCase().trim().replace(/\s+/g, "-")}`;

export const INTERCITY_ROUTES = RAW_ROUTES.map((item) => ({
  ...item,
  slug: toRouteSlug(item.destination),
  title: `Packers And Movers from Bangalore to ${item.destination}`,
  formattedDestination: `${item.destination}, ${item.state}, India`,
  coords: { lat: item.lat, lon: item.lon },
}));

export const findRouteBySlug = (slug) => {
  if (!slug) return null;
  const normalized = slug.toLowerCase().trim();
  const exact = INTERCITY_ROUTES.find((r) => r.slug === normalized);
  if (exact) return exact;

  // Support fallback for any "bangalore-to-<city>" URL
  if (normalized.startsWith("bangalore-to-")) {
    const cityPart = normalized.replace("bangalore-to-", "").replace(/-/g, " ");
    const formattedCity = cityPart.replace(/\b\w/g, (c) => c.toUpperCase());
    return {
      destination: formattedCity,
      state: "India",
      distanceKm: 650,
      transitDays: "2–3 Days",
      basePrice: 10500,
      slug: normalized,
      title: `Packers And Movers from Bangalore to ${formattedCity}`,
      formattedDestination: `${formattedCity}, India`,
      coords: { lat: 15.3173, lon: 75.7139 },
    };
  }

  return null;
};
