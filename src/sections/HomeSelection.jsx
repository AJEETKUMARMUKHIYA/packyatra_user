import React, { useState, Suspense } from "react";
import { Link } from "react-router-dom";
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
  faPaw
} from "@fortawesome/free-solid-svg-icons";
import WhyChoosePackYatra from "../components/WhyChoosePackYatra.jsx";
import WithinCityLocalitiesSection from "../components/WithinCityLocalitiesSection.jsx";
import IntercityRoutesSection from "../components/IntercityRoutesSection.jsx";
import PanIndiaCorridorsSection from "../components/PanIndiaCorridorsSection.jsx";
import { lazyWithRetry } from "../utils/lazyWithRetry.js";
import heroBannerImg from "../assets/images/packyatra_hero_banner_branded_1795929077958.jpg";
import "../styles/app-styles.css";

const Modal = lazyWithRetry(() => import("../pages/Model"));

const HomeSelection = ({ onLoginStatusChange }) => {
  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [activeTab, setActiveTab] = useState("within");
  const [selectedCity, setSelectedCity] = useState("");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromCoords, setFromCoords] = useState(null);
  const [toCoords, setToCoords] = useState(null);
  const [distance, setDistance] = useState(0);

  const BANGALORE_COORDS = { lat: 12.9716, lon: 77.5946 };
  const CITY_RADIUS_KM = 30;
  const BETWEEN_RADIUS_KM = 200;

  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (query.length < 2) return;

    const searchQuery = city ? `${query}, ${city}` : query;

    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      searchQuery
    )}&limit=10&apiKey=6c4609acb64b46699389f4929be8af24`;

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

  const handleServiceSelect = (serviceTitle) => {
    const element = document.querySelector(".fixed-form") || document.getElementById("home");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (serviceTitle.toLowerCase().includes("local") || serviceTitle.toLowerCase().includes("household")) {
      setActiveTab("within");
    } else {
      setActiveTab("between");
    }
  };

  const servicesData = [
    {
      icon: faHome,
      title: "Executive Household Relocation",
      desc: "White-glove residential moving solutions including multi-layer protective packaging, carpentry dismantling, and unpacking.",
      category: "shifting",
      badge: "White-Glove Standard",
      accentColor: "blue",
      features: [
        "Precision 5-layer box packaging & custom crating",
        "Modular wardrobe, kitchen & carpentry re-assembly",
        "High-value fragile, appliance & art handling",
        "Complete door-to-door transit insurance"
      ]
    },
    {
      icon: faTruckMoving,
      title: "Metropolitan Intra-City Transit",
      desc: "Fast-track local shifting across Bangalore & metro hubs with dedicated vehicles and vetted in-house crew.",
      category: "shifting",
      badge: "Same-Day Handover",
      accentColor: "navy",
      features: [
        "Guaranteed same-day delivery across metro areas",
        "Dedicated closed-body container fleet",
        "Uniformed, background-verified logistics crews",
        "Direct point-to-point transit with zero consolidation"
      ]
    },
    {
      icon: faBuilding,
      title: "Corporate Office Relocation",
      desc: "Zero-downtime office migration engineered for IT workstations, modular partitions, meeting rooms, and servers.",
      category: "commercial",
      badge: "Zero Business Downtime",
      accentColor: "navy",
      features: [
        "IT workstation, partition & conference hub setup",
        "Document indexing & physical chain of custody",
        "Weekend & overnight execution schedules",
        "Dedicated corporate project coordinator"
      ]
    },
    {
      icon: faCar,
      title: "Executive Vehicle Transport Fleet",
      desc: "Hydraulic-lift enclosed car carriers and multi-tier bike transport containers engineered for zero-damage interstate transit.",
      category: "commercial",
      badge: "Hydraulic Enclosed Carriers",
      accentColor: "teal",
      features: [
        "Fully enclosed multi-car hydraulic transport trailers",
        "Wheel-lock safety harness and scratch-prevention wrapping",
        "GPS satellite transit tracking with ETA reports",
        "Comprehensive pre-transit and post-delivery inspection"
      ]
    },
    {
      icon: faPaw,
      title: "Compassionate Pet Relocation",
      desc: "Stress-free, climate-controlled, veterinary-assisted pet moving solutions designed for dogs, cats, and companion animals.",
      category: "shifting",
      badge: "Vet-Certified Transit",
      accentColor: "blue",
      features: [
        "IATA-compliant, well-ventilated travel crates & sanitized bedding",
        "Veterinary health check & vaccination compliance assistance",
        "Dedicated pet handler with scheduled hydration, food & walks",
        "Real-time GPS transit monitoring with live photo check-ins"
      ]
    },
    {
      icon: faWarehouse,
      title: "Commercial Warehousing & Storage",
      desc: "High-security, climate-controlled warehousing facilities with 24/7 CCTV surveillance and digital inventory logging.",
      category: "storage",
      badge: "24/7 Monitored Facility",
      accentColor: "teal",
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
                alt="PackYatra relocation crew wrapping furniture and loading boxes into a sealed container truck"
                width="1408"
                height="792"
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
              {!isModalOpen && (
                <FixedMovingForm
                  variant="banner"
                  activeTab={activeTab}
                  setActiveTab={setActiveTab}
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
              )}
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
              WHY CHOOSE PACKYATRA - BENTO GRID GUARANTEES & PERKS
             ========================================================= */}
          <WhyChoosePackYatra />

          {/* =========================================================
              EXECUTIVE SERVICES SECTION
             ========================================================= */}
          <section id="services" style={{ padding: "5rem 24px", background: "#f8fafc" }}>
            <div className="container" style={{ maxWidth: "1280px", margin: "0 auto" }}>
              
              <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <div style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#0045e6",
                  marginBottom: "8px"
                }}>
                  Capabilities & Specialized Services
                </div>
                <h2 style={{
                  fontSize: "clamp(2rem, 3.2vw, 2.6rem)",
                  fontWeight: "800",
                  color: "#0f172a",
                  marginBottom: "12px",
                  letterSpacing: "-0.025em"
                }}>
                  Comprehensive Relocation Solutions
                </h2>
                <p style={{
                  fontSize: "15.5px",
                  color: "#475569",
                  maxWidth: "640px",
                  margin: "0 auto",
                  lineHeight: "1.6"
                }}>
                  Engineered end-to-end relocation management for household moves, vehicle carriers, corporate offices, and climate-controlled storage across 50+ cities.
                </p>

                {/* Segmented Corporate Tabs */}
                <div style={{
                  display: "inline-flex",
                  backgroundColor: "#e2e8f0",
                  padding: "4px",
                  borderRadius: "10px",
                  gap: "4px",
                  marginTop: "24px",
                  flexWrap: "wrap",
                  justifyContent: "center"
                }}>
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
                      style={{
                        padding: "8px 18px",
                        borderRadius: "8px",
                        fontSize: "13px",
                        fontWeight: "600",
                        cursor: "pointer",
                        border: "none",
                        backgroundColor: activeServiceTab === tab.id ? "#ffffff" : "transparent",
                        color: activeServiceTab === tab.id ? "#0f172a" : "#475569",
                        boxShadow: activeServiceTab === tab.id ? "0 2px 6px rgba(15, 23, 42, 0.08)" : "none",
                        transition: "all 0.15s ease"
                      }}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Service Cards Grid */}
              <div 
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
                  gap: "28px"
                }}
              >
                {filteredServices.map((service) => (
                  <ServiceCard
                    key={service.title}
                    icon={service.icon}
                    title={service.title}
                    desc={service.desc}
                    features={service.features}
                    badge={service.badge}
                    accentColor={service.accentColor}
                    onSelect={() => handleServiceSelect(service.title)}
                  />
                ))}
              </div>

              {(activeServiceTab === "all" || activeServiceTab === "commercial") && (
                <div
                  style={{
                    marginTop: "40px",
                    background: "#ffffff",
                    border: "1px solid #e2e8f0",
                    borderRadius: "12px",
                    padding: "28px 24px",
                    boxShadow: "0 2px 4px rgba(15, 23, 42, 0.03)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      alignItems: "flex-end",
                      justifyContent: "space-between",
                      gap: "16px",
                      marginBottom: "22px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: "11.5px",
                          fontWeight: "700",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          color: "#0045e6",
                          marginBottom: "4px",
                        }}
                      >
                        Vehicle Transport Fleet in Action
                      </div>
                      <h3
                        style={{
                          fontSize: "20px",
                          fontWeight: "800",
                          color: "#0f172a",
                          margin: 0,
                          letterSpacing: "-0.015em",
                        }}
                      >
                        Hydraulic Enclosed Car Carriers
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleServiceSelect("Executive Vehicle Transport Fleet")}
                      style={{
                        padding: "9px 16px",
                        borderRadius: "8px",
                        background: "#0045e6",
                        color: "#ffffff",
                        border: "none",
                        fontSize: "13px",
                        fontWeight: "700",
                        cursor: "pointer",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                      }}
                    >
                      <span>Book Car Carrier</span>
                      <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "11px" }} aria-hidden="true" />
                    </button>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                      gap: "20px",
                    }}
                  >
                    {[
                      {
                        src: "/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.23.19_AM__1__ce40d9d2.jpeg",
                        alt: "Blue hatchback loaded inside PackYatra enclosed steel car carrier container with wheel-lock ramp",
                        title: "Single-Bay Enclosed Container",
                        caption: "Weather-sealed steel container with anti-skid ramp & wheel locks",
                      },
                      {
                        src: "/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.23.19_AM_481eee46.jpeg",
                        alt: "Two cars loaded on upper and lower decks of PackYatra hydraulic double-deck car carrier",
                        title: "Double-Deck Hydraulic Carrier",
                        caption: "Multi-tier hydraulic lift platform for safe pan-India car transit",
                      },
                      {
                        src: "/assets/aistudio/WhatsApp_Image_2026-12-18_at_10.23.18_AM_8a1b70e7.jpeg",
                        alt: "SUVs secured on double-deck enclosed vehicle carrier ready for interstate dispatch",
                        title: "SUV & Sedan Interstate Fleet",
                        caption: "Heavy-duty dual-deck loading for hatchbacks, sedans & full-size SUVs",
                      },
                    ].map((photo) => (
                      <div
                        key={photo.src}
                        style={{
                          borderRadius: "10px",
                          overflow: "hidden",
                          border: "1px solid #e2e8f0",
                          background: "#f8fafc",
                          display: "flex",
                          flexDirection: "column",
                        }}
                      >
                        <div style={{ aspectRatio: "3 / 4", width: "100%", overflow: "hidden", background: "#0f172a" }}>
                          <img
                            src={photo.src}
                            alt={photo.alt}
                            loading="lazy"
                            decoding="async"
                            style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              objectPosition: "center",
                              display: "block",
                            }}
                          />
                        </div>
                        <div style={{ padding: "14px 16px" }}>
                          <div style={{ fontSize: "14px", fontWeight: "700", color: "#0f172a", marginBottom: "4px" }}>
                            {photo.title}
                          </div>
                          <div style={{ fontSize: "12.5px", color: "#475569", lineHeight: "1.45" }}>
                            {photo.caption}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Car Shifting SEO Coverage Strip — Bangalore to Entire India */}
                  <div
                    style={{
                      marginTop: "24px",
                      paddingTop: "20px",
                      borderTop: "1px solid #e2e8f0",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <div>
                        <h4
                          style={{
                            fontSize: "14.5px",
                            fontWeight: "700",
                            color: "#0f172a",
                            margin: "0 0 2px 0",
                          }}
                        >
                          Car Shifting from Bangalore to Entire India
                        </h4>
                        <p style={{ fontSize: "12.5px", color: "#475569", margin: 0 }}>
                          Doorstep enclosed hydraulic car carrier transport from Bangalore to 550+ Indian cities with zero-km transit &amp; insurance.
                        </p>
                      </div>
                      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                        <Link
                          to="/car-shifting"
                          style={{
                            fontSize: "12.5px",
                            fontWeight: "700",
                            color: "#0045e6",
                            textDecoration: "none",
                          }}
                        >
                          Car Shifting Guide →
                        </Link>
                        <Link
                          to="/car-transport"
                          style={{
                            fontSize: "12.5px",
                            fontWeight: "700",
                            color: "#0045e6",
                            textDecoration: "none",
                          }}
                        >
                          Car Carrier Charges →
                        </Link>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                      }}
                    >
                      {[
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
                      ].map((area) => (
                        <Link
                          key={area.path}
                          to={area.path}
                          style={{
                            fontSize: "12px",
                            fontWeight: "600",
                            color: "#334155",
                            background: "#f8fafc",
                            border: "1px solid #e2e8f0",
                            borderRadius: "6px",
                            padding: "5px 10px",
                            textDecoration: "none",
                          }}
                        >
                          {area.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}

            </div>
          </section>

          {/* =========================================================
              VERIFIED CLIENT REVIEWS (GOOGLE 4.9 RATING)
             ========================================================= */}
          <section id="reviews" style={{ padding: "80px 24px", background: "#ffffff", borderTop: "1px solid #e2e8f0" }}>
            <div className="container" style={{ maxWidth: "1280px", margin: "0 auto" }}>
              
              <div style={{ textAlign: "center", marginBottom: "48px" }}>
                <div style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.12em",
                  color: "#0045e6",
                  marginBottom: "8px"
                }}>
                  Client Satisfaction
                </div>
                <h2 style={{
                  fontSize: "clamp(1.8rem, 3.2vw, 2.5rem)",
                  fontWeight: "800",
                  color: "#0f172a",
                  marginBottom: "12px",
                  letterSpacing: "-0.025em"
                }}>
                  Audited Client Reviews · 4.9 Rating on Google
                </h2>
                <p style={{
                  fontSize: "15.5px",
                  color: "#475569",
                  maxWidth: "600px",
                  margin: "0 auto",
                  lineHeight: "1.6"
                }}>
                  Reflecting our uncompromising commitment to zero damage, transparent pricing, and punctual delivery.
                </p>
              </div>

              {/* Two Column Layout */}
              <div className="reviews-two-col">
                
                {/* Left Column: Rating Box */}
                <div style={{
                  background: "#f8fafc",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "36px 28px",
                  textAlign: "center",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
                    <svg viewBox="0 0 24 24" width="30" height="30" style={{ display: "block" }} aria-hidden="true">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                    <span style={{ fontSize: "18px", fontWeight: "800", color: "#0f172a" }}>Google Reviews</span>
                  </div>

                  <div style={{ fontSize: "64px", fontWeight: "800", color: "#0f172a", lineHeight: "1", letterSpacing: "-0.03em", fontFamily: "var(--py-font-display)", fontVariantNumeric: "tabular-nums" }}>
                    4.9
                  </div>
                  
                  <div aria-hidden="true" style={{ display: "flex", gap: "4px", color: "#fbc02d", fontSize: "20px", margin: "14px 0 8px" }}>
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                    <FontAwesomeIcon icon={faStar} />
                  </div>

                  <p style={{ fontSize: "13.5px", fontWeight: "700", color: "#334155", marginBottom: "2px" }}>
                    Consistently Rated Excellent
                  </p>
                  <p style={{ fontSize: "12px", color: "#475569", marginBottom: "28px" }}>
                    Over 1,250+ audited client ratings
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
                    <a 
                      href="https://www.google.com/search?q=PackYatra+Packers+and+Movers+Reviews" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      style={{
                        background: "#0045e6",
                        color: "#ffffff",
                        padding: "12px 18px",
                        borderRadius: "8px",
                        fontSize: "13.5px",
                        fontWeight: "700",
                        textDecoration: "none",
                        transition: "all 0.2s ease",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px"
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.background = "#0033aa"}
                      onMouseLeave={(e) => e.currentTarget.style.background = "#0045e6"}
                    >
                      Read All 1,250+ Reviews
                    </a>
                  </div>
                </div>

                {/* Right Column: Review Cards */}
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
                    <div
                      key={rIdx}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "12px",
                        padding: "24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between"
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                          <div style={{
                            width: "38px",
                            height: "38px",
                            borderRadius: "8px",
                            background: "#eff6ff",
                            color: "#0045e6",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "14px",
                            fontWeight: "800"
                          }}>
                            {rev.initial}
                          </div>
                          <div>
                            <div style={{ fontSize: "14.5px", fontWeight: "700", color: "#0f172a" }}>{rev.name}</div>
                            <div style={{ fontSize: "11.5px", color: "#475569" }}>{rev.role} · {rev.meta}</div>
                          </div>
                        </div>

                        <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "12px" }}>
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
              WITHIN-CITY BANGALORE 50 LOCALITIES GRID
             ========================================================= */}
          <WithinCityLocalitiesSection />

          {/* =========================================================
              INTERCITY PACKERS AND MOVERS FROM BANGALORE ROUTES GRID
             ========================================================= */}
          <IntercityRoutesSection />

          {/* =========================================================
              CONSOLIDATED PAN-INDIA TO BANGALORE CORRIDORS DIRECTORY
             ========================================================= */}
          <PanIndiaCorridorsSection defaultExpanded={false} />

        </div>
      </div>
    </div>
  );
};

// =========================================================
// SERVICE CARD COMPONENT (Executive styling with #0045e6 CTA)
// =========================================================
const ServiceCard = ({ icon, title, desc, features, badge, onSelect }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        padding: "28px 24px",
        boxShadow: isHovered 
          ? "0 14px 28px rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(0, 69, 230, 0.4)" 
          : "0 2px 4px rgba(15, 23, 42, 0.03)",
        border: isHovered ? "1px solid #0045e6" : "1px solid #e2e8f0",
        transition: "all 0.2s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        boxSizing: "border-box"
      }}
    >
      <div>
        {/* Top Icon & Unboxed Category Kicker */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
          <div style={{
            width: "44px",
            height: "44px",
            borderRadius: "8px",
            background: "#eff6ff",
            color: "#0045e6",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "19px",
            border: "1px solid #dbeafe"
          }}>
            <FontAwesomeIcon icon={icon} />
          </div>

          {badge && (
            <span style={{
              fontSize: "11px",
              fontWeight: "700",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#0045e6"
            }}>
              {badge}
            </span>
          )}
        </div>

        {/* Title and Description */}
        <h3 style={{
          fontSize: "18px",
          fontWeight: "800",
          color: "#0f172a",
          marginBottom: "8px",
          letterSpacing: "-0.015em"
        }}>
          {title}
        </h3>
        
        <p style={{
          fontSize: "13.5px",
          color: "#475569",
          lineHeight: "1.6",
          marginBottom: "18px",
          minHeight: "42px"
        }}>
          {desc}
        </p>

        <div style={{ height: "1px", backgroundColor: "#f1f5f9", margin: "14px 0", width: "100%" }} />

        {/* Features Checklist */}
        <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px 0", display: "flex", flexDirection: "column", gap: "9px" }}>
          {features.map((f, i) => (
            <li
              key={i}
              style={{
                fontSize: "13px",
                color: "#334155",
                display: "flex",
                alignItems: "flex-start",
                gap: "9px",
                fontWeight: "500",
                lineHeight: "1.4"
              }}
            >
              <div style={{
                width: "16px",
                height: "16px",
                borderRadius: "4px",
                backgroundColor: "#f0fdf4",
                border: "1px solid #bbf7d0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                marginTop: "2px"
              }}>
                <FontAwesomeIcon icon={faCheck} style={{ color: "#16a34a", fontSize: "9px" }} />
              </div>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Corporate Action Button in #0045e6 */}
      <div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          style={{
            width: "100%",
            padding: "11px 16px",
            borderRadius: "8px",
            background: "#0045e6",
            color: "#ffffff",
            border: "none",
            fontSize: "13.5px",
            fontWeight: "700",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            boxShadow: "0 4px 12px rgba(0, 69, 230, 0.22)",
            transition: "background 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = "#0033aa"}
          onMouseLeave={(e) => e.currentTarget.style.background = "#0045e6"}
        >
          <span>Calculate Shifting Cost</span>
          <FontAwesomeIcon icon={faArrowRight} style={{ fontSize: "11px" }} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};

export default HomeSelection;
