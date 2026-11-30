import React, { useState, useEffect } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faShieldAlt,
  faTruck,
  faBoxOpen,
  faRoute,
  faArrowRight,
  faPhoneAlt,
  faHome,
  faBuilding,
  faLayerGroup,
  faMapMarkedAlt,
  faUserShield,
  faExchangeAlt,
} from "@fortawesome/free-solid-svg-icons";
import FixedMovingForm from "../sections/FixedMovingForm";
import Modal from "./Model";
import WithinCityLocalitiesSection from "../components/WithinCityLocalitiesSection";
import CitySeoInsightsSection from "../components/CitySeoInsightsSection";
import {
  BANGALORE_CITY_CENTER,
  WITHIN_CITY_LOCALITIES,
  findLocalityBySlug,
} from "../data/withinCityLocalities";
import {
  applyPageSeo,
  buildRouteServiceJsonLd,
  buildWithinCityFaqs,
  buildWithinCityKeywords,
} from "../utils/seo";
import "../styles/app-styles.css";
import "../styles/WithinCity.css";

const WithinCityPage = ({ onLoginStatusChange }) => {
  const { localitySlug } = useParams();
  const activeLocality = localitySlug
    ? findLocalityBySlug(localitySlug)
    : null;

  const defaultPickup = activeLocality || WITHIN_CITY_LOCALITIES[0];
  const defaultDrop =
    WITHIN_CITY_LOCALITIES.find(
      (l) => l.name === defaultPickup.nearbyCorridors?.[0]
    ) || WITHIN_CITY_LOCALITIES[1];

  const [activeTab, setActiveTab] = useState("within");
  const [fromAddress, setFromAddress] = useState(
    activeLocality ? activeLocality.formattedAddress : ""
  );
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromCoords, setFromCoords] = useState(
    activeLocality ? activeLocality.coords : null
  );
  const [toCoords, setToCoords] = useState(null);
  const [distance, setDistance] = useState("12.00");

  // Quick Locality Pair Builder State
  const [pairOriginSlug, setPairOriginSlug] = useState(defaultPickup.slug);
  const [pairDestSlug, setPairDestSlug] = useState(defaultDrop.slug);

  // Planner State
  const [selectedPlanId, setSelectedPlanId] = useState("2bhk");
  const [shiftMode, setShiftMode] = useState("cross-locality");

  useEffect(() => {
    if (localitySlug && !activeLocality) return;

    const localityFaqs = buildWithinCityFaqs(activeLocality);

    if (activeLocality) {
      const seoTitle = `Packers and Movers in ${activeLocality.name}, Bangalore | PackYatra`;
      const seoDescription = `Hire packers and movers in ${activeLocality.name} (${activeLocality.pincode}), ${activeLocality.zone}. Same-day house, PG & flat shifting from ₹${activeLocality.startingPrice.toLocaleString("en-IN")} with PackYatra.`;
      const canonicalPath = `/within-city/${activeLocality.slug}`;

      applyPageSeo({
        title: seoTitle,
        description: seoDescription,
        keywords: buildWithinCityKeywords(activeLocality),
        canonicalPath,
        jsonLd: buildRouteServiceJsonLd({
          title: seoTitle,
          description: seoDescription,
          canonicalPath,
          originName: activeLocality.name,
          originRegion: "Bengaluru, Karnataka",
          destinationName: "Bengaluru",
          destinationRegion: "Karnataka",
          basePrice: activeLocality.startingPrice,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Within-City Bangalore", path: "/within-city" },
            { name: activeLocality.name, path: canonicalPath },
          ],
          faqs: localityFaqs,
        }),
      });

      setFromAddress(activeLocality.formattedAddress);
      setFromCoords(activeLocality.coords);
      setPairOriginSlug(activeLocality.slug);
      const suggestedDrop =
        WITHIN_CITY_LOCALITIES.find(
          (l) => l.name === activeLocality.nearbyCorridors?.[0]
        ) || WITHIN_CITY_LOCALITIES[0];
      setPairDestSlug(suggestedDrop.slug);
    } else {
      const seoTitle =
        "Within-City Packers and Movers in Bangalore (50 Areas) | PackYatra";
      const seoDescription =
        "Compare within-city packers and movers across 50 Bangalore localities from ₹2,700. Same-day 3–5 hour home, PG, flat & office shifting by PackYatra.";
      const canonicalPath = "/within-city";

      applyPageSeo({
        title: seoTitle,
        description: seoDescription,
        keywords: buildWithinCityKeywords(null),
        canonicalPath,
        jsonLd: buildRouteServiceJsonLd({
          title: seoTitle,
          description: seoDescription,
          canonicalPath,
          originName: "Bengaluru",
          originRegion: "Karnataka",
          destinationName: "Bengaluru",
          destinationRegion: "Karnataka",
          basePrice: 2700,
          breadcrumbs: [
            { name: "Home", path: "/" },
            { name: "Within-City Bangalore", path: canonicalPath },
          ],
          faqs: localityFaqs,
        }),
      });

      setFromAddress("");
      setFromCoords(null);
    }

    setActiveTab("within");
    setSelectedCity("Bangalore");
    setToAddress("");
    setToCoords(null);
    setError("");
    window.scrollTo(0, 0);
  }, [localitySlug, activeLocality]);

  if (localitySlug && !activeLocality) {
    return <Navigate to="/within-city" replace />;
  }

  const calculateDistance = (coord1, coord2) => {
    if (!coord1 || !coord2) return 0;
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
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

  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (query.length < 2) return;
    const searchQuery =
      city && activeTab !== "between" ? `${query}, ${city}` : `${query}, Bangalore`;
    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      searchQuery
    )}&limit=8&apiKey=6c4609acb64b46699389f4929be8af24`;

    try {
      const res = await fetch(url);
      const data = await res.json();
      setSuggestions(data.features || []);
    } catch (err) {
      console.error("Error fetching addresses:", err);
    }
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleCheckPrices = (
    overrideFrom,
    overrideTo,
    overridePickupFlat,
    overrideDropFlat
  ) => {
    if (activeTab === "same_apartment") {
      const baseAddr = overrideFrom || fromAddress;
      if (!baseAddr || !fromCoords) {
        setError(
          "Please select the Apartment / Society from verified suggestions."
        );
        return;
      }
      setError("");
      const pFlat =
        overridePickupFlat || localStorage.getItem("pickupFlat") || "";
      const dFlat =
        overrideDropFlat || localStorage.getItem("dropFlat") || "";
      const dist = "1.00";
      setDistance(dist);
      localStorage.setItem("distance", dist);
      localStorage.setItem("fromAddress", baseAddr);
      localStorage.setItem("toAddress", overrideTo || toAddress || baseAddr);
      localStorage.setItem("pickupFlat", pFlat);
      localStorage.setItem("dropFlat", dFlat);
      localStorage.setItem("shiftingDate", shiftingDate);
      localStorage.setItem("fromCoords", JSON.stringify(fromCoords));
      localStorage.setItem("toCoords", JSON.stringify(toCoords || fromCoords));
      localStorage.setItem("activeTab", "within");
      localStorage.setItem("shiftingType", "same_apartment");
      openModal();
      return;
    }

    if (!fromAddress || !toAddress) {
      setError("Please fill both Pickup and Drop locality addresses.");
      return;
    }
    if (!fromCoords) {
      setError(
        "Please select 'Origin' address from the verified suggestions list."
      );
      return;
    }
    if (!toCoords) {
      setError(
        "Please select 'Destination' address from the verified suggestions list."
      );
      return;
    }

    setError("");
    const computedDist = calculateDistance(fromCoords, toCoords);
    const formattedDist = (computedDist > 0 ? computedDist : 8).toFixed(2);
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

  const pairOrigin =
    WITHIN_CITY_LOCALITIES.find((l) => l.slug === pairOriginSlug) ||
    WITHIN_CITY_LOCALITIES[0];
  const pairDest =
    WITHIN_CITY_LOCALITIES.find((l) => l.slug === pairDestSlug) ||
    WITHIN_CITY_LOCALITIES[1];

  const straightKm = calculateDistance(pairOrigin.coords, pairDest.coords);
  const estimatedRoadKm =
    pairOrigin.slug === pairDest.slug
      ? 2.5
      : Math.max(3, Math.round(straightKm * 1.25 * 10) / 10);

  const handleApplyLocalityPair = (openQuoteImmediately = false) => {
    setActiveTab("within");
    setSelectedCity("Bangalore");
    setFromAddress(pairOrigin.formattedAddress);
    setFromCoords(pairOrigin.coords);
    setToAddress(pairDest.formattedAddress);
    setToCoords(pairDest.coords);
    setError("");

    const distStr = estimatedRoadKm.toFixed(2);
    setDistance(distStr);

    if (openQuoteImmediately) {
      localStorage.setItem("distance", distStr);
      localStorage.setItem("fromAddress", pairOrigin.formattedAddress);
      localStorage.setItem("toAddress", pairDest.formattedAddress);
      localStorage.setItem("shiftingDate", shiftingDate);
      localStorage.setItem("fromCoords", JSON.stringify(pairOrigin.coords));
      localStorage.setItem("toCoords", JSON.stringify(pairDest.coords));
      localStorage.setItem("activeTab", "within");
      localStorage.setItem("shiftingType", "within");
      localStorage.removeItem("pickupFlat");
      localStorage.removeItem("dropFlat");
      localStorage.removeItem("pickupUnit");
      localStorage.removeItem("destUnit");
      openModal();
    } else {
      const heroEl = document.getElementById("within-city-hero");
      if (heroEl) heroEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSwapPair = () => {
    setPairOriginSlug(pairDestSlug);
    setPairDestSlug(pairOriginSlug);
  };

  const localMovePlans = [
    {
      id: "1rk",
      label: "1 RK / Studio",
      title: "Fast-Track Studio & PG Relocation",
      icon: faBoxOpen,
      fleet: "Tata Ace / 8 ft Closed Mini Truck",
      crew: "2 Trained Movers",
      volume: "150 – 250 CFT",
      packingGrade: "2-Layer Stretch & Carton Pack",
      estWindow: "2 – 3 Hours",
      highlights: [
        "Ideal for single-room apartments, PGs, and tech hostels",
        "Mattress, study desk, and microwave protective wrapping",
        "Direct point-to-point intra-city handover with zero stops",
      ],
    },
    {
      id: "1bhk",
      label: "1 BHK Flat",
      title: "Compact Apartment Local Shift",
      icon: faHome,
      fleet: "Bolero Pickup / 10 ft Closed Carrier",
      crew: "3 Trained Specialists",
      volume: "300 – 450 CFT",
      packingGrade: "Corrugated Sheets + Bubble Cushioning",
      estWindow: "3 – 4 Hours",
      highlights: [
        "Queen bed & wardrobe dismantling and re-assembly included",
        "Appliance sleeves for refrigerator, washing machine & TV",
        "Service-lift coordination for gated Bengaluru societies",
      ],
    },
    {
      id: "2bhk",
      label: "2 BHK Family",
      title: "Same-Day Executive Home Shift",
      icon: faLayerGroup,
      fleet: "14 ft Weatherproof Container",
      crew: "4 Specialists + Move Captain",
      volume: "550 – 800 CFT",
      packingGrade: "3-Layer Bubble + 5-Ply Corrugated",
      estWindow: "4 – 6 Hours",
      highlights: [
        "Dedicated crockery crates and wardrobe hanging cartons",
        "Complete sofa, modular bed, and dining setup at drop",
        "Zero-mess carton unwrapping and packaging retrieval",
      ],
    },
    {
      id: "3bhk",
      label: "3 BHK / Villa",
      title: "White-Glove Residence & Office Move",
      icon: faBuilding,
      fleet: "17 ft Closed Container + Crew Van",
      crew: "6 Specialists + Site Supervisor",
      volume: "900 – 1,400+ CFT",
      packingGrade: "5-Layer Armor + Edge Guards",
      estWindow: "5 – 8 Hours",
      highlights: [
        "Dedicated carpentry team for modular units & wall mounts",
        "Heavy marble, glass top, and upright appliance rigging",
        "Priority society gate clearance & insured transit cover",
      ],
    },
  ];

  const activePlan =
    localMovePlans.find((p) => p.id === selectedPlanId) || localMovePlans[2];

  const scrollToForm = () => {
    const el =
      document.querySelector(".fixed-form") ||
      document.getElementById("within-city-hero");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const heroTitleLocation = activeLocality
    ? `${activeLocality.name}, Bangalore`
    : "Across All 50+ Bangalore Localities";

  return (
    <div style={{ background: "#f8fafc", color: "#0f172a" }}>
      {/* Hero Banner with Pre-filled Intra-City Form */}
      <section
        id="within-city-hero"
        style={{
          background:
            "linear-gradient(180deg, #070d18 0%, #0c1527 55%, #070c17 100%)",
          color: "#ffffff",
          padding: "3.5rem 24px 4.5rem",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            pointerEvents: "none",
          }}
        />

        <div
          className="container"
          style={{
            position: "relative",
            zIndex: 1,
            maxWidth: "1280px",
            margin: "0 auto",
          }}
        >
          <div className="hero-grid-container">
            {/* Left Column: Within-City Overview */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "24px",
                width: "100%",
              }}
            >
              <nav
                aria-label="Breadcrumb"
                style={{
                  fontSize: "12.5px",
                  color: "#94a3b8",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  flexWrap: "wrap",
                }}
              >
                <Link
                  to="/"
                  style={{
                    color: "#93c5fd",
                    textDecoration: "none",
                    fontWeight: "600",
                  }}
                >
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link
                  to="/within-city"
                  style={{
                    color: activeLocality ? "#93c5fd" : "#ffffff",
                    textDecoration: "none",
                    fontWeight: "600",
                  }}
                >
                  Within-City Bangalore
                </Link>
                {activeLocality && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span style={{ color: "#ffffff", fontWeight: "600" }}>
                      {activeLocality.name} ({activeLocality.pincode})
                    </span>
                  </>
                )}
              </nav>

              <div>
                <div
                  style={{
                    fontSize: "12px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.12em",
                    color: "#60a5fa",
                    marginBottom: "10px",
                  }}
                >
                  {activeLocality
                    ? `${activeLocality.zone} · PIN ${activeLocality.pincode}`
                    : "Bengaluru Metropolitan Intra-City Operations"}
                </div>

                <h1
                  style={{
                    fontSize: "clamp(2rem, 3.8vw, 3.2rem)",
                    fontWeight: "800",
                    lineHeight: "1.14",
                    color: "#ffffff",
                    marginBottom: "16px",
                    letterSpacing: "-0.025em",
                    textWrap: "balance",
                  }}
                >
                  Within-City Packers and Movers{" "}
                  <span style={{ color: "#3b82f6" }}>{heroTitleLocation}</span>
                </h1>

                <p
                  style={{
                    fontSize: "16px",
                    color: "#cbd5e1",
                    lineHeight: "1.65",
                    maxWidth: "630px",
                  }}
                >
                  {activeLocality
                    ? `Same-day household shifting, gated society moves, and office relocations in ${activeLocality.name} (${activeLocality.pincode}). Dispatched directly from our ${activeLocality.dispatchHub} with GPS-tracked closed containers and verified in-house crews.`
                    : "Same-day house shifting, apartment-to-apartment relocation, and office moves across 50 major Bangalore neighbourhoods—from Electronic City and Whitefield to Malleshwaram, Hebbal, and Devanahalli."}
                </p>
              </div>

              {/* Within-City Key Metrics */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
                  gap: "14px",
                  paddingTop: "20px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    padding: "14px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#ffffff",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {activeLocality
                      ? activeLocality.avgTransitTime
                      : "Same-Day"}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Door-to-Door Window
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    padding: "14px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#38bdf8",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ₹
                    {(activeLocality
                      ? activeLocality.startingPrice
                      : 2700
                    ).toLocaleString("en-IN")}
                    +
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Starting Local Rate
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    padding: "14px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#ffffff",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    50 Localities
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    All 6 Bangalore Zones
                  </div>
                </div>

                <div
                  style={{
                    background: "rgba(255, 255, 255, 0.04)",
                    padding: "14px 16px",
                    borderRadius: "10px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: "800",
                      color: "#4ade80",
                    }}
                  >
                    100% Insured
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Zero-Damage SLA
                  </div>
                </div>
              </div>

              {/* Locality Operational Highlights */}
              <div
                style={{
                  background: "rgba(15, 23, 42, 0.65)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "12px",
                  padding: "20px 22px",
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                  gap: "12px 20px",
                }}
              >
                {[
                  activeLocality
                    ? `Dispatched from ${activeLocality.dispatchHub}`
                    : "6 regional dispatch yards across North, South, East & West Bengaluru",
                  activeLocality
                    ? `Specialized for: ${activeLocality.propertyMix}`
                    : "High-rise service-lift slots & gated society NOC compliance",
                  "Closed-body weatherproof containers (8 ft to 17 ft)",
                  "Zero hidden floor-carry, night-halt, or society charges",
                ].map((point, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      fontSize: "13.5px",
                      color: "#e2e8f0",
                    }}
                  >
                    <FontAwesomeIcon
                      icon={faCheck}
                      style={{
                        color: "#38bdf8",
                        marginTop: "3px",
                        flexShrink: 0,
                      }}
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Nearby Corridors Quick Links if viewing a specific locality */}
              {activeLocality && activeLocality.nearbyCorridors?.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                    fontSize: "13px",
                    color: "#94a3b8",
                  }}
                >
                  <span style={{ fontWeight: "700", color: "#cbd5e1" }}>
                    Connected Corridors:
                  </span>
                  {activeLocality.nearbyCorridors.map((name) => {
                    const match = WITHIN_CITY_LOCALITIES.find(
                      (l) => l.name === name
                    );
                    if (!match) return null;
                    return (
                      <Link
                        key={match.slug}
                        to={`/within-city/${match.slug}`}
                        style={{
                          color: "#93c5fd",
                          textDecoration: "none",
                          fontWeight: "600",
                          padding: "4px 10px",
                          borderRadius: "6px",
                          background: "rgba(255, 255, 255, 0.06)",
                          border: "1px solid rgba(255, 255, 255, 0.12)",
                        }}
                      >
                        {match.name}
                      </Link>
                    );
                  })}
                </div>
              )}

              <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                <a
                  href="tel:+919071535535"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "11px 18px",
                    borderRadius: "8px",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.18)",
                    color: "#ffffff",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    textDecoration: "none",
                  }}
                >
                  <FontAwesomeIcon icon={faPhoneAlt} />
                  <span>Call +91 90715 35535</span>
                </a>

                {activeLocality ? (
                  <Link
                    to="/within-city"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "11px 18px",
                      borderRadius: "8px",
                      background: "transparent",
                      border: "1px solid rgba(148, 163, 184, 0.35)",
                      color: "#cbd5e1",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      textDecoration: "none",
                    }}
                  >
                    <span>View All 50 Bangalore Localities</span>
                  </Link>
                ) : (
                  <Link
                    to="/"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "11px 18px",
                      borderRadius: "8px",
                      background: "transparent",
                      border: "1px solid rgba(148, 163, 184, 0.35)",
                      color: "#cbd5e1",
                      fontSize: "13.5px",
                      fontWeight: "600",
                      textDecoration: "none",
                    }}
                  >
                    <span>Back to Main Home Page</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Right Column: FixedMovingForm in Intra-City Mode */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                width: "100%",
              }}
            >
              {!isModalOpen && (
                <FixedMovingForm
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
          </div>
        </div>
      </section>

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

      {/* Quick Bangalore Locality-to-Locality Route Calculator */}
      <section
        style={{
          padding: "44px 24px",
          background: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div
            style={{
              background: "#f8fafc",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px 26px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "18px",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "11.5px",
                    fontWeight: "700",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#0045e6",
                    marginBottom: "4px",
                  }}
                >
                  Instant Intra-City Corridor Pairing
                </div>
                <h2
                  style={{
                    fontSize: "20px",
                    fontWeight: "800",
                    color: "#0f172a",
                    margin: 0,
                  }}
                >
                  Select Your Bangalore Pickup &amp; Drop Locality
                </h2>
              </div>

              <div
                style={{
                  fontSize: "13px",
                  color: "#475569",
                  fontWeight: "600",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                Estimated Corridor:{" "}
                <strong style={{ color: "#0f172a" }}>
                  ~{estimatedRoadKm} km
                </strong>{" "}
                ·{" "}
                <strong style={{ color: "#0045e6" }}>
                  {pairOrigin.slug === pairDest.slug
                    ? "1–2 Hours (Same Locality)"
                    : estimatedRoadKm <= 12
                    ? "2–4 Hours"
                    : "4–6 Hours"}
                </strong>
              </div>
            </div>

            <div className="within-city-pair-grid">
              <div>
                <label
                  htmlFor="pair-origin-select"
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: "#475569",
                    marginBottom: "6px",
                  }}
                >
                  Pickup Locality (From)
                </label>
                <select
                  id="pair-origin-select"
                  value={pairOriginSlug}
                  onChange={(e) => setPairOriginSlug(e.target.value)}
                  className="within-city-select"
                >
                  {WITHIN_CITY_LOCALITIES.map((loc) => (
                    <option key={loc.slug} value={loc.slug}>
                      {loc.name} ({loc.pincode} · {loc.zone})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pair-dest-select"
                  style={{
                    display: "block",
                    fontSize: "12px",
                    fontWeight: "700",
                    color: "#475569",
                    marginBottom: "6px",
                  }}
                >
                  Drop Locality (To)
                </label>
                <select
                  id="pair-dest-select"
                  value={pairDestSlug}
                  onChange={(e) => setPairDestSlug(e.target.value)}
                  className="within-city-select"
                >
                  {WITHIN_CITY_LOCALITIES.map((loc) => (
                    <option key={loc.slug} value={loc.slug}>
                      {loc.name} ({loc.pincode} · {loc.zone})
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={handleSwapPair}
                  title="Swap pickup and drop localities"
                  style={{
                    padding: "11px 14px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#334155",
                    fontSize: "13px",
                    fontWeight: "700",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <FontAwesomeIcon icon={faExchangeAlt} />
                  <span>Swap</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleApplyLocalityPair(true)}
                  style={{
                    padding: "11px 20px",
                    borderRadius: "8px",
                    border: "none",
                    background: "#0045e6",
                    color: "#ffffff",
                    fontSize: "13.5px",
                    fontWeight: "700",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>Get Instant Quote</span>
                  <FontAwesomeIcon
                    icon={faArrowRight}
                    style={{ fontSize: "12px" }}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Bengaluru Home Size & Fleet Configurator */}
      <section
        style={{
          padding: "64px 24px",
          background: "#ffffff",
          borderBottom: "1px solid #e2e8f0",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: "700",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  color: "#0045e6",
                  marginBottom: "8px",
                }}
              >
                Bengaluru Intra-City Move Planner
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)",
                  fontWeight: "800",
                  color: "#0f172a",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                Choose Your Home Size &amp; Local Shift Mode
              </h2>
              <p
                style={{
                  fontSize: "15px",
                  color: "#64748b",
                  maxWidth: "660px",
                  lineHeight: "1.6",
                  margin: 0,
                }}
              >
                Compare closed-container truck sizes, crew strength, and society
                handling protocols for cross-locality or within-society moves.
              </p>
            </div>

            <div
              role="group"
              aria-label="Local move mode"
              style={{
                display: "inline-flex",
                background: "#f1f5f9",
                padding: "4px",
                borderRadius: "8px",
                border: "1px solid #e2e8f0",
                gap: "4px",
              }}
            >
              <button
                type="button"
                onClick={() => setShiftMode("cross-locality")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background:
                    shiftMode === "cross-locality" ? "#0045e6" : "transparent",
                  color: shiftMode === "cross-locality" ? "#ffffff" : "#475569",
                  transition: "all 0.15s ease",
                }}
              >
                Cross-Locality Bangalore
              </button>
              <button
                type="button"
                onClick={() => setShiftMode("same-society")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background:
                    shiftMode === "same-society" ? "#0045e6" : "transparent",
                  color: shiftMode === "same-society" ? "#ffffff" : "#475569",
                  transition: "all 0.15s ease",
                }}
              >
                Same Society / Tower Move
              </button>
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "12px",
              marginBottom: "24px",
            }}
          >
            {localMovePlans.map((plan) => {
              const isSelected = plan.id === selectedPlanId;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setSelectedPlanId(plan.id)}
                  style={{
                    textAlign: "left",
                    padding: "16px 18px",
                    borderRadius: "12px",
                    border: isSelected
                      ? "2px solid #0045e6"
                      : "1px solid #e2e8f0",
                    background: isSelected ? "#eff6ff" : "#f8fafc",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    transition: "all 0.15s ease",
                  }}
                >
                  <div
                    style={{
                      width: "42px",
                      height: "42px",
                      borderRadius: "8px",
                      background: isSelected ? "#0045e6" : "#ffffff",
                      color: isSelected ? "#ffffff" : "#0045e6",
                      border: isSelected ? "none" : "1px solid #e2e8f0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "16px",
                      flexShrink: 0,
                    }}
                  >
                    <FontAwesomeIcon icon={plan.icon} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "800",
                        color: isSelected ? "#0045e6" : "#0f172a",
                      }}
                    >
                      {plan.label}
                    </div>
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#64748b",
                        marginTop: "2px",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {plan.volume}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
              alignItems: "stretch",
            }}
          >
            {/* Left Blueprint */}
            <div
              style={{
                background: "#090e1a",
                color: "#ffffff",
                borderRadius: "12px",
                padding: "28px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                border: "1px solid #1e293b",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    flexWrap: "wrap",
                    marginBottom: "18px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11.5px",
                      fontWeight: "700",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#38bdf8",
                    }}
                  >
                    {activePlan.label} ·{" "}
                    {shiftMode === "cross-locality"
                      ? "Same-Day Dedicated Truck"
                      : "Within-Society Trolley & Crew"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    ETA: {activePlan.estWindow}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: "800",
                    color: "#ffffff",
                    marginBottom: "18px",
                  }}
                >
                  {activePlan.title}
                </h3>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "12px",
                    marginBottom: "22px",
                  }}
                >
                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginBottom: "4px",
                      }}
                    >
                      {shiftMode === "cross-locality"
                        ? "Assigned Vehicle"
                        : "Handling Equipment"}
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#ffffff",
                      }}
                    >
                      {shiftMode === "cross-locality"
                        ? activePlan.fleet
                        : "Heavy-Duty Trolleys & Furniture Dollies"}
                    </div>
                  </div>

                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginBottom: "4px",
                      }}
                    >
                      Handling Crew
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#ffffff",
                      }}
                    >
                      {activePlan.crew}
                    </div>
                  </div>

                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginBottom: "4px",
                      }}
                    >
                      Protection Standard
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#38bdf8",
                      }}
                    >
                      {activePlan.packingGrade}
                    </div>
                  </div>

                  <div
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      borderRadius: "8px",
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#94a3b8",
                        marginBottom: "4px",
                      }}
                    >
                      Completion Window
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#4ade80",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {shiftMode === "cross-locality"
                        ? activePlan.estWindow
                        : "2 – 3 Hours"}
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    marginBottom: "24px",
                  }}
                >
                  {activePlan.highlights.map((item, idx) => (
                    <div
                      key={idx}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "13.5px",
                        color: "#cbd5e1",
                      }}
                    >
                      <FontAwesomeIcon
                        icon={faCheck}
                        style={{
                          color: "#38bdf8",
                          marginTop: "3px",
                          flexShrink: 0,
                        }}
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveTab(
                    shiftMode === "same-society" ? "same_apartment" : "within"
                  );
                  scrollToForm();
                }}
                style={{
                  width: "100%",
                  background: "#0045e6",
                  color: "#ffffff",
                  border: "none",
                  borderRadius: "8px",
                  padding: "13px 18px",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                }}
              >
                <span>Get Local Quote for {activePlan.label}</span>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  style={{ fontSize: "12px" }}
                />
              </button>
            </div>

            {/* Right: Bengaluru Society & Traffic Protocol */}
            <div
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "28px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "20px",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "18px",
                  }}
                >
                  <div
                    style={{
                      width: "38px",
                      height: "38px",
                      borderRadius: "8px",
                      background: "#eff6ff",
                      color: "#0045e6",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <FontAwesomeIcon icon={faMapMarkedAlt} />
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: "17px",
                        fontWeight: "800",
                        color: "#0f172a",
                        margin: 0,
                      }}
                    >
                      Bengaluru Intra-City Execution Protocol
                    </h3>
                    <p
                      style={{
                        fontSize: "12.5px",
                        color: "#64748b",
                        margin: "2px 0 0",
                      }}
                    >
                      Engineered for Outer Ring Road, ITPL, CBD &amp; gated
                      apartments
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {[
                    {
                      badge: "Society Compliance",
                      title: "MyGate / NoBrokerHood Gate Pass Ready",
                      detail:
                        "We provide driver Aadhaar, vehicle RC, and uniformed crew IDs ahead of your society's service-lift window.",
                    },
                    {
                      badge: "Peak-Hour Routing",
                      title: "Timed Dispatch Around ORR & Silk Board",
                      detail:
                        "Morning 8:30 AM and off-peak corridor scheduling keeps same-day local moves strictly on time.",
                    },
                    {
                      badge: "Complete Setup",
                      title: "Unpacking, Re-Assembly & Carton Clearance",
                      detail:
                        "Furniture is re-leveled in your new rooms and used corrugated sheets are cleared before sign-off.",
                    },
                  ].map((checkpoint, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "10px",
                        padding: "14px 16px",
                      }}
                    >
                      <div
                        style={{
                          fontSize: "11px",
                          fontWeight: "700",
                          textTransform: "uppercase",
                          letterSpacing: "0.06em",
                          color: "#0045e6",
                          marginBottom: "4px",
                        }}
                      >
                        0{idx + 1} · {checkpoint.badge}
                      </div>
                      <div
                        style={{
                          fontSize: "14px",
                          fontWeight: "700",
                          color: "#0f172a",
                          marginBottom: "4px",
                        }}
                      >
                        {checkpoint.title}
                      </div>
                      <div
                        style={{
                          fontSize: "13px",
                          color: "#475569",
                          lineHeight: "1.5",
                        }}
                      >
                        {checkpoint.detail}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "12px",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <FontAwesomeIcon
                    icon={faUserShield}
                    style={{ color: "#059669", fontSize: "18px" }}
                  />
                  <div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: "700",
                        color: "#0f172a",
                      }}
                    >
                      100% Verified In-House Bangalore Crew
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>
                      Zero subcontracting · Fixed GST invoice
                    </div>
                  </div>
                </div>
                <a
                  href="tel:+919071535535"
                  style={{
                    fontSize: "12.5px",
                    fontWeight: "700",
                    color: "#0045e6",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                  }}
                >
                  Call Dispatch Desk →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Within-City Relocation Process */}
      <section style={{ padding: "64px 24px", background: "#f8fafc" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <h2
            style={{
              fontSize: "clamp(1.55rem, 2.6vw, 2.05rem)",
              fontWeight: "800",
              color: "#0f172a",
              marginBottom: "28px",
              letterSpacing: "-0.02em",
            }}
          >
            How PackYatra Executes Within-City Bangalore Shifts
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px",
            }}
          >
            {[
              {
                step: "01. Verified Locality Quote",
                icon: faRoute,
                desc: "Select your Bangalore pickup and drop neighbourhoods to generate an instant, itemized price breakdown.",
              },
              {
                step: "02. Multi-Layer Home Packing",
                icon: faBoxOpen,
                desc: "Crew arrives on schedule with corrugated rolls, bubble wrap, wardrobe cartons, and appliance sleeves.",
              },
              {
                step: "03. Closed-Container Transit",
                icon: faTruck,
                desc: "Dedicated weatherproof container transports your goods directly across Bangalore with live GPS tracking.",
              },
              {
                step: "04. Same-Day Setup & Sign-Off",
                icon: faShieldAlt,
                desc: "Room-by-room placement, bed & furniture re-assembly, and final zero-damage walkthrough.",
              },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "24px 22px",
                }}
              >
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "8px",
                    background: "#eff6ff",
                    color: "#0045e6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "14px",
                  }}
                >
                  <FontAwesomeIcon icon={item.icon} />
                </div>
                <h3
                  style={{
                    fontSize: "16px",
                    fontWeight: "700",
                    color: "#0f172a",
                    marginBottom: "8px",
                  }}
                >
                  {item.step}
                </h3>
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#475569",
                    lineHeight: "1.6",
                    margin: 0,
                  }}
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Local Keywords & Locality-Specific FAQs */}
      <CitySeoInsightsSection
        mode="within-city"
        locationLabel={activeLocality ? activeLocality.name : "Bangalore"}
        subLabel={
          activeLocality
            ? `Covering ${activeLocality.propertyMix} across PIN ${activeLocality.pincode} (${activeLocality.zone}) with same-day dispatch from ${activeLocality.dispatchHub}.`
            : "Same-day local house shifting, PG & hostel luggage transport, mini-truck / Tata Ace moves, and corporate GST-billed relocations across 50 Bangalore localities."
        }
        faqs={buildWithinCityFaqs(activeLocality)}
        onQuoteClick={scrollToForm}
      />

      {/* Complete 50-Locality Bangalore Directory */}
      <WithinCityLocalitiesSection
        title={
          activeLocality
            ? `Other Within-City Bangalore Localities Near ${activeLocality.name}`
            : "All 50 Within-City Bangalore Localities We Serve"
        }
        excludeSlug={activeLocality ? activeLocality.slug : null}
      />
    </div>
  );
};

export default WithinCityPage;
