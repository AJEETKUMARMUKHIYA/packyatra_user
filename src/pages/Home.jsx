import React, { useState, useEffect } from "react";
import HomeSelection from "../sections/HomeSelection";
//import FixedMovingForm from "../sections/FixedMovingForm";
//import Modal from "../pages/Model";
import "../styles/Home.css";
//import Testimonials from "../pages/Testimonials"; 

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
      "Book trusted packers and movers in Bangalore for same-day local shifting, 150+ intercity corridors, enclosed car shifting, bike transport & GPS-tracked moves.",
    keywords:
      "packers and movers bangalore, car shifting bangalore, car transport bangalore, enclosed hydraulic car carrier, car carrier service pan india, within city packers and movers, intercity packers and movers, house shifting bangalore, vehicle transport, packyatra",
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
            "Instant moving quotes, within-city shifting across 50 Bangalore areas, enclosed car shifting, and verified intercity corridors across India.",
        },
        {
          "@type": "MovingCompany",
          "@id": "https://packyatra.com/#movingcompany",
          name: "PackYatra Relocation Pvt. Ltd.",
          alternateName: "PackYatra",
          url: "https://packyatra.com/",
          logo: "https://packyatra.com/Images/packyatra-logo.svg",
          image: [
            "https://packyatra.com/Images/moving-team.webp",
            "https://packyatra.com/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.23.19_AM_481eee46.jpeg",
          ],
          telephone: "08047291107",
          email: "info@packyatra.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "122, 4th Main, 1st Stage, 1st Phase, West of Chord Road, Manjunath Nagar",
            addressLocality: "Bengaluru",
            addressRegion: "Karnataka",
            postalCode: "560010",
            addressCountry: "IN",
          },
          geo: {
            "@type": "GeoCoordinates",
            latitude: 12.9982,
            longitude: 77.553,
          },
          hasMap: "https://maps.google.com/?q=PackYatra+Relocation+Manjunath+Nagar+Bangalore+560010",
          openingHoursSpecification: {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
            opens: "00:00",
            closes: "23:59",
          },
          areaServed: "India",
          priceRange: "₹₹",
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Relocation & Car Shifting Services",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Car Shifting & Enclosed Hydraulic Car Carrier Transport",
                  serviceType: "Car Shifting",
                  url: "https://packyatra.com/car-shifting",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Car Transport Services Pan-India",
                  serviceType: "Car Transport",
                  url: "https://packyatra.com/car-transport",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Household Shifting & Within-City Relocation",
                  serviceType: "Household Shifting",
                  url: "https://packyatra.com/household-shifting",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Corporate Office Relocation",
                  serviceType: "Office Relocation",
                  url: "https://packyatra.com/office-relocation",
                },
              },
            ],
          },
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
        {
          "@type": "FAQPage",
          "@id": "https://packyatra.com/#faq",
          mainEntity: [
            {
              "@type": "Question",
              name: "What are packers and movers charges in Bangalore?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Local shifting in Bangalore starts at ₹2,700 for 1 BHK, ₹4,500 for 2 BHK, and ₹7,200 for 3 BHK moves, including dedicated closed-container transport, background-verified crew, and multi-layer packing.",
              },
            },
            {
              "@type": "Question",
              name: "How does PackYatra shift cars from Bangalore to other Indian cities?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "We offer doorstep pickup across Bangalore and load vehicles onto enclosed hydraulic single-bay or double-deck car carriers with wheel locks, zero-km transit, and pre/post-delivery inspection to 550+ Indian cities starting at ₹6,500.",
              },
            },
            {
              "@type": "Question",
              name: "Are there hidden charges or surprise surcharges on moving day?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "No. Your instant quote displays the full itemized cost before booking. Weekend (+10% on Sat/Sun) and month-end (+15% from 28th to 2nd) demand rates are transparently marked right on the date calendar.",
              },
            },
            {
              "@type": "Question",
              name: "What packing materials are included in a PackYatra move?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Standard and premium tiers include 5-layer protective packing using bubble wrap, foam sheets, corrugated rolls, heavy-duty cartons, stretch film, and custom wooden crating for LED TVs, glass, and marble.",
              },
            },
            {
              "@type": "Question",
              name: "Is transit insurance available for household goods and cars?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Comprehensive door-to-door transit insurance is available for both residential household moves and interstate car/bike carrier shipments, backed by GST invoices and IBA-compliant documentation.",
              },
            },
            {
              "@type": "Question",
              name: "How far in advance should I schedule my home or vehicle move?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Same-day and next-day slots are available for within-city Bangalore and same-apartment moves. For intercity household moves and enclosed car carriers, booking 2–3 days ahead locks preferred pickup slots.",
              },
            },
          ],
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
  // Coordinates for distance calculation
  const [fromCoords, setFromCoords] = useState(null); // {lat, lon}
  const [toCoords, setToCoords] = useState(null); // {lat, lon}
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
  return (
    <div className="home">
      <div className="home-content">
        <HomeSelection onLoginStatusChange={onLoginStatusChange} />
      </div>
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
