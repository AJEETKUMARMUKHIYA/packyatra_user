// src/data/originToBangaloreCorridors.js

export const BANGALORE_TARGET = {
  city: "Bangalore",
  state: "Karnataka",
  formatted: "Bangalore, Karnataka, India",
  coords: { lat: 12.9716, lon: 77.5946 },
};

const toSlugPart = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const RAW_CORRIDORS = [
  {
    id: "kolkata",
    corridorName: "Kolkata",
    displayOrigin: "Kolkata",
    state: "West Bengal",
    hubSlug: "kolkata-to-bangalore",
    aliases: [],
    sectionTitle: "Packers and Movers from Kolkata Locations to Bangalore",
    searchPlaceholder: "Filter Kolkata location...",
    highwayLabel: "NH-16 East Coast Express Corridor",
    waypoints: "Kharagpur, Bhubaneswar, Visakhapatnam, Vijayawada, and Chennai",
    defaultDistanceKm: 1870,
    defaultTransitDays: "4–5 Days",
    defaultBasePrice: 17000,
    defaultCoords: { lat: 22.5726, lon: 88.3639 },
    locations: [
      { name: "Salt Lake", zone: "East Kolkata IT Hub", pincode: "700091", distanceKm: 1875, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5867, lon: 88.4171 },
      { name: "New Town", zone: "East Kolkata IT Hub", pincode: "700156", distanceKm: 1882, transitDays: "4–5 Days", basePrice: 17200, lat: 22.5922, lon: 88.4847 },
      { name: "Rajarhat", zone: "North-East Kolkata", pincode: "700135", distanceKm: 1884, transitDays: "4–5 Days", basePrice: 17200, lat: 22.6156, lon: 88.4631 },
      { name: "Park Street", zone: "Central Kolkata", pincode: "700016", distanceKm: 1870, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5535, lon: 88.3532 },
      { name: "Ballygunge", zone: "South-Central Kolkata", pincode: "700019", distanceKm: 1868, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5280, lon: 88.3659 },
      { name: "Alipore", zone: "South-Central Kolkata", pincode: "700027", distanceKm: 1867, transitDays: "4–5 Days", basePrice: 17100, lat: 22.5326, lon: 88.3320 },
      { name: "Tollygunge", zone: "South Kolkata", pincode: "700033", distanceKm: 1865, transitDays: "4–5 Days", basePrice: 17000, lat: 22.4981, lon: 88.3452 },
      { name: "Jadavpur", zone: "South Kolkata", pincode: "700032", distanceKm: 1866, transitDays: "4–5 Days", basePrice: 17000, lat: 22.4955, lon: 88.3709 },
      { name: "Garia", zone: "South Kolkata", pincode: "700084", distanceKm: 1869, transitDays: "4–5 Days", basePrice: 17000, lat: 22.4659, lon: 88.3894 },
      { name: "Behala", zone: "South-West Kolkata", pincode: "700034", distanceKm: 1862, transitDays: "4–5 Days", basePrice: 16900, lat: 22.4995, lon: 88.3168 },
      { name: "Howrah", zone: "Howrah Metro", pincode: "711101", distanceKm: 1864, transitDays: "4–5 Days", basePrice: 16900, lat: 22.5958, lon: 88.2636 },
      { name: "Dum Dum", zone: "North Kolkata", pincode: "700074", distanceKm: 1878, transitDays: "4–5 Days", basePrice: 17100, lat: 22.6277, lon: 88.4202 },
      { name: "Barasat", zone: "North 24 Parganas", pincode: "700124", distanceKm: 1892, transitDays: "4–5 Days", basePrice: 17400, lat: 22.7248, lon: 88.4810 },
      { name: "Kasba", zone: "South-East Kolkata", pincode: "700042", distanceKm: 1869, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5177, lon: 88.3936 },
      { name: "Ruby EM Bypass", zone: "East Kolkata", pincode: "700107", distanceKm: 1870, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5133, lon: 88.4017 },
      { name: "Lake Town", zone: "North-East Kolkata", pincode: "700089", distanceKm: 1876, transitDays: "4–5 Days", basePrice: 17100, lat: 22.6050, lon: 88.4015 },
      { name: "Baguiati", zone: "North-East Kolkata", pincode: "700059", distanceKm: 1879, transitDays: "4–5 Days", basePrice: 17100, lat: 22.6163, lon: 88.4316 },
      { name: "Sonarpur", zone: "South Kolkata", pincode: "700150", distanceKm: 1873, transitDays: "4–5 Days", basePrice: 17100, lat: 22.4437, lon: 88.4234 },
      { name: "Shyambazar", zone: "North Kolkata", pincode: "700004", distanceKm: 1873, transitDays: "4–5 Days", basePrice: 17000, lat: 22.6015, lon: 88.3735 },
      { name: "Esplanade", zone: "Central CBD Kolkata", pincode: "700069", distanceKm: 1870, transitDays: "4–5 Days", basePrice: 17000, lat: 22.5646, lon: 88.3524 },
      { name: "Baranagar", zone: "North Kolkata", pincode: "700036", distanceKm: 1877, transitDays: "4–5 Days", basePrice: 17100, lat: 22.6433, lon: 88.3774 },
      { name: "Barrackpore", zone: "Greater North Kolkata", pincode: "700120", distanceKm: 1894, transitDays: "4–5 Days", basePrice: 17400, lat: 22.7674, lon: 88.3702 },
      { name: "Joka", zone: "South-West Kolkata", pincode: "700104", distanceKm: 1860, transitDays: "4–5 Days", basePrice: 16900, lat: 22.4494, lon: 88.3016 },
      { name: "Mukundapur", zone: "South-East Kolkata", pincode: "700099", distanceKm: 1871, transitDays: "4–5 Days", basePrice: 17000, lat: 22.4926, lon: 88.4048 },
    ],
  },
  {
    id: "odisha",
    corridorName: "Odisha",
    displayOrigin: "Odisha",
    state: "Odisha",
    hubSlug: "odisha-to-bangalore",
    aliases: ["urisa-to-bangalore", "orissa-to-bangalore"],
    sectionTitle: "Packers and Movers from Odisha Locations to Bangalore",
    searchPlaceholder: "Filter Odisha city or location...",
    highwayLabel: "NH-16 Coastal Golden Quadrilateral Corridor",
    waypoints: "Berhampur, Visakhapatnam, Rajahmundry, Vijayawada, and Tirupati",
    defaultDistanceKm: 1420,
    defaultTransitDays: "3–4 Days",
    defaultBasePrice: 15000,
    defaultCoords: { lat: 20.2961, lon: 85.8245 },
    locations: [
      { name: "Bhubaneswar", zone: "Capital Region", pincode: "751001", distanceKm: 1420, transitDays: "3–4 Days", basePrice: 15000, lat: 20.2961, lon: 85.8245 },
      { name: "Patia Bhubaneswar", zone: "Bhubaneswar IT Belt", pincode: "751024", distanceKm: 1428, transitDays: "3–4 Days", basePrice: 15000, lat: 20.3533, lon: 85.8266 },
      { name: "Khandagiri Bhubaneswar", zone: "West Bhubaneswar", pincode: "751030", distanceKm: 1414, transitDays: "3–4 Days", basePrice: 14900, lat: 20.2569, lon: 85.7792 },
      { name: "Cuttack", zone: "Silver City Central", pincode: "753001", distanceKm: 1445, transitDays: "3–4 Days", basePrice: 15200, lat: 20.4625, lon: 85.8830 },
      { name: "Puri", zone: "Coastal Odisha", pincode: "752001", distanceKm: 1438, transitDays: "3–4 Days", basePrice: 15200, lat: 19.8135, lon: 85.8312 },
      { name: "Rourkela", zone: "North-West Steel Hub", pincode: "769001", distanceKm: 1625, transitDays: "4–5 Days", basePrice: 16500, lat: 22.2604, lon: 84.8536 },
      { name: "Sambalpur", zone: "Western Odisha", pincode: "768001", distanceKm: 1510, transitDays: "3–5 Days", basePrice: 15800, lat: 21.4669, lon: 83.9812 },
      { name: "Berhampur", zone: "South Odisha", pincode: "760001", distanceKm: 1255, transitDays: "2–3 Days", basePrice: 13800, lat: 19.3150, lon: 84.7941 },
      { name: "Balasore", zone: "North Odisha", pincode: "756001", distanceKm: 1615, transitDays: "4–5 Days", basePrice: 16400, lat: 21.4934, lon: 86.9135 },
      { name: "Jharsuguda", zone: "Western Industrial Belt", pincode: "768201", distanceKm: 1555, transitDays: "4–5 Days", basePrice: 16000, lat: 21.8554, lon: 84.0062 },
      { name: "Angul", zone: "Central Industrial Hub", pincode: "759122", distanceKm: 1485, transitDays: "3–4 Days", basePrice: 15500, lat: 20.8409, lon: 85.1012 },
      { name: "Paradip", zone: "Port Corridor", pincode: "754142", distanceKm: 1495, transitDays: "3–4 Days", basePrice: 15600, lat: 20.3166, lon: 86.6114 },
      { name: "Baripada", zone: "Mayurbhanj North", pincode: "757001", distanceKm: 1660, transitDays: "4–5 Days", basePrice: 16600, lat: 21.9374, lon: 86.7279 },
      { name: "Bhadrak", zone: "Coastal North", pincode: "756100", distanceKm: 1550, transitDays: "3–4 Days", basePrice: 15900, lat: 21.0574, lon: 86.4963 },
      { name: "Jajpur", zone: "Kalinganagar Belt", pincode: "755001", distanceKm: 1512, transitDays: "3–4 Days", basePrice: 15700, lat: 20.8378, lon: 86.3377 },
      { name: "Koraput", zone: "South Highlands", pincode: "764020", distanceKm: 1120, transitDays: "2–3 Days", basePrice: 13200, lat: 18.8135, lon: 82.7123 },
      { name: "Rayagada", zone: "South Odisha", pincode: "765001", distanceKm: 1165, transitDays: "2–3 Days", basePrice: 13400, lat: 19.1712, lon: 83.4163 },
      { name: "Bargarh", zone: "Western Odisha", pincode: "768028", distanceKm: 1490, transitDays: "3–4 Days", basePrice: 15600, lat: 21.3356, lon: 83.6197 },
      { name: "Balangir", zone: "Western Odisha", pincode: "767001", distanceKm: 1425, transitDays: "3–4 Days", basePrice: 15100, lat: 20.7011, lon: 83.4846 },
      { name: "Dhenkanal", zone: "Central Odisha", pincode: "759001", distanceKm: 1465, transitDays: "3–4 Days", basePrice: 15400, lat: 20.6505, lon: 85.5981 },
    ],
  },
  {
    id: "delhi",
    corridorName: "Delhi",
    displayOrigin: "Delhi",
    state: "Delhi NCR",
    hubSlug: "delhi-to-bangalore",
    aliases: [],
    sectionTitle: "Packers and Movers from Delhi Locations to Bangalore",
    searchPlaceholder: "Filter Delhi location...",
    highwayLabel: "NH-44 North–South Express Corridor",
    waypoints: "Agra, Gwalior, Jhansi, Nagpur, and Hyderabad",
    defaultDistanceKm: 2175,
    defaultTransitDays: "4–5 Days",
    defaultBasePrice: 18500,
    defaultCoords: { lat: 28.6139, lon: 77.2090 },
    locations: [
      { name: "Dwarka", zone: "South-West Delhi", pincode: "110075", distanceKm: 2162, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5921, lon: 77.0460 },
      { name: "Rohini", zone: "North-West Delhi", pincode: "110085", distanceKm: 2190, transitDays: "4–5 Days", basePrice: 18600, lat: 28.7041, lon: 77.1025 },
      { name: "Saket", zone: "South Delhi", pincode: "110017", distanceKm: 2168, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5245, lon: 77.2066 },
      { name: "Vasant Kunj", zone: "South Delhi", pincode: "110070", distanceKm: 2164, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5293, lon: 77.1541 },
      { name: "Connaught Place", zone: "Central Delhi", pincode: "110001", distanceKm: 2175, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6315, lon: 77.2167 },
      { name: "Lajpat Nagar", zone: "South-East Delhi", pincode: "110024", distanceKm: 2172, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5677, lon: 77.2433 },
      { name: "Greater Kailash", zone: "South Delhi", pincode: "110048", distanceKm: 2170, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5482, lon: 77.2380 },
      { name: "Hauz Khas", zone: "South Delhi", pincode: "110016", distanceKm: 2169, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5494, lon: 77.2001 },
      { name: "Janakpuri", zone: "West Delhi", pincode: "110058", distanceKm: 2172, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6219, lon: 77.0878 },
      { name: "Rajouri Garden", zone: "West Delhi", pincode: "110027", distanceKm: 2176, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6415, lon: 77.1209 },
      { name: "Pitampura", zone: "North-West Delhi", pincode: "110034", distanceKm: 2185, transitDays: "4–5 Days", basePrice: 18600, lat: 28.6989, lon: 77.1319 },
      { name: "Karol Bagh", zone: "Central Delhi", pincode: "110005", distanceKm: 2177, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6519, lon: 77.1909 },
      { name: "Mayur Vihar", zone: "East Delhi", pincode: "110091", distanceKm: 2178, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6077, lon: 77.2937 },
      { name: "Preet Vihar", zone: "East Delhi", pincode: "110092", distanceKm: 2181, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6413, lon: 77.2952 },
      { name: "South Extension", zone: "South Delhi", pincode: "110049", distanceKm: 2171, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5724, lon: 77.2233 },
      { name: "Defence Colony", zone: "South Delhi", pincode: "110024", distanceKm: 2172, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5733, lon: 77.2325 },
      { name: "Chattarpur", zone: "South Delhi", pincode: "110074", distanceKm: 2162, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5067, lon: 77.1750 },
      { name: "Paschim Vihar", zone: "West Delhi", pincode: "110063", distanceKm: 2180, transitDays: "4–5 Days", basePrice: 18600, lat: 28.6692, lon: 77.0928 },
      { name: "Model Town", zone: "North Delhi", pincode: "110009", distanceKm: 2184, transitDays: "4–5 Days", basePrice: 18600, lat: 28.7058, lon: 77.1936 },
      { name: "Gurgaon NCR", zone: "Delhi NCR", pincode: "122001", distanceKm: 2150, transitDays: "4–5 Days", basePrice: 18400, lat: 28.4595, lon: 77.0266 },
      { name: "Noida NCR", zone: "Delhi NCR", pincode: "201301", distanceKm: 2170, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5355, lon: 77.3910 },
      { name: "Faridabad NCR", zone: "Delhi NCR", pincode: "121001", distanceKm: 2140, transitDays: "4–5 Days", basePrice: 18300, lat: 28.4089, lon: 77.3178 },
    ],
  },
  {
    id: "mumbai",
    corridorName: "Mumbai",
    displayOrigin: "Mumbai",
    state: "Maharashtra",
    hubSlug: "mumbai-to-bangalore",
    aliases: [],
    sectionTitle: "Packers and Movers from Mumbai Locations to Bangalore",
    searchPlaceholder: "Filter Mumbai location...",
    highwayLabel: "NH-48 Mumbai–Pune–Bangalore Express",
    waypoints: "Pune, Satara, Kolhapur, Belgaum, and Hubli",
    defaultDistanceKm: 984,
    defaultTransitDays: "2–3 Days",
    defaultBasePrice: 13500,
    defaultCoords: { lat: 19.0760, lon: 72.8777 },
    locations: [
      { name: "Andheri", zone: "Western Suburbs", pincode: "400053", distanceKm: 992, transitDays: "2–3 Days", basePrice: 13500, lat: 19.1136, lon: 72.8697 },
      { name: "Bandra", zone: "Western Suburbs", pincode: "400050", distanceKm: 988, transitDays: "2–3 Days", basePrice: 13500, lat: 19.0596, lon: 72.8295 },
      { name: "Powai", zone: "Central Suburbs", pincode: "400076", distanceKm: 986, transitDays: "2–3 Days", basePrice: 13500, lat: 19.1176, lon: 72.9060 },
      { name: "Lower Parel", zone: "South Mumbai", pincode: "400013", distanceKm: 984, transitDays: "2–3 Days", basePrice: 13500, lat: 18.9977, lon: 72.8376 },
      { name: "Dadar", zone: "South-Central Mumbai", pincode: "400014", distanceKm: 985, transitDays: "2–3 Days", basePrice: 13500, lat: 19.0178, lon: 72.8478 },
      { name: "Worli", zone: "South Mumbai", pincode: "400018", distanceKm: 986, transitDays: "2–3 Days", basePrice: 13600, lat: 19.0166, lon: 72.8162 },
      { name: "Colaba", zone: "South Mumbai", pincode: "400005", distanceKm: 990, transitDays: "2–3 Days", basePrice: 13600, lat: 18.9067, lon: 72.8147 },
      { name: "Goregaon", zone: "Western Suburbs", pincode: "400063", distanceKm: 996, transitDays: "2–3 Days", basePrice: 13600, lat: 19.1663, lon: 72.8526 },
      { name: "Malad", zone: "Western Suburbs", pincode: "400064", distanceKm: 999, transitDays: "2–3 Days", basePrice: 13600, lat: 19.1874, lon: 72.8484 },
      { name: "Kandivali", zone: "Western Suburbs", pincode: "400067", distanceKm: 1002, transitDays: "2–3 Days", basePrice: 13700, lat: 19.2094, lon: 72.8526 },
      { name: "Borivali", zone: "Western Suburbs", pincode: "400092", distanceKm: 1006, transitDays: "2–3 Days", basePrice: 13700, lat: 19.2307, lon: 72.8567 },
      { name: "Juhu", zone: "Western Suburbs", pincode: "400049", distanceKm: 991, transitDays: "2–3 Days", basePrice: 13600, lat: 19.1075, lon: 72.8263 },
      { name: "Chembur", zone: "Harbour Suburbs", pincode: "400071", distanceKm: 978, transitDays: "2–3 Days", basePrice: 13400, lat: 19.0522, lon: 72.9005 },
      { name: "Ghatkopar", zone: "Central Suburbs", pincode: "400077", distanceKm: 983, transitDays: "2–3 Days", basePrice: 13500, lat: 19.0860, lon: 72.9090 },
      { name: "Mulund", zone: "Central Suburbs", pincode: "400080", distanceKm: 986, transitDays: "2–3 Days", basePrice: 13500, lat: 19.1726, lon: 72.9425 },
      { name: "Thane", zone: "MMR Thane", pincode: "400601", distanceKm: 985, transitDays: "2–3 Days", basePrice: 13500, lat: 19.2183, lon: 72.9781 },
      { name: "Navi Mumbai", zone: "Navi Mumbai", pincode: "400703", distanceKm: 965, transitDays: "2–3 Days", basePrice: 13200, lat: 19.0330, lon: 73.0297 },
      { name: "Vashi", zone: "Navi Mumbai", pincode: "400703", distanceKm: 968, transitDays: "2–3 Days", basePrice: 13200, lat: 19.0771, lon: 72.9986 },
      { name: "Kharghar", zone: "Navi Mumbai", pincode: "410210", distanceKm: 958, transitDays: "2–3 Days", basePrice: 13100, lat: 19.0473, lon: 73.0699 },
      { name: "Panvel", zone: "Navi Mumbai", pincode: "410206", distanceKm: 948, transitDays: "2–3 Days", basePrice: 13000, lat: 18.9894, lon: 73.1175 },
      { name: "Mira Road", zone: "North MMR", pincode: "401107", distanceKm: 1010, transitDays: "2–3 Days", basePrice: 13800, lat: 19.2813, lon: 72.8787 },
      { name: "BKC Bandra East", zone: "Central Business District", pincode: "400051", distanceKm: 986, transitDays: "2–3 Days", basePrice: 13500, lat: 19.0653, lon: 72.8673 },
    ],
  },
  {
    id: "pune",
    corridorName: "Pune",
    displayOrigin: "Pune",
    state: "Maharashtra",
    hubSlug: "pune-to-bangalore",
    aliases: [],
    sectionTitle: "Packers and Movers from Pune Locations to Bangalore",
    searchPlaceholder: "Filter Pune location...",
    highwayLabel: "NH-48 Deccan Express Highway",
    waypoints: "Satara, Karad, Kolhapur, Belgaum, and Davangere",
    defaultDistanceKm: 842,
    defaultTransitDays: "2–3 Days",
    defaultBasePrice: 12000,
    defaultCoords: { lat: 18.5204, lon: 73.8567 },
    locations: [
      { name: "Hinjewadi", zone: "West Pune IT Hub", pincode: "411057", distanceKm: 855, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5913, lon: 73.7389 },
      { name: "Baner", zone: "West Pune", pincode: "411045", distanceKm: 850, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5590, lon: 73.7868 },
      { name: "Wakad", zone: "PCMC West", pincode: "411057", distanceKm: 854, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5987, lon: 73.7688 },
      { name: "Kharadi", zone: "East Pune IT Hub", pincode: "411014", distanceKm: 848, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5538, lon: 73.9477 },
      { name: "Viman Nagar", zone: "East Pune", pincode: "411014", distanceKm: 847, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5679, lon: 73.9143 },
      { name: "Hadapsar", zone: "South-East Pune", pincode: "411028", distanceKm: 842, transitDays: "2–3 Days", basePrice: 11900, lat: 18.5089, lon: 73.9259 },
      { name: "Magarpatta", zone: "South-East Pune", pincode: "411013", distanceKm: 843, transitDays: "2–3 Days", basePrice: 11900, lat: 18.5158, lon: 73.9272 },
      { name: "Kothrud", zone: "South-West Pune", pincode: "411038", distanceKm: 842, transitDays: "2–3 Days", basePrice: 11900, lat: 18.5074, lon: 73.8077 },
      { name: "Koregaon Park", zone: "Central Pune", pincode: "411001", distanceKm: 845, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5362, lon: 73.8940 },
      { name: "Aundh", zone: "North-West Pune", pincode: "411007", distanceKm: 850, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5580, lon: 73.8075 },
      { name: "Shivajinagar", zone: "Central Pune", pincode: "411005", distanceKm: 845, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5308, lon: 73.8475 },
      { name: "Pimpri Chinchwad", zone: "PCMC North", pincode: "411018", distanceKm: 860, transitDays: "2–3 Days", basePrice: 12200, lat: 18.6298, lon: 73.7997 },
      { name: "Bavdhan", zone: "West Pune", pincode: "411021", distanceKm: 844, transitDays: "2–3 Days", basePrice: 11900, lat: 18.5135, lon: 73.7798 },
      { name: "Katraj", zone: "South Pune", pincode: "411046", distanceKm: 832, transitDays: "2–3 Days", basePrice: 11800, lat: 18.4529, lon: 73.8652 },
      { name: "Kondhwa", zone: "South Pune", pincode: "411048", distanceKm: 837, transitDays: "2–3 Days", basePrice: 11800, lat: 18.4771, lon: 73.8907 },
      { name: "Wagholi", zone: "North-East Pune", pincode: "412207", distanceKm: 854, transitDays: "2–3 Days", basePrice: 12100, lat: 18.5808, lon: 73.9787 },
      { name: "Kalyani Nagar", zone: "East Pune", pincode: "411006", distanceKm: 846, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5463, lon: 73.9033 },
      { name: "Sinhagad Road", zone: "South-West Pune", pincode: "411041", distanceKm: 836, transitDays: "2–3 Days", basePrice: 11800, lat: 18.4785, lon: 73.8226 },
      { name: "Balewadi", zone: "West Pune", pincode: "411045", distanceKm: 852, transitDays: "2–3 Days", basePrice: 12000, lat: 18.5760, lon: 73.7798 },
      { name: "Pimple Saudagar", zone: "PCMC", pincode: "411027", distanceKm: 856, transitDays: "2–3 Days", basePrice: 12100, lat: 18.5987, lon: 73.7978 },
    ],
  },
  {
    id: "chennai",
    corridorName: "Chennai",
    displayOrigin: "Chennai",
    state: "Tamil Nadu",
    hubSlug: "chennai-to-bangalore",
    aliases: ["channai-to-bangalore"],
    sectionTitle: "Packers and Movers from Chennai Locations to Bangalore",
    searchPlaceholder: "Filter Chennai location...",
    highwayLabel: "NH-48 & Krishnagiri Express Corridor",
    waypoints: "Sriperumbudur, Vellore, Krishnagiri, and Hosur",
    defaultDistanceKm: 346,
    defaultTransitDays: "1–2 Days",
    defaultBasePrice: 7500,
    defaultCoords: { lat: 13.0827, lon: 80.2707 },
    locations: [
      { name: "OMR Sholinganallur", zone: "South Chennai IT Corridor", pincode: "600119", distanceKm: 356, transitDays: "1–2 Days", basePrice: 7600, lat: 12.9010, lon: 80.2279 },
      { name: "Velachery", zone: "South Chennai", pincode: "600042", distanceKm: 348, transitDays: "1–2 Days", basePrice: 7500, lat: 12.9815, lon: 80.2180 },
      { name: "Adyar", zone: "South Chennai", pincode: "600020", distanceKm: 352, transitDays: "1–2 Days", basePrice: 7600, lat: 13.0012, lon: 80.2565 },
      { name: "Anna Nagar", zone: "West-Central Chennai", pincode: "600040", distanceKm: 340, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0850, lon: 80.2101 },
      { name: "T Nagar", zone: "Central Chennai", pincode: "600017", distanceKm: 346, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0418, lon: 80.2341 },
      { name: "Porur", zone: "West Chennai", pincode: "600116", distanceKm: 334, transitDays: "1–2 Days", basePrice: 7400, lat: 13.0382, lon: 80.1565 },
      { name: "Tambaram", zone: "South-West Chennai", pincode: "600045", distanceKm: 336, transitDays: "1–2 Days", basePrice: 7400, lat: 12.9249, lon: 80.1000 },
      { name: "Guindy", zone: "South-Central Chennai", pincode: "600032", distanceKm: 343, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0067, lon: 80.2206 },
      { name: "Mylapore", zone: "Central Chennai", pincode: "600004", distanceKm: 350, transitDays: "1–2 Days", basePrice: 7600, lat: 13.0368, lon: 80.2676 },
      { name: "Besant Nagar", zone: "South Chennai", pincode: "600090", distanceKm: 354, transitDays: "1–2 Days", basePrice: 7600, lat: 13.0002, lon: 80.2668 },
      { name: "Nungambakkam", zone: "Central Chennai", pincode: "600034", distanceKm: 346, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0569, lon: 80.2425 },
      { name: "Ambattur", zone: "North-West Chennai", pincode: "600053", distanceKm: 335, transitDays: "1–2 Days", basePrice: 7400, lat: 13.1143, lon: 80.1548 },
      { name: "Chromepet", zone: "South-West Chennai", pincode: "600044", distanceKm: 339, transitDays: "1–2 Days", basePrice: 7400, lat: 12.9516, lon: 80.1462 },
      { name: "Perungudi", zone: "OMR IT Corridor", pincode: "600096", distanceKm: 353, transitDays: "1–2 Days", basePrice: 7600, lat: 12.9654, lon: 80.2461 },
      { name: "Thiruvanmiyur", zone: "South Chennai", pincode: "600041", distanceKm: 354, transitDays: "1–2 Days", basePrice: 7600, lat: 12.9830, lon: 80.2594 },
      { name: "Medavakkam", zone: "South Chennai", pincode: "600100", distanceKm: 346, transitDays: "1–2 Days", basePrice: 7500, lat: 12.9171, lon: 80.1923 },
      { name: "Pallavaram", zone: "South-West Chennai", pincode: "600043", distanceKm: 339, transitDays: "1–2 Days", basePrice: 7400, lat: 12.9675, lon: 80.1491 },
      { name: "Siruseri", zone: "OMR South", pincode: "603103", distanceKm: 362, transitDays: "1–2 Days", basePrice: 7700, lat: 12.8235, lon: 80.2202 },
      { name: "Mogappair", zone: "West Chennai", pincode: "600037", distanceKm: 336, transitDays: "1–2 Days", basePrice: 7400, lat: 13.0837, lon: 80.1750 },
      { name: "Vadapalani", zone: "Central-West Chennai", pincode: "600026", distanceKm: 342, transitDays: "1–2 Days", basePrice: 7500, lat: 13.0500, lon: 80.2121 },
    ],
  },
  {
    id: "goa",
    corridorName: "Goa",
    displayOrigin: "Goa",
    state: "Goa",
    hubSlug: "goa-to-bangalore",
    aliases: ["goaa-to-bangalore"],
    sectionTitle: "Packers and Movers from Goa Locations to Bangalore",
    searchPlaceholder: "Filter Goa location...",
    highwayLabel: "NH-748 & NH-48 Western Ghats Corridor",
    waypoints: "Ponda, Belgaum, Dharwad, Hubli, and Tumkur",
    defaultDistanceKm: 560,
    defaultTransitDays: "1–2 Days",
    defaultBasePrice: 9200,
    defaultCoords: { lat: 15.4909, lon: 73.8278 },
    locations: [
      { name: "Panaji", zone: "North Goa Capital", pincode: "403001", distanceKm: 562, transitDays: "1–2 Days", basePrice: 9200, lat: 15.4909, lon: 73.8278 },
      { name: "Margao", zone: "South Goa Hub", pincode: "403601", distanceKm: 548, transitDays: "1–2 Days", basePrice: 9000, lat: 15.2832, lon: 73.9862 },
      { name: "Vasco da Gama", zone: "Mormugao Port", pincode: "403802", distanceKm: 566, transitDays: "1–2 Days", basePrice: 9300, lat: 15.3982, lon: 73.8113 },
      { name: "Mapusa", zone: "North Goa", pincode: "403507", distanceKm: 572, transitDays: "1–2 Days", basePrice: 9400, lat: 15.5937, lon: 73.8142 },
      { name: "Ponda", zone: "Central Goa", pincode: "403401", distanceKm: 538, transitDays: "1–2 Days", basePrice: 8900, lat: 15.4027, lon: 74.0078 },
      { name: "Porvorim", zone: "North Goa", pincode: "403521", distanceKm: 566, transitDays: "1–2 Days", basePrice: 9300, lat: 15.5313, lon: 73.8290 },
      { name: "Calangute", zone: "North Coastal Goa", pincode: "403516", distanceKm: 576, transitDays: "1–2 Days", basePrice: 9400, lat: 15.5449, lon: 73.7554 },
      { name: "Candolim", zone: "North Coastal Goa", pincode: "403515", distanceKm: 574, transitDays: "1–2 Days", basePrice: 9400, lat: 15.5181, lon: 73.7626 },
      { name: "Dona Paula", zone: "Panaji Peninsula", pincode: "403004", distanceKm: 568, transitDays: "1–2 Days", basePrice: 9300, lat: 15.4566, lon: 73.8037 },
      { name: "Verna", zone: "South Goa Industrial", pincode: "403722", distanceKm: 556, transitDays: "1–2 Days", basePrice: 9100, lat: 15.3617, lon: 73.9383 },
      { name: "Bicholim", zone: "North-East Goa", pincode: "403504", distanceKm: 560, transitDays: "1–2 Days", basePrice: 9200, lat: 15.5882, lon: 73.9462 },
      { name: "Canacona", zone: "South Goa", pincode: "403702", distanceKm: 530, transitDays: "1–2 Days", basePrice: 8900, lat: 15.0189, lon: 74.0419 },
      { name: "Anjuna", zone: "North Coastal Goa", pincode: "403509", distanceKm: 580, transitDays: "1–2 Days", basePrice: 9500, lat: 15.5736, lon: 73.7407 },
      { name: "Colva", zone: "South Coastal Goa", pincode: "403708", distanceKm: 554, transitDays: "1–2 Days", basePrice: 9100, lat: 15.2792, lon: 73.9225 },
      { name: "Siolim", zone: "North Goa", pincode: "403517", distanceKm: 582, transitDays: "1–2 Days", basePrice: 9500, lat: 15.6164, lon: 73.7702 },
    ],
  },
  {
    id: "gujarat",
    corridorName: "Gujarat",
    displayOrigin: "Gujarat",
    state: "Gujarat",
    hubSlug: "gujarat-to-bangalore",
    aliases: ["gujrat-to-bangalore"],
    sectionTitle: "Packers and Movers from Gujarat Cities to Bangalore",
    searchPlaceholder: "Filter Gujarat city...",
    highwayLabel: "NH-48 Western Industrial Express",
    waypoints: "Surat, Vapi, Mumbai, Pune, and Belgaum",
    defaultDistanceKm: 1490,
    defaultTransitDays: "3–4 Days",
    defaultBasePrice: 15500,
    defaultCoords: { lat: 23.0225, lon: 72.5714 },
    locations: [
      { name: "Ahmedabad", zone: "Central Gujarat", pincode: "380001", distanceKm: 1490, transitDays: "3–4 Days", basePrice: 15500, lat: 23.0225, lon: 72.5714 },
      { name: "Surat", zone: "South Gujarat", pincode: "395003", distanceKm: 1260, transitDays: "3–4 Days", basePrice: 14500, lat: 21.1702, lon: 72.8311 },
      { name: "Vadodara", zone: "Central Gujarat", pincode: "390001", distanceKm: 1380, transitDays: "3–4 Days", basePrice: 15000, lat: 22.3072, lon: 73.1812 },
      { name: "Rajkot", zone: "Saurashtra", pincode: "360001", distanceKm: 1620, transitDays: "4–5 Days", basePrice: 16500, lat: 22.3039, lon: 70.8022 },
      { name: "Gandhinagar", zone: "Capital Region", pincode: "382010", distanceKm: 1515, transitDays: "3–4 Days", basePrice: 15800, lat: 23.2156, lon: 72.6369 },
      { name: "Bhavnagar", zone: "Saurashtra Coast", pincode: "364001", distanceKm: 1610, transitDays: "4–5 Days", basePrice: 16400, lat: 21.7645, lon: 72.1519 },
      { name: "Jamnagar", zone: "Saurashtra West", pincode: "361001", distanceKm: 1710, transitDays: "4–5 Days", basePrice: 17000, lat: 22.4707, lon: 70.0577 },
      { name: "Junagadh", zone: "South Saurashtra", pincode: "362001", distanceKm: 1690, transitDays: "4–5 Days", basePrice: 16800, lat: 21.5222, lon: 70.4579 },
      { name: "Anand", zone: "Charotar Belt", pincode: "388001", distanceKm: 1425, transitDays: "3–4 Days", basePrice: 15200, lat: 22.5645, lon: 72.9289 },
      { name: "Bharuch", zone: "South Gujarat", pincode: "392001", distanceKm: 1320, transitDays: "3–4 Days", basePrice: 14800, lat: 21.7051, lon: 72.9959 },
      { name: "Ankleshwar", zone: "Chemical & Industrial Belt", pincode: "393001", distanceKm: 1315, transitDays: "3–4 Days", basePrice: 14800, lat: 21.6264, lon: 73.0152 },
      { name: "Navsari", zone: "South Gujarat", pincode: "396445", distanceKm: 1235, transitDays: "3 Days", basePrice: 14200, lat: 20.9467, lon: 72.9520 },
      { name: "Vapi", zone: "South Gujarat Industrial", pincode: "396191", distanceKm: 1150, transitDays: "2–3 Days", basePrice: 13900, lat: 20.3893, lon: 72.9106 },
      { name: "Valsad", zone: "South Gujarat", pincode: "396001", distanceKm: 1180, transitDays: "3 Days", basePrice: 14000, lat: 20.5992, lon: 72.9342 },
      { name: "Mehsana", zone: "North Gujarat", pincode: "384001", distanceKm: 1565, transitDays: "4–5 Days", basePrice: 16000, lat: 23.5880, lon: 72.3693 },
      { name: "Morbi", zone: "Saurashtra Ceramic Hub", pincode: "363641", distanceKm: 1665, transitDays: "4–5 Days", basePrice: 16700, lat: 22.8120, lon: 70.8236 },
      { name: "Nadiad", zone: "Central Gujarat", pincode: "387001", distanceKm: 1445, transitDays: "3–4 Days", basePrice: 15300, lat: 22.6916, lon: 72.8634 },
      { name: "Gandhidham", zone: "Kutch Port Corridor", pincode: "370201", distanceKm: 1790, transitDays: "4–5 Days", basePrice: 17400, lat: 23.0753, lon: 70.1337 },
    ],
  },
  {
    id: "up",
    corridorName: "Uttar Pradesh",
    displayOrigin: "UP",
    state: "Uttar Pradesh",
    hubSlug: "up-to-bangalore",
    aliases: ["uttar-pradesh-to-bangalore"],
    sectionTitle: "Packers and Movers from Uttar Pradesh (UP) Cities to Bangalore",
    searchPlaceholder: "Filter UP city...",
    highwayLabel: "NH-44 & Central North–South Express",
    waypoints: "Jhansi, Sagar, Nagpur, and Hyderabad",
    defaultDistanceKm: 1960,
    defaultTransitDays: "4–5 Days",
    defaultBasePrice: 17500,
    defaultCoords: { lat: 26.8467, lon: 80.9462 },
    locations: [
      { name: "Lucknow", zone: "Awadh Capital", pincode: "226001", distanceKm: 1960, transitDays: "4–5 Days", basePrice: 17500, lat: 26.8467, lon: 80.9462 },
      { name: "Noida", zone: "Western UP NCR", pincode: "201301", distanceKm: 2170, transitDays: "4–5 Days", basePrice: 18500, lat: 28.5355, lon: 77.3910 },
      { name: "Greater Noida", zone: "Western UP NCR", pincode: "201310", distanceKm: 2160, transitDays: "4–5 Days", basePrice: 18500, lat: 28.4744, lon: 77.5040 },
      { name: "Ghaziabad", zone: "Western UP NCR", pincode: "201001", distanceKm: 2180, transitDays: "4–5 Days", basePrice: 18500, lat: 28.6692, lon: 77.4538 },
      { name: "Kanpur", zone: "Central UP", pincode: "208001", distanceKm: 1880, transitDays: "4–5 Days", basePrice: 17000, lat: 26.4499, lon: 80.3319 },
      { name: "Varanasi", zone: "Purvanchal East UP", pincode: "221001", distanceKm: 1860, transitDays: "4–5 Days", basePrice: 17000, lat: 25.3176, lon: 82.9739 },
      { name: "Prayagraj", zone: "Central-East UP", pincode: "211001", distanceKm: 1790, transitDays: "4–5 Days", basePrice: 16800, lat: 25.4358, lon: 81.8463 },
      { name: "Agra", zone: "Braj Region", pincode: "282001", distanceKm: 1970, transitDays: "4–5 Days", basePrice: 17500, lat: 27.1767, lon: 78.0081 },
      { name: "Meerut", zone: "Western UP", pincode: "250001", distanceKm: 2215, transitDays: "5–6 Days", basePrice: 18800, lat: 28.9845, lon: 77.7064 },
      { name: "Bareilly", zone: "Rohilkhand UP", pincode: "243001", distanceKm: 2120, transitDays: "4–5 Days", basePrice: 18200, lat: 28.3670, lon: 79.4304 },
      { name: "Aligarh", zone: "Western UP", pincode: "202001", distanceKm: 2050, transitDays: "4–5 Days", basePrice: 17900, lat: 27.8974, lon: 78.0880 },
      { name: "Gorakhpur", zone: "Eastern UP", pincode: "273001", distanceKm: 2045, transitDays: "4–6 Days", basePrice: 18000, lat: 26.7606, lon: 83.3732 },
      { name: "Jhansi", zone: "Bundelkhand Gateway", pincode: "284001", distanceKm: 1740, transitDays: "3–4 Days", basePrice: 16500, lat: 25.4484, lon: 78.5685 },
      { name: "Mathura", zone: "Braj Region", pincode: "281001", distanceKm: 2025, transitDays: "4–5 Days", basePrice: 17800, lat: 27.4924, lon: 77.6737 },
      { name: "Ayodhya", zone: "Central-East UP", pincode: "224123", distanceKm: 1995, transitDays: "4–5 Days", basePrice: 17700, lat: 26.7922, lon: 82.1998 },
      { name: "Moradabad", zone: "Western UP", pincode: "244001", distanceKm: 2190, transitDays: "5–6 Days", basePrice: 18600, lat: 28.8386, lon: 78.7733 },
      { name: "Saharanpur", zone: "North-West UP", pincode: "247001", distanceKm: 2310, transitDays: "5–6 Days", basePrice: 19200, lat: 29.9680, lon: 77.5552 },
      { name: "Muzaffarnagar", zone: "North-West UP", pincode: "251001", distanceKm: 2265, transitDays: "5–6 Days", basePrice: 19000, lat: 29.4727, lon: 77.7085 },
      { name: "Mirzapur", zone: "Vindhya Region", pincode: "231001", distanceKm: 1815, transitDays: "4–5 Days", basePrice: 16900, lat: 25.1337, lon: 82.5644 },
      { name: "Firozabad", zone: "Western UP", pincode: "283203", distanceKm: 1955, transitDays: "4–5 Days", basePrice: 17500, lat: 27.1591, lon: 78.3957 },
    ],
  },
  {
    id: "mp",
    corridorName: "Madhya Pradesh",
    displayOrigin: "MP",
    state: "Madhya Pradesh",
    hubSlug: "mp-to-bangalore",
    aliases: ["madhya-pradesh-to-bangalore"],
    sectionTitle: "Packers and Movers from Madhya Pradesh (MP) Cities to Bangalore",
    searchPlaceholder: "Filter MP city...",
    highwayLabel: "NH-44 & Central Deccan Corridor",
    waypoints: "Betul, Nagpur, Adilabad, Hyderabad, and Anantapur",
    defaultDistanceKm: 1400,
    defaultTransitDays: "3–4 Days",
    defaultBasePrice: 15000,
    defaultCoords: { lat: 22.7196, lon: 75.8577 },
    locations: [
      { name: "Indore", zone: "Malwa Commercial Hub", pincode: "452001", distanceKm: 1400, transitDays: "3–4 Days", basePrice: 15000, lat: 22.7196, lon: 75.8577 },
      { name: "Bhopal", zone: "MP Capital Region", pincode: "462001", distanceKm: 1440, transitDays: "3–4 Days", basePrice: 15000, lat: 23.2599, lon: 77.4126 },
      { name: "Jabalpur", zone: "Mahakoshal Region", pincode: "482001", distanceKm: 1390, transitDays: "3–4 Days", basePrice: 14900, lat: 23.1815, lon: 79.9864 },
      { name: "Gwalior", zone: "Chambal North MP", pincode: "474001", distanceKm: 1840, transitDays: "4–5 Days", basePrice: 17000, lat: 26.2183, lon: 78.1828 },
      { name: "Ujjain", zone: "Malwa Region", pincode: "456001", distanceKm: 1455, transitDays: "3–4 Days", basePrice: 15300, lat: 23.1765, lon: 75.7885 },
      { name: "Sagar", zone: "Bundelkhand MP", pincode: "470001", distanceKm: 1525, transitDays: "3–4 Days", basePrice: 15800, lat: 23.8388, lon: 78.7378 },
      { name: "Rewa", zone: "Vindhya East MP", pincode: "486001", distanceKm: 1620, transitDays: "4–5 Days", basePrice: 16400, lat: 24.5362, lon: 81.3037 },
      { name: "Satna", zone: "Vindhya Region", pincode: "485001", distanceKm: 1590, transitDays: "4–5 Days", basePrice: 16200, lat: 24.6005, lon: 80.8322 },
      { name: "Dewas", zone: "Malwa Industrial Belt", pincode: "455001", distanceKm: 1420, transitDays: "3–4 Days", basePrice: 15100, lat: 22.9676, lon: 76.0534 },
      { name: "Ratlam", zone: "West Malwa", pincode: "457001", distanceKm: 1485, transitDays: "3–4 Days", basePrice: 15500, lat: 23.3315, lon: 75.0367 },
      { name: "Katni", zone: "Central-East MP", pincode: "483501", distanceKm: 1480, transitDays: "3–4 Days", basePrice: 15500, lat: 23.8343, lon: 80.3894 },
      { name: "Singrauli", zone: "Eastern Energy Hub", pincode: "486889", distanceKm: 1715, transitDays: "4–5 Days", basePrice: 16800, lat: 24.1992, lon: 82.6645 },
      { name: "Chhindwara", zone: "South MP", pincode: "480001", distanceKm: 1210, transitDays: "3 Days", basePrice: 14200, lat: 22.0574, lon: 78.9382 },
      { name: "Khandwa", zone: "Nimar Region", pincode: "450001", distanceKm: 1255, transitDays: "3 Days", basePrice: 14400, lat: 21.8314, lon: 76.3498 },
      { name: "Burhanpur", zone: "South-West MP", pincode: "450331", distanceKm: 1185, transitDays: "2–3 Days", basePrice: 14000, lat: 21.3100, lon: 76.2292 },
      { name: "Itarsi", zone: "Narmadapuram Belt", pincode: "461111", distanceKm: 1345, transitDays: "3–4 Days", basePrice: 14700, lat: 22.6152, lon: 77.7642 },
      { name: "Vidisha", zone: "Central MP", pincode: "464001", distanceKm: 1495, transitDays: "3–4 Days", basePrice: 15600, lat: 23.5251, lon: 77.8081 },
      { name: "Neemuch", zone: "North-West Malwa", pincode: "458441", distanceKm: 1595, transitDays: "4–5 Days", basePrice: 16200, lat: 24.4764, lon: 74.8624 },
    ],
  },
];

export const ORIGIN_TO_BANGALORE_CORRIDORS = RAW_CORRIDORS.map((corridor) => ({
  ...corridor,
  routes: corridor.locations.map((loc) => ({
    ...loc,
    corridorId: corridor.id,
    corridorName: corridor.corridorName,
    displayOrigin: corridor.displayOrigin,
    state: corridor.state,
    slug: `${toSlugPart(loc.name)}-${corridor.id}-to-bangalore`,
    title:
      loc.name.toLowerCase() === corridor.corridorName.toLowerCase()
        ? `Packers And Movers from ${loc.name} to Bangalore`
        : `Packers And Movers from ${loc.name}, ${corridor.displayOrigin} to Bangalore`,
    formattedOrigin:
      loc.name.toLowerCase() === corridor.corridorName.toLowerCase()
        ? `${loc.name}, ${corridor.state} ${loc.pincode}, India`
        : corridor.corridorName.toLowerCase() === corridor.state.toLowerCase()
        ? `${loc.name}, ${corridor.state} ${loc.pincode}, India`
        : `${loc.name}, ${corridor.corridorName}, ${corridor.state} ${loc.pincode}, India`,
    coords: { lat: loc.lat, lon: loc.lon },
  })),
}));

export const resolveCorridorOrRouteBySlug = (routeSlug, locationSlug = null) => {
  if (!routeSlug && !locationSlug) return null;

  const normalizedHub = (routeSlug || "").toLowerCase().trim();
  const normalizedLoc = (locationSlug || "").toLowerCase().trim();

  // 1. Check nested /<corridor>-to-bangalore/:locationSlug
  if (normalizedLoc) {
    const corridor = ORIGIN_TO_BANGALORE_CORRIDORS.find(
      (c) => c.hubSlug === normalizedHub || c.aliases.includes(normalizedHub)
    );
    if (!corridor) return null;

    const matchedRoute = corridor.routes.find(
      (r) =>
        r.slug === normalizedLoc ||
        toSlugPart(r.name) === normalizedLoc ||
        r.slug === `${normalizedLoc}-${corridor.id}-to-bangalore`
    );
    if (matchedRoute) {
      return { corridor, route: matchedRoute, isHub: false };
    }
    return null;
  }

  // 2. Check exact hub slug or alias (e.g. /kolkata-to-bangalore, /urisa-to-bangalore)
  const hubCorridor = ORIGIN_TO_BANGALORE_CORRIDORS.find(
    (c) => c.hubSlug === normalizedHub || c.aliases.includes(normalizedHub)
  );
  if (hubCorridor) {
    return {
      corridor: hubCorridor,
      route: {
        name: hubCorridor.corridorName,
        zone: `${hubCorridor.corridorName} Hub`,
        pincode: hubCorridor.locations[0]?.pincode || "",
        distanceKm: hubCorridor.defaultDistanceKm,
        transitDays: hubCorridor.defaultTransitDays,
        basePrice: hubCorridor.defaultBasePrice,
        slug: hubCorridor.hubSlug,
        title: `Packers And Movers from ${hubCorridor.corridorName} to Bangalore`,
        formattedOrigin:
          hubCorridor.corridorName.toLowerCase() ===
          hubCorridor.state.toLowerCase()
            ? `${hubCorridor.state}, India`
            : `${hubCorridor.corridorName}, ${hubCorridor.state}, India`,
        coords: hubCorridor.defaultCoords,
      },
      isHub: true,
    };
  }

  // 3. Check exact location route slug (e.g. /salt-lake-kolkata-to-bangalore)
  for (const corridor of ORIGIN_TO_BANGALORE_CORRIDORS) {
    const matched = corridor.routes.find((r) => r.slug === normalizedHub);
    if (matched) {
      return { corridor, route: matched, isHub: false };
    }
  }

  return null;
};
