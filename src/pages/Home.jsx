import React, { useState, useEffect, lazy, Suspense } from "react";
import HomeSelection from "../sections/HomeSelection";
//import FixedMovingForm from "../sections/FixedMovingForm";
//import Modal from "../pages/Model";
import ChatbotIcon from "../components/ChatbotIcon";
import "../styles/Home.css";
//import Testimonials from "../pages/Testimonials"; 
import FloatingContactIcons from "../components/FloatingContactIcons";

const ChatbotWindow = lazy(() => import("../components/ChatbotWindow"));

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faBuilding,
  faBoxOpen,
  faCheck,
  faShieldAlt,
  faTruck,
  faHandshake,
  faUsers,
  faChevronDown,
  faCar,
} from "@fortawesome/free-solid-svg-icons";
import { usePageSeo } from "../utils/seo";
import "../styles/app-styles.css";

const Home = ({ onLoginStatusChange }) => {
  usePageSeo({
    title: "PackYatra – Packers and Movers in Bangalore & Pan-India",
    description:
      "Book trusted packers and movers in Bangalore for same-day local shifting, 150+ intercity corridors, vehicle transport, and GPS-tracked relocation.",
    keywords:
      "packers and movers bangalore, within city packers and movers, intercity packers and movers, house shifting bangalore, vehicle transport, packyatra",
    canonicalPath: "/",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebSite",
          "@id": "https://packyatra.com/#website",
          name: "PackYatra",
          url: "https://packyatra.com/",
          description:
            "Instant moving quotes, within-city shifting across 50 Bangalore areas, and verified intercity corridors across India.",
        },
        {
          "@type": "MovingCompany",
          "@id": "https://packyatra.com/#movingcompany",
          name: "PackYatra Relocation Pvt. Ltd.",
          alternateName: "PackYatra",
          url: "https://packyatra.com/",
          logo: "https://packyatra.com/Images/packyatra-logo.svg",
          image: "https://packyatra.com/Images/moving-team.webp",
          telephone: "+91-90715-35535",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            addressCountry: "IN",
          },
          areaServed: "India",
          priceRange: "₹₹",
          sameAs: [
            "https://www.facebook.com/profile.php?id=61588337520152",
            "https://www.instagram.com/pack.yatra",
          ],
          potentialAction: {
            "@type": "ReserveAction",
            name: "Calculate Shifting Quote",
            target: "https://packyatra.com/#home",
          },
        },
      ],
    },
  }, []);

  useEffect(() => {
    try {
      if (
        typeof navigator !== "undefined" &&
        navigator.modelContext &&
        typeof navigator.modelContext.registerTool === "function"
      ) {
        navigator.modelContext.registerTool({
          name: "estimate_relocation_cost",
          description:
            "Estimate house shifting price on PackYatra by BHK size, distance in km, and packing tier.",
          inputSchema: {
            type: "object",
            properties: {
              bhk: { type: "string", enum: ["1 BHK", "2 BHK", "3 BHK", "4 BHK / Villa"] },
              distanceKm: { type: "number" },
              packingGrade: { type: "string", enum: ["Economy", "Standard", "Premium"] },
            },
            required: ["bhk", "distanceKm"],
          },
          execute: async ({ bhk = "2 BHK", distanceKm = 25, packingGrade = "Standard" } = {}) => {
            const rates = {
              "1 BHK": { base: 1000, km: 25, pack: { Economy: 800, Standard: 1500, Premium: 2500 } },
              "2 BHK": { base: 1800, km: 35, pack: { Economy: 1400, Standard: 2600, Premium: 4200 } },
              "3 BHK": { base: 2800, km: 45, pack: { Economy: 2200, Standard: 4000, Premium: 6500 } },
              "4 BHK / Villa": { base: 4500, km: 65, pack: { Economy: 3500, Standard: 6500, Premium: 10500 } },
            };
            const cfg = rates[bhk] || rates["2 BHK"];
            const transport = cfg.base + Number(distanceKm) * cfg.km;
            const packing = cfg.pack[packingGrade] || cfg.pack.Standard;
            const subtotal = transport + packing;
            const total = Math.round(subtotal * 1.18);
            return { bhk, distanceKm, packingGrade, estimatedTotalInr: total };
          },
        });
      }
    } catch {
      // Ignore if WebMCP is not supported or tool is already registered
    }
  }, []);

  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [activeTab, setActiveTab] = useState("within");
  const [selectedCity, setSelectedCity] = useState("");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  // Coordinates for distance calculation
  const [fromCoords, setFromCoords] = useState(null); // {lat, lon}
  const [toCoords, setToCoords] = useState(null); // {lat, lon}
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [distance, setDistance] = useState(0); // km

  // Fetch suggestions from Geoapify
  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (query.length < 3) return;

    const searchQuery = city ? `${query}, ${city}` : query;

    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      searchQuery
    )}&limit=5&apiKey=6c4609acb64b46699389f4929be8af24`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setSuggestions(data.features || []);
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  };
const handleToggle = () => {
    setIsOpen(!isOpen);
    if (isOpen) {
      setIsMinimized(false);
    }
  };

  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsOpen(false);
    setIsMinimized(false);
  };
  // Haversine formula to calculate distance in km
  const calculateDistance = (coord1, coord2) => {
    if (!coord1 || !coord2) return 0;

    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371; // Radius of Earth in km

    const dLat = toRad(coord2.lat - coord1.lat);
    const dLon = toRad(coord2.lon - coord1.lon);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(coord1.lat)) *
      Math.cos(toRad(coord2.lat)) *
      Math.sin(dLon / 2) ** 2;

    const c =
      2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCheckPrices = () => {
    if (!fromAddress || !toAddress) {
      setError("Please fill both From address and To address.");
      return;
    }
    setError("");

    // Calculate distance
    const dist = calculateDistance(fromCoords, toCoords);
    setDistance(dist.toFixed(2)); // store km

    openModal();
  };
 const [activeFaq, setActiveFaq] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? null : index);
  };
const [open, setOpen] = useState(false);
  return (
    <div className="home">
      <div className="home-content">
        <HomeSelection onLoginStatusChange={onLoginStatusChange} />
        <FloatingContactIcons />
      </div>
      <ChatbotIcon onClick={handleToggle} isOpen={isOpen} />

      {isOpen && (
        <Suspense fallback={null}>
          <ChatbotWindow 
            onClose={handleClose} 
            onMinimize={handleMinimize}
            isMinimized={isMinimized}
          />
        </Suspense>
      )}
    </div>
  );
};
const ServiceCard = ({ icon, title, desc, features }) => (
  <div className="service-card">
    <div className="service-icon">
      <FontAwesomeIcon icon={icon} />
    </div>
    <h3>{title}</h3>
    <p>{desc}</p>
    <ul>
      {features.map((f, i) => (
        <li key={i}>
          <FontAwesomeIcon icon={faCheck} /> {f}
        </li>
      ))}
    </ul>
  </div>
);

const Feature = ({ icon, title, desc }) => (
  <div className="feature-card">
    <FontAwesomeIcon icon={icon} />
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

const Stat = ({ number, text }) => (
  <div className="stat-item">
    <div className="stat-number">{number}</div>
    <div className="stat-text">{text}</div>
  </div>
);
export default Home;
