import React, { useState, useEffect, Suspense } from "react";
import { Link } from "react-router-dom";
import { getGeoapifyAutocompleteUrl } from "../utils/urlSecurity";
import FixedMovingForm from "../sections/FixedMovingForm";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faBuilding,
  faCheck,
  faCar,
  faTruckMoving,
  faStar,
  faWarehouse,
  faArrowRight,
  faPaw,
  faPhoneAlt
} from "@fortawesome/free-solid-svg-icons";
import WhyChoosePackYatra from "../components/WhyChoosePackYatra.jsx";
import WithinCityLocalitiesSection from "../components/WithinCityLocalitiesSection.jsx";
import IntercityRoutesSection from "../components/IntercityRoutesSection.jsx";
import PanIndiaCorridorsSection from "../components/PanIndiaCorridorsSection.jsx";
import { lazyWithRetry } from "../utils/lazyWithRetry.js";
import heroBannerImg from "../assets/images/packyatra_hero_banner_branded_1795929077958.webp";
import heroBannerMobileImg from "../assets/images/packyatra_hero_banner_mobile.webp";
import householdPackingImg from "../assets/images/packyatra_crew_packing_1790740227823.webp";
import intraCityExpressImg from "../assets/images/packyatra_express_city_1791910627301.webp";
import corporateOfficeImg from "../assets/images/corporate_office_move_1790739452657.webp";
import petRelocationImg from "../assets/images/packyatra_luxury_relocation_1791910596759.webp";
import storageFacilityImg from "../assets/images/corporate_logistics_hub_1790739440361.webp";
import "../styles/app-styles.css";

const Modal = lazyWithRetry(() => import("../pages/Model"));

const CARRIER_GALLERY_PHOTOS = [
  {
    src: "/assets/aistudio/carrier_single_bay.webp",
    alt: "Blue hatchback loaded inside PackYatra enclosed steel car carrier container with wheel-lock ramp",
    title: "Single-Bay Enclosed Container",
    caption: "Weather-sealed steel container with anti-skid ramp & wheel locks",
  },
  {
    src: "/assets/aistudio/carrier_double_deck.webp",
    alt: "Two cars loaded on upper and lower decks of PackYatra hydraulic double-deck car carrier",
    title: "Double-Deck Hydraulic Carrier",
    caption: "Multi-tier hydraulic lift platform for safe pan-India car transit",
  },
  {
    src: "/assets/aistudio/carrier_suv_fleet.webp",
    alt: "SUVs secured on double-deck enclosed vehicle carrier ready for interstate dispatch",
    title: "SUV & Sedan Interstate Fleet",
    caption: "Heavy-duty dual-deck loading for hatchbacks, sedans & full-size SUVs",
  },
];

const CAR_SHIFTING_ROUTES = [
  { label: "Bangalore to Mumbai Car Shifting", path: "/bangalore-to-mumbai" },
  { label: "Bangalore to Delhi Car Shifting", path: "/bangalore-to-delhi" },
  { label: "Bangalore to Hyderabad Car Shifting", path: "/bangalore-to-hyderabad" },
  { label: "Bangalore to Pune Car Shifting", path: "/bangalore-to-pune" },
  { label: "Bangalore to Chennai Car Shifting", path: "/bangalore-to-chennai" },
  { label: "Bangalore to Kolkata Car Shifting", path: "/bangalore-to-kolkata" },
  { label: "Bangalore to Patna Car Shifting", path: "/bangalore-to-patna" },
  { label: "Bangalore to Ahmedabad Car Shifting", path: "/bangalore-to-ahmedabad" },
  { label: "Bangalore to Jaipur Car Shifting", path: "/bangalore-to-jaipur" },
  { label: "Bangalore to Lucknow Car Shifting", path: "/bangalore-to-lucknow" },
  { label: "Bangalore to Kochi Car Shifting", path: "/bangalore-to-kochi" },
  { label: "Bangalore to Chandigarh Car Shifting", path: "/bangalore-to-chandigarh" },
  { label: "Bangalore to Bhubaneswar Car Shifting", path: "/bangalore-to-bhubaneswar" },
  { label: "Bangalore to Indore Car Shifting", path: "/bangalore-to-indore" },
  { label: "Bangalore to Bhopal Car Shifting", path: "/bangalore-to-bhopal" },
  { label: "Bangalore to Coimbatore Car Shifting", path: "/bangalore-to-coimbatore" },
  { label: "Bangalore to Nagpur Car Shifting", path: "/bangalore-to-nagpur" },
  { label: "Bangalore to Surat Car Shifting", path: "/bangalore-to-surat" },
  { label: "Bangalore to Ranchi Car Shifting", path: "/bangalore-to-ranchi" },
  { label: "Bangalore to Visakhapatnam Car Shifting", path: "/bangalore-to-visakhapatnam" },
  { label: "Bangalore to Gurgaon Car Shifting", path: "/bangalore-to-gurgaon" },
  { label: "Bangalore to Goa Car Shifting", path: "/bangalore-to-goa" },
];

const HomeSelection = ({ onLoginStatusChange }) => {
  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [activeTab, setActiveTab] = useState("within");
  const [moveType, setMoveType] = useState("home");
  const [selectedCity, setSelectedCity] = useState("");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromCoords, setFromCoords] = useState(null);
  const [toCoords, setToCoords] = useState(null);
  const [distance, setDistance] = useState(0);
  const [showAllCarRoutes, setShowAllCarRoutes] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);
  const [showMobileStickyBar, setShowMobileStickyBar] = useState(false);

  useEffect(() => {
    let rafId = null;
    const updateStickyState = () => {
      rafId = null;
      const next = window.scrollY > 360 && !isModalOpen;
      setShowMobileStickyBar((prev) => (prev === next ? prev : next));
    };
    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateStickyState);
    };
    updateStickyState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isModalOpen]);

  useEffect(() => {
    if (showMobileStickyBar) {
      document.body.classList.add("py-mobile-cta-active");
    } else {
      document.body.classList.remove("py-mobile-cta-active");
    }
    return () => document.body.classList.remove("py-mobile-cta-active");
  }, [showMobileStickyBar]);

  useEffect(() => {
    if (!lightboxPhoto) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxPhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  const BANGALORE_COORDS = { lat: 12.9716, lon: 77.5946 };
  const CITY_RADIUS_KM = 30;
  const BETWEEN_RADIUS_KM = 200;

  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (query.length < 2) return;

    const searchQuery = city ? `${query}, ${city}` : query;

    const url = getGeoapifyAutocompleteUrl(searchQuery, 10);
    if (!url) {
      setSuggestions([]);
      return;
    }

    try {
      const res = await fetch(url);
      const data = await res.json();

      let results = data.features || [];

      results = results.filter((f) => {
        if (!f.properties?.lat || !f.properties?.lon) return false;

        const point = {
          lat: f.properties.lat,
          lon: f.properties.lon,
        };

        const dist = calculateDistance(BANGALORE_COORDS, point);

        if (activeTab === "within" || activeTab === "same_apartment") {
          return true;
        }

        if (activeTab === "between") {
          if (setSuggestions === setShiftFromSuggestion) {
            return dist <= BETWEEN_RADIUS_KM;
          }
          if (setSuggestions === setShiftingToSuggestion) {
            return dist > CITY_RADIUS_KM;
          }
        }

        return true;
      });

      setSuggestions(results);
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  };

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

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCheckPrices = (overrideFrom, overrideTo, overridePickupFlat, overrideDropFlat) => {
    // Same Apartment Shifting Price Logic (uses Intra-City base pricing)
    if (activeTab === "same_apartment") {
      const baseAddr = overrideFrom || fromAddress;
      if (!baseAddr) {
        setError("Please enter and select your Apartment / Society complex address.");
        return;
      }
      if (!fromCoords) {
        setError("Please select the Apartment / Society from verified suggestions.");
        return;
      }

      setError("");
      const pFlat = overridePickupFlat || localStorage.getItem("pickupFlat") || "";
      const dFlat = overrideDropFlat || localStorage.getItem("dropFlat") || "";

      let finalFrom = baseAddr;
      let finalTo = overrideTo || toAddress || baseAddr;

      if (pFlat && !finalFrom.includes(`(Pickup: ${pFlat})`)) {
        finalFrom = `${finalFrom.replace(/ \(Pickup: .*\)/, "")} (Pickup: ${pFlat})`;
      }
      if (dFlat && !finalTo.includes(`(Drop: ${dFlat})`)) {
        finalTo = `${finalTo.replace(/ \(Drop: .*\)/, "")} (Drop: ${dFlat})`;
      }

      setFromAddress(finalFrom);
      setToAddress(finalTo);

      // Intra-City shifting base pricing with minimum distance for same apartment move
      const dist = "1.00";
      setDistance(dist);
      localStorage.setItem("distance", dist);
      localStorage.setItem("fromAddress", finalFrom);
      localStorage.setItem("toAddress", finalTo);
      localStorage.setItem("pickupFlat", pFlat);
      localStorage.setItem("dropFlat", dFlat);
      localStorage.setItem("shiftingDate", shiftingDate);
      localStorage.setItem("fromCoords", JSON.stringify(fromCoords));
      localStorage.setItem("toCoords", JSON.stringify(toCoords || fromCoords));
      localStorage.setItem("activeTab", "within"); // Use Intra-City shifting logic
      localStorage.setItem("shiftingType", "same_apartment");
      openModal();
      return;
    }

    if (!fromAddress || !toAddress) {
      setError("Please fill both Origin and Destination addresses.");
      return;
    }

    if (!fromCoords) {
      setError("Please select 'Origin' address from the verified suggestions list.");
      return;
    }

    if (!toCoords) {
      setError("Please select 'Destination' address from the verified suggestions list.");
      return;
    }

    setError("");

    const dist = calculateDistance(fromCoords, toCoords);
    const formattedDist = dist.toFixed(2);
    setDistance(formattedDist);
    localStorage.setItem("distance", formattedDist);
    localStorage.setItem("fromAddress", fromAddress);
    localStorage.setItem("toAddress", toAddress);
    localStorage.setItem("shiftingDate", shiftingDate);
    localStorage.setItem("fromCoords", JSON.stringify(fromCoords));
    localStorage.setItem("toCoords", JSON.stringify(toCoords));
    localStorage.setItem("activeTab", activeTab);
    localStorage.setItem("shiftingType", activeTab);
    localStorage.removeItem("pickupFlat");
    localStorage.removeItem("dropFlat");
    localStorage.removeItem("pickupUnit");
    localStorage.removeItem("destUnit");
    openModal();
  };

  const [activeServiceTab, setActiveServiceTab] = useState("all");

  const scrollToQuoteDock = (tabOverride = null, categoryOverride = null) => {
    const element = document.querySelector(".fixed-form") || document.getElementById("home");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (tabOverride) setActiveTab(tabOverride);
    if (categoryOverride) {
      setMoveType(categoryOverride);
      localStorage.setItem("moveCategory", categoryOverride);
    }
  };

  const handleServiceSelect = (serviceTitle) => {
    const lower = serviceTitle.toLowerCase();
    if (lower.includes("vehicle")) {
      scrollToQuoteDock("between", "vehicle");
    } else if (lower.includes("office")) {
      scrollToQuoteDock("within", "office");
    } else if (lower.includes("local") || lower.includes("household") || lower.includes("intra-city")) {
      scrollToQuoteDock("within", "home");
    } else {
      scrollToQuoteDock("between", "home");
    }
  };

  const servicesData = [
    {
      index: "01",
      icon: faHome,
      image: householdPackingImg,
      imageAlt: "PackYatra crew carefully packing household furniture and corrugated boxes",
      title: "Executive Household Relocation",
      desc: "White-glove residential moving solutions including multi-layer protective packaging, carpentry dismantling, and unpacking.",
      category: "shifting",
      badge: "White-Glove Standard",
      features: [
        "Precision 5-layer box packaging & custom crating",
        "Modular wardrobe, kitchen & carpentry re-assembly",
        "High-value fragile, appliance & art handling",
        "Complete door-to-door transit insurance"
      ]
    },
    {
      index: "02",
      icon: faTruckMoving,
      image: intraCityExpressImg,
      imageAlt: "PackYatra closed-body container fleet operating across Bangalore neighborhoods",
      title: "Metropolitan Intra-City Transit",
      desc: "Fast-track local shifting across Bangalore & metro hubs with dedicated vehicles and vetted in-house crew.",
      category: "shifting",
      badge: "Same-Day Handover",
      features: [
        "Guaranteed same-day delivery across metro areas",
        "Dedicated closed-body container fleet",
        "Uniformed, background-verified logistics crews",
        "Direct point-to-point transit with zero consolidation"
      ]
    },
    {
      index: "03",
      icon: faBuilding,
      image: corporateOfficeImg,
      imageAlt: "PackYatra corporate office relocation crew handling IT workstations and modular desks",
      title: "Corporate Office Relocation",
      desc: "Zero-downtime office migration engineered for IT workstations, modular partitions, meeting rooms, and servers.",
      category: "commercial",
      badge: "Zero Business Downtime",
      features: [
        "IT workstation, partition & conference hub setup",
        "Document indexing & physical chain of custody",
        "Weekend & overnight execution schedules",
        "Dedicated corporate project coordinator"
      ]
    },
    {
      index: "04",
      icon: faCar,
      image: "/assets/aistudio/carrier_service_card.webp",
      imageAlt: "Cars loaded onto PackYatra double-deck hydraulic enclosed car carrier",
      title: "Executive Vehicle Transport Fleet",
      desc: "Hydraulic-lift enclosed car carriers and multi-tier bike transport containers engineered for zero-damage interstate transit.",
      category: "commercial",
      badge: "Hydraulic Enclosed Carriers",
      features: [
        "Fully enclosed multi-car hydraulic transport trailers",
        "Wheel-lock safety harness and scratch-prevention wrapping",
        "GPS satellite transit tracking with ETA reports",
        "Comprehensive pre-transit and post-delivery inspection"
      ]
    },
    {
      index: "05",
      icon: faPaw,
      image: petRelocationImg,
      imageAlt: "PackYatra climate-controlled and assisted luxury household relocation service",
      title: "Compassionate Pet Relocation",
      desc: "Stress-free, climate-controlled, veterinary-assisted pet moving solutions designed for dogs, cats, and companion animals.",
      category: "shifting",
      badge: "Vet-Certified Transit",
      features: [
        "IATA-compliant, well-ventilated travel crates & sanitized bedding",
        "Veterinary health check & vaccination compliance assistance",
        "Dedicated pet handler with scheduled hydration, food & walks",
        "Real-time GPS transit monitoring with live photo check-ins"
      ]
    },
    {
      index: "06",
      icon: faWarehouse,
      image: storageFacilityImg,
      imageAlt: "PackYatra secure CCTV-monitored commercial storage and warehousing hub",
      title: "Commercial Warehousing & Storage",
      desc: "High-security, climate-controlled warehousing facilities with 24/7 CCTV surveillance and digital inventory logging.",
      category: "storage",
      badge: "24/7 Monitored Facility",
      features: [
        "Climate-regulated pest-proof storage chambers",
        "Biometric security & continuous CCTV telemetry",
        "Barcoded inventory tracking & instant dispatch",
        "Flexible short-term and enterprise annual lease terms"
      ]
    }
  ];

  const filteredServices = servicesData.filter(service => {
    if (activeServiceTab === "all") return true;
    return service.category === activeServiceTab;
  });

  const visibleCarRoutes = showAllCarRoutes
    ? CAR_SHIFTING_ROUTES
    : CAR_SHIFTING_ROUTES.slice(0, 8);


  return (
    <div className="content-wrapper" style={{ background: "#f8fafc", color: "#0f172a" }}>
      <div className="main-content">
        <div id="home" className="page-section active">

          {/* =========================================================
              FULL-BLEED HERO BANNER + OVERLAPPING QUOTE DOCK
             ========================================================= */}
          <section className="hero-banner-shell" aria-label="PackYatra Relocation Overview">
            <div className="hero-banner-stage">
              <img
                src={heroBannerImg}
                srcSet={`${heroBannerMobileImg} 768w, ${heroBannerImg} 1120w`}
                sizes="100vw"
                alt="PackYatra relocation crew wrapping furniture and loading boxes into a sealed container truck"
                width="1120"
                height="625"
                fetchpriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="hero-banner-bg"
              />
              <div className="hero-banner-scrim" aria-hidden="true" />

              <div className="hero-banner-copy">
                <div className="hero-banner-kicker">
                  Trusted Packers &amp; Movers in Bangalore &amp; Pan-India
                </div>
                <h1 className="hero-banner-title">
                  Best Packers &amp; Movers Across Bangalore &amp; India
                </h1>
                <p className="hero-banner-subtitle">
                  Stress-free home, office &amp; vehicle shifting with 5-layer packing and live GPS tracking. Starting at ₹2,700.
                </p>
              </div>
            </div>

            {/* Overlapping Horizontal Quote Widget */}
            <div className="hero-quote-dock-wrap">
              <FixedMovingForm
                variant="banner"
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                moveType={moveType}
                setMoveType={setMoveType}
                fromAddress={fromAddress}
                setFromAddress={setFromAddress}
                toAddress={toAddress}
                setToAddress={setToAddress}
                shiftingDate={shiftingDate}
                setShiftingDate={setShiftingDate}
                selectedCity={selectedCity}
                setSelectedCity={setSelectedCity}
                error={error}
                setError={setError}
                shiftFromSuggestion={shiftFromSuggestion}
                setShiftFromSuggestion={setShiftFromSuggestion}
                shiftingToSuggestion={shiftingToSuggestion}
                setShiftingToSuggestion={setShiftingToSuggestion}
                fetchAddressSuggestions={fetchAddressSuggestions}
                handleCheckPrices={handleCheckPrices}
                fromCoords={fromCoords}
                setFromCoords={setFromCoords}
                toCoords={toCoords}
                setToCoords={setToCoords}
              />
            </div>

            {/* Clean SLA & Trust Metrics Strip directly below quote dock */}
            <div className="hero-proof-band">
              <div className="hero-proof-grid">
                <div className="hero-proof-item">
                  <div>
                    <div className="hero-proof-value">10K+</div>
                    <div className="hero-proof-label">Domestic &amp; Corporate Moves</div>
                  </div>
                </div>
                <div className="hero-proof-item">
                  <div>
                    <div className="hero-proof-value" style={{ color: "#0045e6" }}>99.8%</div>
                    <div className="hero-proof-label">On-Time Delivery SLA</div>
                  </div>
                </div>
                <div className="hero-proof-item">
                  <div>
                    <div className="hero-proof-value">₹10 Cr+</div>
                    <div className="hero-proof-label">Insured Asset Transit</div>
                  </div>
                </div>
                <div className="hero-proof-item">
                  <div>
                    <div className="hero-proof-value" style={{ color: "#b45309" }}>4.9 ★</div>
                    <div className="hero-proof-label">Verified Google Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {isModalOpen && (
            <Suspense fallback={null}>
              <Modal
                isOpen={isModalOpen}
                closeModal={closeModal}
                distance={distance}
                activeTab={activeTab === "same_apartment" ? "within" : activeTab}
                shiftingDate={shiftingDate}
                fromAddress={fromAddress}
                toAddress={toAddress}
                onLoginStatusChange={onLoginStatusChange}
              />
            </Suspense>
          )}

          {/* =========================================================
              HOW IT WORKS + TRANSPARENT STARTING RATES
             ========================================================= */}
          <section className="py-process-rates-section" aria-label="How PackYatra Works and Starting Rates">
            <div className="py-section-container">
              <div className="py-section-head">
                <div className="py-section-eyebrow">Predictable Pricing &amp; Process</div>
                <h2 className="py-section-title">How Your Move Works in 3 Steps</h2>
                <p className="py-section-subtitle">
                  Locked route estimates upfront, multi-layer protective packing at your door, and GPS-tracked delivery with full transit coverage.
                </p>
              </div>

              <div className="py-process-grid">
                {[
                  {
                    num: "STEP 01",
                    title: "Instant Fixed Quote",
                    desc: "Select intra-city, pan-India intercity, or car carrier and view exact move pricing before booking."
                  },
                  {
                    num: "STEP 02",
                    title: "5-Layer Packing & Loading",
                    desc: "Vetted PackYatra crew brings bubble wrap, corrugated sheets, wardrobe cartons, and hydraulic ramps."
                  },
                  {
                    num: "STEP 03",
                    title: "GPS Transit & Room Setup",
                    desc: "Track your sealed container live and get furniture re-assembly and insured doorstep handover."
                  }
                ].map((step) => (
                  <div key={step.num} className="py-process-step">
                    <span className="py-process-step-num">{step.num}</span>
                    <h3 className="py-process-step-title">{step.title}</h3>
                    <p className="py-process-step-desc">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="py-rates-panel">
                <div className="py-rates-panel-head">
                  <h3 className="py-rates-panel-title">Transparent Starting Rates</h3>
                  <span className="py-rates-panel-note">Includes crew, 5-layer packing &amp; sealed transport</span>
                </div>

                <div className="py-rates-grid">
                  {[
                    {
                      type: "1 BHK Local Shifting",
                      price: "₹2,700",
                      unit: "onwards",
                      meta: "Same-day Bangalore move · Dedicated closed mini-truck",
                      tab: "within",
                      category: "home"
                    },
                    {
                      type: "2 BHK Complete Home",
                      price: "₹4,500",
                      unit: "onwards",
                      meta: "Appliance & wardrobe dismantle + 5-layer bubble & carton packing",
                      tab: "within",
                      category: "home"
                    },
                    {
                      type: "3 BHK / Villa Relocation",
                      price: "₹7,200",
                      unit: "onwards",
                      meta: "Full carpentry team, TV/glass crating & room-by-room placement",
                      tab: "within",
                      category: "home"
                    },
                    {
                      type: "Enclosed Car Carrier",
                      price: "₹6,500",
                      unit: "onwards",
                      meta: "Bangalore to Mumbai, Delhi, Hyderabad, Pune & 550+ Indian cities",
                      tab: "between",
                      category: "vehicle"
                    }
                  ].map((rate) => (
                    <div key={rate.type} className="py-rate-card">
                      <div>
                        <div className="py-rate-type">{rate.type}</div>
                        <div className="py-rate-price">
                          {rate.price}
                          <span>{rate.unit}</span>
                        </div>
                        <div className="py-rate-meta">{rate.meta}</div>
                      </div>
                      <button
                        type="button"
                        className="py-rate-cta"
                        onClick={() => scrollToQuoteDock(rate.tab, rate.category)}
                      >
                        <span>Check Exact Fare</span>
                        <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "10px" }} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              EXECUTIVE SERVICES SECTION
             ========================================================= */}
          <section id="services" className="py-services-section">
            <div className="py-section-container">
              <div className="py-section-head">
                <div className="py-section-eyebrow">Capabilities &amp; Specialized Services</div>
                <h2 className="py-section-title">Comprehensive Relocation Solutions</h2>
                <p className="py-section-subtitle">
                  Engineered end-to-end relocation management for household moves, vehicle carriers, corporate offices, and climate-controlled storage across 50+ cities.
                </p>

                {/* Segmented Corporate Tabs */}
                <div className="py-service-tabs">
                  {[
                    { id: "all", label: "All Services" },
                    { id: "shifting", label: "Home & Pet Shifting" },
                    { id: "commercial", label: "Corporate & Vehicle" },
                    { id: "storage", label: "Warehousing & Storage" }
                  ].map(tab => (
                    <button
                      type="button"
                      key={tab.id}
                      aria-pressed={activeServiceTab === tab.id}
                      onClick={() => setActiveServiceTab(tab.id)}
                      className={`py-service-tab-btn ${activeServiceTab === tab.id ? "active" : ""}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Cards Grid */}
              <div className="py-services-grid">
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.title}
                    index={service.index}
                    icon={service.icon}
                    image={service.image}
                    imageAlt={service.imageAlt}
                    title={service.title}
                    desc={service.desc}
                    features={service.features}
                    badge={service.badge}
                    onSelect={() => handleServiceSelect(service.title)}
                  />
                ))}
              </div>

              {(activeServiceTab === "all" || activeServiceTab === "commercial") && (
                <div className="py-carrier-panel">
                  <div className="py-carrier-head">
                    <div>
                      <div className="py-carrier-eyebrow">Vehicle Transport Fleet in Action</div>
                      <h3 className="py-carrier-title">Hydraulic Enclosed Car Carriers</h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleServiceSelect("Executive Vehicle Transport Fleet")}
                      className="py-carrier-cta"
                    >
                      <span>Book Car Carrier</span>
                      <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "11px" }} aria-hidden="true" />
                    </button>
                  </div>

                  <div className="py-carrier-gallery">
                    {CARRIER_GALLERY_PHOTOS.map((photo) => (
                      <button
                        type="button"
                        key={photo.src}
                        className="py-carrier-card"
                        onClick={() => setLightboxPhoto(photo)}
                        aria-label={`Inspect ${photo.title}`}
                      >
                        <div className="py-carrier-photo-wrap">
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            width="500"
                            height="889"
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                          />
                          <span className="py-carrier-zoom-hint">Tap to zoom</span>
                        </div>
                        <div className="py-carrier-card-body">
                          <div className="py-carrier-card-title">{photo.title}</div>
                          <div className="py-carrier-card-caption">{photo.caption}</div>
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Car Shifting SEO Coverage Strip — Bangalore to Entire India */}
                  <div className="py-car-routes-strip">
                    <div className="py-car-routes-head">
                      <div>
                        <h4 className="py-car-routes-title">
                          Car Shifting from Bangalore to Entire India
                        </h4>
                        <p className="py-car-routes-desc">
                          Doorstep enclosed hydraulic car carrier transport from Bangalore to 550+ Indian cities with zero-km transit &amp; insurance.
                        </p>
                      </div>
                      <div className="py-car-routes-guides">
                        <Link to="/car-shifting">Car Shifting Guide →</Link>
                        <Link to="/car-transport">Car Carrier Charges →</Link>
                      </div>
                    </div>

                    <div className="py-car-routes-grid">
                      {visibleCarRoutes.map((area) => (
                        <Link
                          key={area.path}
                          to={area.path}
                          className="py-car-route-link"
                          title={area.label}
                        >
                          {area.label}
                        </Link>
                      ))}
                    </div>

                    <button
                      type="button"
                      className="py-car-routes-toggle"
                      onClick={() => setShowAllCarRoutes((prev) => !prev)}
                      aria-expanded={showAllCarRoutes}
                    >
                      {showAllCarRoutes
                        ? "Show fewer car routes −"
                        : `View all ${CAR_SHIFTING_ROUTES.length} Bangalore to India car routes →`}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* =========================================================
              WHY CHOOSE PACKYATRA - BENTO GRID GUARANTEES & PERKS
             ========================================================= */}
          <WhyChoosePackYatra />

          {/* =========================================================
              VERIFIED CLIENT REVIEWS (GOOGLE 4.9 RATING)
             ========================================================= */}
          <section id="reviews" className="py-reviews-section">
            <div className="py-section-container">
              <div className="py-section-head">
                <div className="py-section-eyebrow">Client Satisfaction</div>
                <h2 className="py-section-title">Audited Client Reviews · 4.9 Rating on Google</h2>
                <p className="py-section-subtitle">
                  Reflecting our uncompromising commitment to zero damage, transparent pricing, and punctual delivery.
                </p>
              </div>

              <div className="reviews-two-col">
                <div className="py-rating-summary-card">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                    <svg viewBox="0 0 24 24" width="30" height="30" style={{ display: "block" }} aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a" }}>Google Reviews</span>
                  </div>

                  <div className="py-rating-score">4.9</div>

                  <div aria-hidden="true" style={{ display: "flex", gap: "4px", color: "#fbc02d", fontSize: "20px", margin: "12px 0 8px" }}>
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                  </div>

                  <p style={{ fontSize: "13.5px", fontWeight: "700", color: "#334155", marginBottom: "2px" }}>
                    Consistently Rated Excellent
                  </p>
                  <p style={{ fontSize: "12px", color: "#475569", marginBottom: "24px" }}>
                    Over 1,250+ audited client ratings
                  </p>

                  <a
                    href="https://www.google.com/search?q=PackYatra+Packers+and+Movers+Reviews"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-reviews-link-btn"
                  >
                    Read All 1,250+ Reviews
                  </a>

                  <a
                    href="https://www.google.com/search?q=PackYatra+Packers+and+Movers+Reviews"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-reviews-write-btn"
                  >
                    Write a Review on Google
                  </a>
                  <p style={{ fontSize: "11.5px", color: "#475569", marginTop: "10px", marginBottom: 0 }}>
                    Shifted with us? Mention your route &amp; city on Google
                  </p>
                </div>

                <div className="reviews-grid-responsive">
                  {[
                    {
                      name: "Vikram Malhotra",
                      role: "Facilities Director, Tech Campus",
                      meta: "Commercial Relocation, Bangalore",
                      date: "Verified Corporate Move",
                      initial: "V",
                      text: "Extremely professional movers. We shifted our entire tech infrastructure over the weekend. They indexed all files perfectly and set up the new office space with zero business downtime."
                    },
                    {
                      name: "Anjali Mehta",
                      role: "Senior Consultant",
                      meta: "Intercity Transit (Mumbai to Pune)",
                      date: "Verified Move",
                      initial: "A",
                      text: "Packyatra made our interstate relocation completely stress-free. The packing crew arrived on time and wrapped every delicate glass item with triple-layer protection. Reached safely ahead of schedule."
                    },
                    {
                      name: "Rajesh Nair",
                      role: "Homeowner · 3 BHK Move",
                      meta: "Indiranagar to Whitefield, Bangalore",
                      date: "Verified Home Shift",
                      initial: "R",
                      text: "Best shifting experience! Their quote was completely transparent. No sudden extra charges on delivery day. The loading staff was incredibly hardworking, punctual, and respectful."
                    },
                    {
                      name: "Sneha Reddy",
                      role: "Operations Lead",
                      meta: "Enclosed Vehicle Transport (Bangalore to Chennai)",
                      date: "Verified Vehicle Move",
                      initial: "S",
                      text: "I was super nervous about transport of my car, but they transported it in an enclosed carrier and provided WhatsApp status checks. Delivered in absolute perfect condition with zero scuffs."
                    }
                  ].map((rev, rIdx) => (
                    <div key={rIdx} className="py-review-card">
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                          <div className="py-review-avatar">{rev.initial}</div>
                          <div>
                            <div style={{ fontSize: "14.5px", fontWeight: "700", color: "#0f172a" }}>{rev.name}</div>
                            <div style={{ fontSize: "11.5px", color: "#475569" }}>{rev.role} · {rev.meta}</div>
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
                          <div aria-hidden="true" style={{ display: "flex", gap: "2px", color: "#fbc02d", fontSize: "12px" }}>
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                            <FontAwesomeIcon icon={faStar} />
                          </div>
                          <span style={{ fontSize: "11px", color: "#475569" }}>· {rev.date}</span>
                        </div>

                        <p style={{ fontSize: "13.5px", color: "#334155", lineHeight: "1.6", margin: 0 }}>
                          "{rev.text}"
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* =========================================================
              FREQUENTLY ASKED QUESTIONS (SYNCED WITH FAQPAGE SCHEMA)
             ========================================================= */}
          <section id="home-faq" className="py-faq-section" aria-label="Packers and Movers FAQs">
            <div className="py-section-container">
              <div className="py-section-head">
                <div className="py-section-eyebrow">Relocation &amp; Car Carrier Answers</div>
                <h2 className="py-section-title">Frequently Asked Questions</h2>
                <p className="py-section-subtitle">
                  Clear pricing rules, 5-layer packing standards, and car carrier details across Bangalore and Pan-India.
                </p>
              </div>

              <div className="py-faq-grid">
                {[
                  {
                    q: "What are packers and movers charges in Bangalore?",
                    a: "Local shifting in Bangalore starts at ₹2,700 for 1 BHK, ₹4,500 for 2 BHK, and ₹7,200 for 3 BHK moves, including dedicated closed-container transport, background-verified crew, and multi-layer packing."
                  },
                  {
                    q: "How does PackYatra shift cars from Bangalore to other Indian cities?",
                    a: "We offer doorstep pickup across Bangalore and load vehicles onto enclosed hydraulic single-bay or double-deck car carriers with wheel locks, zero-km transit, and pre/post-delivery inspection to 550+ Indian cities starting at ₹6,500."
                  },
                  {
                    q: "Are there hidden charges or surprise surcharges on moving day?",
                    a: "No. Your instant quote displays the full itemized cost before booking. Weekend (+10% on Sat/Sun) and month-end (+15% from 28th to 2nd) demand rates are transparently marked right on the date calendar."
                  },
                  {
                    q: "What packing materials are included in a PackYatra move?",
                    a: "Standard and premium tiers include 5-layer protective packing using bubble wrap, foam sheets, corrugated rolls, heavy-duty cartons, stretch film, and custom wooden crating for LED TVs, glass, and marble."
                  },
                  {
                    q: "Is transit insurance available for household goods and cars?",
                    a: "Yes. Comprehensive door-to-door transit insurance is available for both residential household moves and interstate car/bike carrier shipments, backed by GST invoices and IBA-compliant documentation."
                  },
                  {
                    q: "How far in advance should I schedule my home or vehicle move?",
                    a: "Same-day and next-day slots are available for within-city Bangalore and same-apartment moves. For intercity household moves and enclosed car carriers, booking 2–3 days ahead locks preferred pickup slots."
                  }
                ].map((item, idx) => (
                  <details key={idx} className="py-faq-item" open={idx === 0}>
                    <summary className="py-faq-summary">{item.q}</summary>
                    <p className="py-faq-answer">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================
              WITHIN-CITY BANGALORE 50 LOCALITIES GRID (COLLAPSIBLE)
             ========================================================= */}
          <WithinCityLocalitiesSection defaultExpanded={false} />

          {/* =========================================================
              INTERCITY PACKERS AND MOVERS FROM BANGALORE ROUTES GRID
             ========================================================= */}
          <IntercityRoutesSection defaultExpanded={false} />

          {/* =========================================================
              CONSOLIDATED PAN-INDIA TO BANGALORE CORRIDORS DIRECTORY
             ========================================================= */}
          <PanIndiaCorridorsSection defaultExpanded={false} />

          {/* Mobile Sticky Bottom Quick-Action Bar */}
          {showMobileStickyBar && (
            <nav className="py-mobile-sticky-bar" aria-label="Quick move actions">
              <button
                type="button"
                className="py-mobile-sticky-quote"
                onClick={() => scrollToQuoteDock()}
              >
                <span>Get Free Quote</span>
                <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "10px" }} aria-hidden="true" />
              </button>
              <a href="tel:08047291107" className="py-mobile-sticky-call">
                <FontAwesomeIcon icon={faPhoneAlt} style={{ fontSize: "11px", color: "#0045e6" }} aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href="https://wa.me/9071535535"
                target="_blank"
                rel="noreferrer"
                className="py-mobile-sticky-wa"
              >
                <span>WhatsApp</span>
              </a>
            </nav>
          )}

          {/* Car Carrier Photo Lightbox */}
          {lightboxPhoto && (
            <div
              className="py-lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={lightboxPhoto.title}
              onClick={() => setLightboxPhoto(null)}
            >
              <div
                className="py-lightbox-dialog"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  className="py-lightbox-close"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label="Close fleet preview"
                >
                  ×
                </button>
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  className="py-lightbox-img"
                  referrerPolicy="no-referrer"
                />
                <div className="py-lightbox-caption">
                  <div style={{ fontSize: "15px", fontWeight: "800", color: "#0f172a", marginBottom: "4px" }}>
                    {lightboxPhoto.title}
                  </div>
                  <div style={{ fontSize: "13px", color: "#475569" }}>
                    {lightboxPhoto.caption}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

// =========================================================
// SERVICE CARD COMPONENT (Photo-backed card with #0045e6 CTA)
// =========================================================
const ServiceCard = React.memo(({ index, icon, image, imageAlt, title, desc, features, badge, onSelect }) => {
  return (
    <article className="py-service-card">
      <div className="py-service-media">
        <img
          src={image}
          alt={imageAlt}
          width="768"
          height="429"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="py-service-body">
        <div>
          <div className="py-service-meta-row">
            <div className="py-service-icon-wrap">
              <span className="py-service-icon-box" aria-hidden="true">
                <FontAwesomeIcon icon={icon} />
              </span>
              {index && <span className="py-service-index">{index}</span>}
            </div>

            {badge && <span className="py-service-kicker">{badge}</span>}
          </div>

          <h3 className="py-service-title">{title}</h3>
          <p className="py-service-desc">{desc}</p>

          <div className="py-service-divider" />

          <ul className="py-service-list">
            {features.map((f, i) => (
              <li key={i} className="py-service-list-item">
                <span className="py-service-check" aria-hidden="true">
                  <FontAwesomeIcon icon={faCheck} />
                </span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          className="py-service-btn"
        >
          <span>Calculate Shifting Cost</span>
          <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "11px" }} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
});

export default HomeSelection;
