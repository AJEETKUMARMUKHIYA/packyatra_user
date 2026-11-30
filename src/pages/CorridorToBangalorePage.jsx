import React, { useState, useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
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
  faCar,
  faLayerGroup,
  faMapMarkedAlt,
  faUserShield,
} from "@fortawesome/free-solid-svg-icons";
import FixedMovingForm from "../sections/FixedMovingForm";
import Modal from "./Model";
import CorridorToBangaloreSection from "../components/CorridorToBangaloreSection";
import CitySeoInsightsSection from "../components/CitySeoInsightsSection";
import {
  BANGALORE_TARGET,
  resolveCorridorOrRouteBySlug,
} from "../data/originToBangaloreCorridors";
import {
  applyPageSeo,
  buildIntercityKeywords,
  buildIntercityRouteFaqs,
  buildRouteServiceJsonLd,
} from "../utils/seo";
import "../styles/app-styles.css";

const CorridorToBangalorePage = ({
  onLoginStatusChange,
  forcedHubSlug = null,
}) => {
  const { routeSlug, locationSlug } = useParams();
  const resolved = resolveCorridorOrRouteBySlug(
    forcedHubSlug || routeSlug,
    locationSlug
  );

  const corridor = resolved?.corridor || null;
  const route = resolved?.route || null;
  const isHub = resolved?.isHub ?? true;

  const [activeTab, setActiveTab] = useState("between");
  const [fromAddress, setFromAddress] = useState(
    route ? route.formattedOrigin : ""
  );
  const [toAddress, setToAddress] = useState(BANGALORE_TARGET.formatted);
  const [shiftingDate, setShiftingDate] = useState("");
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromCoords, setFromCoords] = useState(route ? route.coords : null);
  const [toCoords, setToCoords] = useState(BANGALORE_TARGET.coords);
  const [distance, setDistance] = useState(
    route ? String(route.distanceKm) : "1000"
  );
  const [selectedPlanId, setSelectedPlanId] = useState("2bhk");
  const [carrierMode, setCarrierMode] = useState("dedicated");

  useEffect(() => {
    if (!route || !corridor) return;

    const seoOrigin = isHub
      ? corridor.corridorName
      : route.name.toLowerCase() === corridor.corridorName.toLowerCase()
      ? route.name
      : `${route.name}, ${corridor.displayOrigin}`;
    const seoTitle = `${route.title} | PackYatra`;
    const seoDescription = `Book verified packers and movers from ${seoOrigin} to Bangalore (${route.distanceKm.toLocaleString("en-IN")} km, ${route.transitDays}) starting ₹${route.basePrice.toLocaleString("en-IN")}. GPS tracking, part-load, car carrier & 5-layer packing.`;
    const canonicalPath = `/${route.slug}`;
    const routeFaqs = buildIntercityRouteFaqs({
      originName: seoOrigin,
      destinationName: "Bangalore",
      distanceKm: route.distanceKm,
      transitDays: route.transitDays,
      basePrice: route.basePrice,
      state: corridor.state,
      pincode: route.pincode || "",
    });

    applyPageSeo({
      title: seoTitle,
      description: seoDescription,
      keywords: buildIntercityKeywords({
        originName: route.name,
        destinationName: "Bangalore",
        pincode: route.pincode || "",
        corridorName: corridor.corridorName,
      }),
      canonicalPath,
      jsonLd: buildRouteServiceJsonLd({
        title: seoTitle,
        description: seoDescription,
        canonicalPath,
        originName: seoOrigin,
        originRegion: corridor.state,
        destinationName: "Bangalore",
        destinationRegion: "Karnataka",
        basePrice: route.basePrice,
        breadcrumbs: isHub
          ? [
              { name: "Home", path: "/" },
              {
                name: `${corridor.corridorName} to Bangalore`,
                path: `/${corridor.hubSlug}`,
              },
            ]
          : [
              { name: "Home", path: "/" },
              {
                name: `${corridor.corridorName} to Bangalore`,
                path: `/${corridor.hubSlug}`,
              },
              { name: route.name, path: canonicalPath },
            ],
        faqs: routeFaqs,
      }),
    });

    setActiveTab("between");
    setFromAddress(route.formattedOrigin);
    setFromCoords(route.coords);
    setToAddress(BANGALORE_TARGET.formatted);
    setToCoords(BANGALORE_TARGET.coords);
    setDistance(String(route.distanceKm));
    setError("");
    window.scrollTo(0, 0);
  }, [forcedHubSlug, routeSlug, locationSlug]);

  if (!corridor || !route) {
    return <Navigate to="/" replace />;
  }

  const originDisplay = isHub
    ? corridor.corridorName
    : route.name.toLowerCase() === corridor.corridorName.toLowerCase()
    ? route.name
    : `${route.name}, ${corridor.displayOrigin}`;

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
      city && activeTab !== "between" ? `${query}, ${city}` : query;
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
      setError("Please fill both Origin and Destination addresses.");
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
    const formattedDist = (
      computedDist > 0 ? computedDist : route.distanceKm
    ).toFixed(2);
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

  const movePlans = [
    {
      id: "1bhk",
      label: "1 BHK / Studio",
      title: "Compact Apartment Express",
      icon: faHome,
      fleet: "14 ft Closed Container",
      crew: "3 Trained Specialists",
      volume: "300 – 450 CFT",
      packingGrade: "2-Layer Corrugated + Stretch Wrap",
      highlights: [
        "Appliance & mattress waterproof protective covers",
        "Basic bed & dining table dismantling and re-setup",
        "Barcoded carton inventory with digital handoff",
      ],
    },
    {
      id: "2bhk",
      label: "2 BHK Family",
      title: "Executive Home Relocation",
      icon: faLayerGroup,
      fleet: "17 ft Weatherproof Container",
      crew: "4 Trained Specialists + Captain",
      volume: "550 – 800 CFT",
      packingGrade: "3-Layer Bubble + 5-Ply Corrugated",
      highlights: [
        "Full wardrobe, modular bed & TV wall-mount handling",
        "Dedicated fragile glassware & kitchenware cushioning",
        "Room-by-room unpacking & carton clearance at delivery",
      ],
    },
    {
      id: "3bhk",
      label: "3 BHK / Villa",
      title: "White-Glove Full Residence",
      icon: faShieldAlt,
      fleet: "22 ft Air-Ride Sealed Carrier",
      crew: "6 Specialists + Dedicated Supervisor",
      volume: "900 – 1,400+ CFT",
      packingGrade: "5-Layer Armor + Custom Corner Guards",
      highlights: [
        "Custom wooden crating for marble, glass & artwork",
        "Certified carpentry team for modular kitchens & units",
        "Comprehensive transit indemnity & priority dispatch",
      ],
    },
    {
      id: "vehicle",
      label: "Home + Car/Bike",
      title: "Combined Household & Vehicle Move",
      icon: faCar,
      fleet: "Household Container + Hydraulic Carrier",
      crew: "Dual Fleet Crew + GPS Sync",
      volume: "Home Goods + Vehicle Slot",
      packingGrade: "Scratch-Shield Wrap + Wheel-Lock Harness",
      highlights: [
        "Hydraulic ramp loading with wheel-lock safety straps",
        "Pre-pickup & delivery photo inspection report",
        "Coordinated arrival window in Bangalore, Karnataka",
      ],
    },
  ];

  const activePlan =
    movePlans.find((p) => p.id === selectedPlanId) || movePlans[1];

  const scrollToForm = () => {
    const el =
      document.querySelector(".fixed-form") ||
      document.getElementById("route-hero");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={{ background: "#f8fafc", color: "#0f172a" }}>
      {/* Hero Banner with Pre-filled Corridor Quote Form */}
      <section
        id="route-hero"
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
            {/* Left Column: Route Overview */}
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
                  to={`/${corridor.hubSlug}`}
                  style={{
                    color: isHub ? "#94a3b8" : "#93c5fd",
                    textDecoration: "none",
                    fontWeight: "600",
                  }}
                >
                  {corridor.corridorName} to Bangalore
                </Link>
                {!isHub && (
                  <>
                    <span aria-hidden="true">/</span>
                    <span style={{ color: "#ffffff", fontWeight: "600" }}>
                      {originDisplay} to Bangalore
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
                  {route.zone}
                  {route.pincode ? ` · PIN ${route.pincode}` : ""} ·{" "}
                  {corridor.highwayLabel}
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
                  Packers and Movers from{" "}
                  <span style={{ color: "#3b82f6" }}>
                    {originDisplay} to Bangalore
                  </span>
                </h1>

                <p
                  style={{
                    fontSize: "16px",
                    color: "#cbd5e1",
                    lineHeight: "1.65",
                    maxWidth: "620px",
                  }}
                >
                  Safe, insured, and GPS-tracked intercity household shifting,
                  corporate relocation, and vehicle transportation from{" "}
                  {originDisplay} ({corridor.state}) to Bangalore (Karnataka).
                  Fixed transparent pricing with multi-layer industrial packing
                  and dedicated door-to-door sealed container delivery.
                </p>
              </div>

              {/* Route Key Metrics */}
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
                    ~{route.distanceKm.toLocaleString("en-IN")} km
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Corridor Distance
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
                    {route.transitDays}
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Estimated Delivery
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
                    ₹{route.basePrice.toLocaleString("en-IN")}+
                  </div>
                  <div
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      marginTop: "4px",
                    }}
                  >
                    Starting Move Rate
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

              {/* Direct Route Highlights */}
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
                  `Direct line-haul trucks from ${originDisplay} to Bangalore`,
                  "5-ply corrugated & triple bubble wrap protection",
                  "Zero hidden unloading, toll, or stair surprises",
                  "Dedicated move coordinator & live GPS tracking",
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
              </div>
            </div>

            {/* Right Column: FixedMovingForm pre-filled for Origin -> Bangalore */}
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

      {/* Interactive Corridor Move Configurator & Transit Blueprint */}
      <section
        style={{
          padding: "68px 24px",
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
              marginBottom: "32px",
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
                Tailored Intercity Move Planner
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
                Build Your {originDisplay} to Bangalore Relocation Plan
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
                Select your home size and container preference to preview the
                exact fleet, packing protection, and {corridor.highwayLabel}{" "}
                transit roadmap.
              </p>
            </div>

            <div
              role="group"
              aria-label="Carrier transit mode"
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
                onClick={() => setCarrierMode("dedicated")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background:
                    carrierMode === "dedicated" ? "#0045e6" : "transparent",
                  color: carrierMode === "dedicated" ? "#ffffff" : "#475569",
                  transition: "all 0.15s ease",
                }}
              >
                Dedicated Direct Truck
              </button>
              <button
                type="button"
                onClick={() => setCarrierMode("shared")}
                style={{
                  padding: "8px 16px",
                  borderRadius: "6px",
                  border: "none",
                  fontSize: "13px",
                  fontWeight: "700",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  background:
                    carrierMode === "shared" ? "#0045e6" : "transparent",
                  color: carrierMode === "shared" ? "#ffffff" : "#475569",
                  transition: "all 0.15s ease",
                }}
              >
                Shared Part-Load Container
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
            {movePlans.map((plan) => {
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
                    {carrierMode === "dedicated"
                      ? "Dedicated Express"
                      : "Consolidated Saver"}
                  </span>
                  <span
                    style={{
                      fontSize: "12px",
                      color: "#94a3b8",
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    Corridor: ~{route.distanceKm.toLocaleString("en-IN")} km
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
                      Assigned Vehicle
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#ffffff",
                      }}
                    >
                      {activePlan.fleet}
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
                      Delivery Window
                    </div>
                    <div
                      style={{
                        fontSize: "13.5px",
                        fontWeight: "700",
                        color: "#4ade80",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {carrierMode === "dedicated"
                        ? route.transitDays
                        : "Flexible +1–2 Days"}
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
                onClick={scrollToForm}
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
                <span>Lock Instant Quote for {activePlan.label}</span>
                <FontAwesomeIcon
                  icon={faArrowRight}
                  style={{ fontSize: "12px" }}
                />
              </button>
            </div>

            {/* Right: Highway Transit Checkpoints */}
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
                      {originDisplay} → Bangalore Transit Checkpoints
                    </h3>
                    <p
                      style={{
                        fontSize: "12.5px",
                        color: "#64748b",
                        margin: "2px 0 0",
                      }}
                    >
                      {carrierMode === "dedicated"
                        ? "Point-to-point sealed lock transit with zero intermediate unloading"
                        : "Palletized shared container space with barcoded item segregation"}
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
                      badge: "Origin Pickup",
                      title: `${originDisplay} Doorstep Pickup & Sealing`,
                      detail: `Crew arrives in ${originDisplay}${
                        route.pincode ? ` (${route.pincode})` : ""
                      } with digital item checklist, tamper-evident container seal, and GST invoice.`,
                    },
                    {
                      badge: corridor.highwayLabel,
                      title: `GPS-Monitored Corridor (~${route.distanceKm.toLocaleString(
                        "en-IN"
                      )} km)`,
                      detail: `Express line-haul via ${corridor.waypoints} with real-time WhatsApp and customer portal tracking.`,
                    },
                    {
                      badge: "Bangalore Arrival",
                      title: "Bangalore (Karnataka) Handover & Setup",
                      detail: `Scheduled delivery within ${route.transitDays} across any Bangalore neighbourhood with room-by-room placement and furniture re-assembly.`,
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
                      100% Verified In-House Crew
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748b" }}>
                      Zero subcontracting · Comprehensive transit protection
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
                  Speak to Coordinator →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Relocation Process for This Corridor */}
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
            How PackYatra Executes {originDisplay} to Bangalore Relocations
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
                step: "01. Instant Inventory Quote",
                icon: faRoute,
                desc: `Choose your pickup address in ${originDisplay} and drop location in Bangalore to lock in a transparent itemized quote.`,
              },
              {
                step: "02. Multi-Layer Packing",
                icon: faBoxOpen,
                desc: "Trained in-house crew packs appliances, furniture, and fragile glassware using 5-ply sheets and foam cushioning.",
              },
              {
                step: "03. Sealed Container Transit",
                icon: faTruck,
                desc: `Weather-proof closed-body trucks depart ${originDisplay} with live GPS tracking all the way to Bangalore.`,
              },
              {
                step: "04. Delivery & Re-Assembly",
                icon: faShieldAlt,
                desc: `Punctual doorstep delivery within ${route.transitDays}, room-by-room placement, and furniture re-assembly.`,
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

          <div
            style={{
              marginTop: "32px",
              display: "flex",
              justifyContent: "flex-start",
            }}
          >
            <button
              type="button"
              onClick={scrollToForm}
              style={{
                background: "#0045e6",
                color: "#ffffff",
                border: "none",
                padding: "12px 22px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: "700",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>Calculate Your {originDisplay} to Bangalore Price</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                style={{ fontSize: "12px" }}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Trending City Keywords & Corridor-Specific FAQs */}
      <CitySeoInsightsSection
        mode="intercity"
        locationLabel={originDisplay}
        destinationLabel="Bangalore"
        subLabel={`Serving ${originDisplay}${route.pincode ? ` (PIN ${route.pincode})` : ""} along ${corridor.highwayLabel} via ${corridor.waypoints} — with dedicated containers, shared part-load moves, and car/bike carriers.`}
        faqs={buildIntercityRouteFaqs({
          originName: originDisplay,
          destinationName: "Bangalore",
          distanceKm: route.distanceKm,
          transitDays: route.transitDays,
          basePrice: route.basePrice,
          state: corridor.state,
          pincode: route.pincode || "",
        })}
        onQuoteClick={scrollToForm}
      />

      {/* Other Routes Grid for This Corridor */}
      <CorridorToBangaloreSection
        corridor={corridor}
        title={`Other ${corridor.corridorName} Locations to Bangalore Routes`}
        excludeSlug={isHub ? null : route.slug}
      />
    </div>
  );
};

export default CorridorToBangalorePage;
