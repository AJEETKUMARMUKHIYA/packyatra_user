// src/data/panIndiaReviews.js
// Region-matched Pan-India verified customer reviews for PackYatra relocation routes & state/city hubs.

export const GOOGLE_REVIEW_URL =
  "https://www.google.com/search?q=PackYatra+Packers+and+Movers+Reviews";

export const PAN_INDIA_VERIFIED_REVIEWS = [
  {
    id: "east-patna-blr",
    name: "Rohit Kumar Sinha",
    initial: "R",
    role: "2 BHK Household Move",
    routeLabel: "Patna, Bihar to Whitefield, Bangalore",
    dateLabel: "Verified Intercity Move",
    regions: ["east", "bihar", "patna", "jharkhand", "bangalore"],
    states: ["bihar", "jharkhand", "karnataka"],
    cities: ["patna", "gaya", "muzaffarpur", "darbhanga", "bhagalpur", "ranchi", "bangalore", "whitefield"],
    text: "Shifted my entire 2 BHK household and scooty from Boring Road, Patna to Whitefield, Bangalore. Five-layer packing kept all kitchen glassware intact, GPS tracking worked smoothly, and they gave a proper GST invoice for company reimbursement.",
  },
  {
    id: "east-kolkata-ranchi",
    name: "Soumya Chatterjee",
    initial: "S",
    role: "2 BHK & Car Carrier",
    routeLabel: "Salt Lake, Kolkata to Bangalore",
    dateLabel: "Verified Combo Move",
    regions: ["east", "west bengal", "kolkata", "odisha", "assam"],
    states: ["west bengal", "odisha", "assam", "bihar", "jharkhand"],
    cities: ["kolkata", "howrah", "siliguri", "durgapur", "bhubaneswar", "cuttack", "guwahati", "ranchi", "jamshedpur"],
    text: "Booked household shifting plus enclosed car carrier from Kolkata to Bangalore. Both shipments reached on schedule with zero odometer jump and transparent billing—not a single rupee demanded over the fixed quote.",
  },
  {
    id: "north-delhi-ncr",
    name: "Prashant Verma",
    initial: "P",
    role: "3 BHK & IBA Relocation",
    routeLabel: "Dwarka, Delhi NCR to HSR Layout, Bangalore",
    dateLabel: "Verified IBA Billing Move",
    regions: ["north", "delhi", "ncr", "uttar pradesh", "haryana", "punjab", "uttarakhand"],
    states: ["delhi", "uttar pradesh", "haryana", "punjab", "uttarakhand", "himachal pradesh", "rajasthan", "chandigarh"],
    cities: ["delhi", "new delhi", "noida", "gurgaon", "gurugram", "lucknow", "kanpur", "varanasi", "prayagraj", "jaipur", "chandigarh", "ludhiana", "dehradun", "agra"],
    text: "Needed IBA-compliant GST billing and LR consignment receipt for my PSU bank transfer from Delhi NCR to Bangalore. PackYatra's supervisor handled documentation cleanly and unpacked our modular furniture on arrival.",
  },
  {
    id: "north-up-jaipur",
    name: "Neha Tiwari",
    initial: "N",
    role: "1 BHK Home & Bike Move",
    routeLabel: "Gomti Nagar, Lucknow to Electronic City",
    dateLabel: "Verified Intercity Move",
    regions: ["north", "uttar pradesh", "rajasthan", "madhya pradesh", "central"],
    states: ["uttar pradesh", "rajasthan", "madhya pradesh", "chhattisgarh", "delhi", "haryana"],
    cities: ["lucknow", "varanasi", "gorakhpur", "agra", "meerut", "jaipur", "udaipur", "jodhpur", "indore", "bhopal", "raipur"],
    text: "Moved my 1 BHK flat and Royal Enfield from Lucknow to Bangalore. Foam-sheet armor around the bike tank and double-corrugated cartons for appliances meant everything arrived completely scratch-free.",
  },
  {
    id: "west-mumbai-pune",
    name: "Anjali Deshmukh",
    initial: "A",
    role: "Senior Consultant · 2 BHK",
    routeLabel: "Andheri, Mumbai to Indiranagar, Bangalore",
    dateLabel: "Verified Intercity Move",
    regions: ["west", "maharashtra", "gujarat", "goa"],
    states: ["maharashtra", "gujarat", "goa"],
    cities: ["mumbai", "pune", "nagpur", "nashik", "thane", "navi mumbai", "ahmedabad", "surat", "vadodara", "panaji", "goa"],
    text: "Our Mumbai to Bangalore relocation was smooth from start to finish. The crew arrived right at 9 AM, padded our society elevator, wrapped every glass piece carefully, and delivered ahead of the 3-day estimate.",
  },
  {
    id: "south-hyd-chn",
    name: "Karthikeya Reddy",
    initial: "K",
    role: "SUV Enclosed Car Carrier",
    routeLabel: "Gachibowli, Hyderabad to Koramangala",
    dateLabel: "Verified Vehicle Move",
    regions: ["south", "telangana", "andhra pradesh", "tamil nadu", "kerala", "karnataka"],
    states: ["telangana", "andhra pradesh", "tamil nadu", "kerala", "karnataka", "puducherry"],
    cities: ["hyderabad", "visakhapatnam", "vijayawada", "chennai", "coimbatore", "madurai", "kochi", "trivandrum", "mysore", "hubli", "mangalore"],
    text: "Used PackYatra's enclosed hydraulic car carrier between Hyderabad and Bangalore. Digital pre-pickup inspection, wheel straps, and regular WhatsApp location updates gave complete peace of mind.",
  },
  {
    id: "south-blr-local",
    name: "Rajesh Nair",
    initial: "R",
    role: "Homeowner · 3 BHK Local",
    routeLabel: "Indiranagar to Whitefield, Bangalore",
    dateLabel: "Verified Within-City Move",
    regions: ["south", "karnataka", "bangalore"],
    states: ["karnataka", "kerala", "tamil nadu"],
    cities: ["bangalore", "bengaluru", "indiranagar", "whitefield", "koramangala", "hsr layout", "btm layout", "marathahalli", "yelahanka", "kochi", "coimbatore"],
    text: "Same-day 3 BHK local move inside Bangalore with zero hidden society or floor fees. Their carpentry team dismantled and reassembled two king beds and a wardrobe cleanly before evening.",
  },
  {
    id: "corp-office-panindia",
    name: "Vikram Malhotra",
    initial: "V",
    role: "Facilities Director · IT Move",
    routeLabel: "Bengaluru Tech Park Relocation",
    dateLabel: "Verified Corporate Move",
    regions: ["corporate", "south", "north", "west", "east"],
    states: ["karnataka", "maharashtra", "delhi", "telangana", "tamil nadu"],
    cities: ["bangalore", "mumbai", "pune", "delhi", "hyderabad", "chennai"],
    text: "We shifted 45 workstations, server racks, and conference furniture over a single weekend. Anti-static crating and color-coded bay tags meant our team resumed operations Monday morning with zero downtime.",
  },
];

const STATE_REGION_MAP = {
  bihar: "east",
  jharkhand: "east",
  "west bengal": "east",
  odisha: "east",
  assam: "east",
  delhi: "north",
  "uttar pradesh": "north",
  haryana: "north",
  punjab: "north",
  uttarakhand: "north",
  "himachal pradesh": "north",
  rajasthan: "north",
  chandigarh: "north",
  "madhya pradesh": "central",
  chhattisgarh: "central",
  maharashtra: "west",
  gujarat: "west",
  goa: "west",
  karnataka: "south",
  telangana: "south",
  "andhra pradesh": "south",
  "tamil nadu": "south",
  kerala: "south",
  puducherry: "south",
};

export const getRegionalReviews = ({
  state = "",
  city = "",
  location = "",
  pageType = "",
  limit = 4,
} = {}) => {
  const haystack = `${state} ${city} ${location}`.toLowerCase();
  const stateNorm = String(state || "").toLowerCase().trim();
  const derivedRegion = STATE_REGION_MAP[stateNorm] || "";

  const scored = PAN_INDIA_VERIFIED_REVIEWS.map((rev, idx) => {
    let score = 0;
    if (rev.cities.some((c) => haystack.includes(c))) score += 10;
    if (rev.states.some((s) => haystack.includes(s))) score += 5;
    if (derivedRegion && rev.regions.includes(derivedRegion)) score += 3;
    if (
      (pageType === "service" || pageType === "service-in-locality") &&
      haystack.includes("office") &&
      rev.id === "corp-office-panindia"
    ) {
      score += 8;
    }
    return { rev, score, idx };
  });

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.idx - b.idx));
  return scored.slice(0, limit).map((item) => item.rev);
};
