// src/pages/ProgrammaticSeoPage.jsx
// Single database-driven template rendering Location Pages (/packers-and-movers-in-*),
// Bangalore <-> India Route Pages (*-packers-and-movers), Service Pages, and Long-Tail combinations.

import React, { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useLocation, useParams } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  ChevronDown,
  Code2,
  Copy,
  Check,
  Download,
  FileText,
  Home as HomeIcon,
  Hospital,
  Layers,
  MapPin,
  Navigation,
  Phone,
  Route as RouteIcon,
  School,
  ShieldCheck,
  ShoppingBag,
  Train,
  Truck,
  Warehouse,
} from "lucide-react";
import FixedMovingForm from "../sections/FixedMovingForm";
import Modal from "./Model";
import { applyPageSeo } from "../utils/seo";
import {
  resolveProgrammaticSeoBySlug,
  toOutputJsonFormat,
} from "../utils/programmaticSeoEngine";
import { BANGALORE_CENTER } from "../data/bangalore100kmLocalities";
import "../styles/app-styles.css";

const ProgrammaticSeoPage = ({ forcedSlug = null }) => {
  const { pathname } = useLocation();
  const params = useParams();
  const activeSlug =
    forcedSlug ||
    params.seoSlug ||
    params.routeSlug ||
    pathname.replace(/^\/+/, "");

  const payload = useMemo(
    () => resolveProgrammaticSeoBySlug(activeSlug),
    [activeSlug]
  );

  // Interactive FixedMovingForm + Modal state
  const [activeTab, setActiveTab] = useState("within");
  const [fromAddress, setFromAddress] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [shiftingDate, setShiftingDate] = useState("");
  const [selectedCity, setSelectedCity] = useState("Bangalore");
  const [error, setError] = useState("");
  const [shiftFromSuggestion, setShiftFromSuggestion] = useState([]);
  const [shiftingToSuggestion, setShiftingToSuggestion] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [fromCoords, setFromCoords] = useState(null);
  const [toCoords, setToCoords] = useState(null);
  const [distance, setDistance] = useState("15.00");

  // UI state
  const [openFaqIdx, setOpenFaqIdx] = useState(0);
  const [showJsonPanel, setShowJsonPanel] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    if (!payload) return;

    applyPageSeo({
      title: payload.seoTitle,
      description: payload.metaDescription,
      keywords: payload.keywords.join(", "),
      canonicalPath: payload.slug,
      ogType: "website",
      jsonLd: payload.schema,
    });

    // Pre-fill quote form based on page type
    const isRoute =
      payload.pageType === "bangalore-to-india" ||
      payload.pageType === "india-to-bangalore";
    if (isRoute) {
      setActiveTab("between");
      if (payload.pageType === "bangalore-to-india") {
        setFromAddress(BANGALORE_CENTER.formatted);
        setFromCoords(BANGALORE_CENTER.coords);
        setToAddress(`${payload.entity.city}, ${payload.entity.state}, India`);
        setToCoords(payload.entity.coords);
      } else {
        setFromAddress(`${payload.entity.city}, ${payload.entity.state}, India`);
        setFromCoords(payload.entity.coords);
        setToAddress(BANGALORE_CENTER.formatted);
        setToCoords(BANGALORE_CENTER.coords);
      }
      setDistance(String(payload.entity.distanceKm || 650));
    } else {
      setActiveTab("within");
      setSelectedCity("Bangalore");
      const locEntity = payload.entity.locality || payload.entity;
      setFromAddress(locEntity.formattedAddress || BANGALORE_CENTER.formatted);
      setFromCoords(locEntity.coords || BANGALORE_CENTER.coords);
      setToAddress("");
      setToCoords(null);
      setDistance(String(locEntity.distanceFromCbdKm || 14));
    }
    setError("");
    setOpenFaqIdx(0);
    window.scrollTo(0, 0);
  }, [payload]);

  if (!payload) {
    return <Navigate to="/" replace />;
  }

  const calculateDistance = (coord1, coord2) => {
    if (!coord1 || !coord2) return 0;
    const toRad = (v) => (v * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(coord2.lat - coord1.lat);
    const dLon = toRad(coord2.lon - coord1.lon);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(coord1.lat)) *
        Math.cos(toRad(coord2.lat)) *
        Math.sin(dLon / 2) ** 2;
    return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
  };

  const fetchAddressSuggestions = async (query, setSuggestions, city = "") => {
    if (!query || query.length < 2) return;
    const searchQuery =
      city && activeTab !== "between" ? `${query}, ${city}` : query;
    const url = `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
      searchQuery
    )}&limit=8&apiKey=6c4609acb64b46699389f4929be8af24`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      setSuggestions(data.features || []);
    } catch {
      setSuggestions([]);
    }
  };

  const handleCheckPrices = (overrideFrom, overrideTo) => {
    const fAddr = overrideFrom || fromAddress;
    const tAddr = overrideTo || toAddress;
    if (!fAddr) {
      setError("Please enter or select your Shifting From location.");
      return;
    }
    if (activeTab !== "same_apartment" && !tAddr) {
      setError("Please enter or select your Shifting To destination.");
      return;
    }
    setError("");
    const calcKm =
      fromCoords && toCoords
        ? Math.max(2, calculateDistance(fromCoords, toCoords)).toFixed(2)
        : distance || "15.00";
    setDistance(calcKm);
    localStorage.setItem("distance", calcKm);
    localStorage.setItem("fromAddress", fAddr);
    localStorage.setItem("toAddress", tAddr || fAddr);
    localStorage.setItem("shiftingDate", shiftingDate);
    if (fromCoords) localStorage.setItem("fromCoords", JSON.stringify(fromCoords));
    if (toCoords) localStorage.setItem("toCoords", JSON.stringify(toCoords));
    localStorage.setItem("activeTab", activeTab);
    localStorage.setItem("shiftingType", activeTab);
    setIsModalOpen(true);
  };

  const jsonOutput = useMemo(() => toOutputJsonFormat(payload), [payload]);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(jsonOutput, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      setCopiedJson(false);
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(jsonOutput, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${payload.slug.replace(/^\/+/, "") || "seo-page"}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const isRoute =
    payload.pageType === "bangalore-to-india" ||
    payload.pageType === "india-to-bangalore";
  const baseEntity = payload.entity.locality || payload.entity;
  const startingPrice = baseEntity.basePrice || baseEntity.startingPrice || 2800;
  const transitLabel =
    baseEntity.transitDays || baseEntity.avgTransitTime || "3–5 Hours";

  const localSeoCards = [
    { icon: MapPin, label: "Major Landmarks", items: payload.localSeo.landmarks },
    { icon: School, label: "Nearby Schools", items: payload.localSeo.schools },
    { icon: Building2, label: "Colleges & Campuses", items: payload.localSeo.colleges },
    { icon: Hospital, label: "Hospitals & Medical", items: payload.localSeo.hospitals },
    { icon: Train, label: "Metro Stations", items: payload.localSeo.metroStations },
    { icon: Truck, label: "Bus Stations", items: payload.localSeo.busStations },
    { icon: Navigation, label: "Railway Stations", items: payload.localSeo.railwayStations },
    { icon: Layers, label: "Tech Parks", items: payload.localSeo.techParks },
    { icon: Warehouse, label: "Industrial Zones", items: payload.localSeo.industrialZones },
    { icon: ShoppingBag, label: "Shopping Malls", items: payload.localSeo.shoppingMalls },
    { icon: RouteIcon, label: "Nearby Localities", items: payload.localSeo.nearbyLocalities },
    { icon: MapPin, label: "Nearby Cities", items: payload.localSeo.nearbyCities },
  ];

  return (
    <div style={{ background: "#f8fafc", color: "#0f172a" }}>
      {/* HERO SECTION */}
      <section
        id="programmatic-seo-hero"
        style={{
          background:
            "linear-gradient(180deg, #070d18 0%, #0c1527 55%, #070c17 100%)",
          color: "#ffffff",
          padding: "2.75rem 24px 4rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              fontSize: "13px",
              color: "#94a3b8",
              marginBottom: "22px",
            }}
          >
            {payload.breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={crumb.path}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                {idx === payload.breadcrumbs.length - 1 ? (
                  <span style={{ color: "#e2e8f0", fontWeight: 600 }}>
                    {crumb.name}
                  </span>
                ) : (
                  <Link
                    to={crumb.path}
                    style={{ color: "#93c5fd", textDecoration: "none" }}
                  >
                    {crumb.name}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </nav>

          {/* 2-Column Hero Layout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "32px",
              alignItems: "start",
            }}
          >
            {/* Left Copy */}
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(37, 99, 235, 0.16)",
                  border: "1px solid rgba(96, 165, 250, 0.35)",
                  color: "#93c5fd",
                  borderRadius: "6px",
                  padding: "6px 12px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  marginBottom: "14px",
                }}
              >
                <ShieldCheck size={14} />
                <span>
                  {isRoute
                    ? `${payload.entity.category || "Pan-India Corridor"} · ${payload.entity.state}`
                    : `${baseEntity.category || "Verified Hub"} · PIN ${baseEntity.pincode || "560001"}`}
                </span>
              </div>

              <h1
                style={{
                  fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                  color: "#ffffff",
                  marginBottom: "14px",
                }}
              >
                {payload.h1}
              </h1>

              <p
                style={{
                  fontSize: "16px",
                  lineHeight: 1.65,
                  color: "#cbd5e1",
                  marginBottom: "22px",
                  maxWidth: "620px",
                }}
              >
                {payload.metaDescription}
              </p>

              {/* Key Stats Row */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "12px",
                  marginBottom: "24px",
                }}
              >
                <div
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "11.5px", color: "#94a3b8", fontWeight: 600 }}>
                    Starting Estimate
                  </div>
                  <div
                    className="tabular-nums"
                    style={{ fontSize: "20px", fontWeight: 800, color: "#60a5fa", marginTop: "4px" }}
                  >
                    ₹{Number(startingPrice).toLocaleString("en-IN")}
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "11.5px", color: "#94a3b8", fontWeight: 600 }}>
                    Delivery Window
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff", marginTop: "4px" }}>
                    {transitLabel}
                  </div>
                </div>
                <div
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    padding: "14px",
                  }}
                >
                  <div style={{ fontSize: "11.5px", color: "#94a3b8", fontWeight: 600 }}>
                    Packing &amp; Coverage
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: 800, color: "#34d399", marginTop: "4px" }}>
                    5-Layer + GPS + GST
                  </div>
                </div>
              </div>

              {/* Action links */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "center" }}>
                <a
                  href="tel:+919071535535"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#0045e6",
                    color: "#ffffff",
                    padding: "11px 18px",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "14px",
                    textDecoration: "none",
                  }}
                >
                  <Phone size={15} />
                  <span>Call +91 90715 35535</span>
                </a>
                <button
                  type="button"
                  onClick={() => setShowJsonPanel((p) => !p)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "rgba(255,255,255,0.08)",
                    color: "#e2e8f0",
                    border: "1px solid rgba(255,255,255,0.18)",
                    padding: "10px 16px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "13.5px",
                  }}
                >
                  <Code2 size={15} />
                  <span>{showJsonPanel ? "Hide SEO JSON" : "Inspect SEO JSON"}</span>
                </button>
                <Link
                  to="/seo-architecture"
                  style={{
                    color: "#93c5fd",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    textDecoration: "underline",
                  }}
                >
                  Explore SEO Directory ({payload.wordCount} words)
                </Link>
              </div>
            </div>

            {/* Right Interactive Quote Form */}
            <div
              style={{
                background: "#ffffff",
                color: "#0f172a",
                borderRadius: "14px",
                padding: "16px",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.35)",
              }}
            >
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
                shiftFromSuggestion={shiftFromSuggestion}
                setShiftFromSuggestion={setShiftFromSuggestion}
                shiftingToSuggestion={shiftingToSuggestion}
                setShiftingToSuggestion={setShiftingToSuggestion}
                fetchAddressSuggestions={fetchAddressSuggestions}
                setFromCoords={setFromCoords}
                setToCoords={setToCoords}
                handleCheckPrices={handleCheckPrices}
                openModal={() => setIsModalOpen(true)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* COLLAPSIBLE SEO JSON INSPECTOR */}
      {showJsonPanel && (
        <section
          style={{
            background: "#0f172a",
            color: "#e2e8f0",
            padding: "28px 24px",
            borderBottom: "1px solid #334155",
          }}
        >
          <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                marginBottom: "14px",
              }}
            >
              <div>
                <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#ffffff" }}>
                  Structured Programmatic SEO JSON Output ({payload.wordCount} Words · {payload.faq.length} FAQs · 8 Schema Types)
                </h2>
                <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "4px" }}>
                  Exact payload matching seoTitle, metaDescription, slug, h1, content, faq, schema, internalLinks, nearbyLocations, keywords.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={handleCopyJson}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "#1e293b",
                    color: "#ffffff",
                    border: "1px solid #475569",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  {copiedJson ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedJson ? "Copied!" : "Copy JSON"}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadJson}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "#0045e6",
                    color: "#ffffff",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontWeight: 600,
                  }}
                >
                  <Download size={14} />
                  <span>Download .json</span>
                </button>
              </div>
            </div>
            <pre
              style={{
                background: "#020617",
                border: "1px solid #1e293b",
                borderRadius: "10px",
                padding: "16px",
                maxHeight: "380px",
                overflow: "auto",
                fontSize: "12px",
                lineHeight: 1.5,
                color: "#93c5fd",
              }}
            >
              {JSON.stringify(jsonOutput, null, 2)}
            </pre>
          </div>
        </section>
      )}

      {/* PRICING MATRIX TABLE */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "52px 24px 28px" }}>
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "28px",
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <span
              style={{
                fontSize: "12px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: "#0045e6",
              }}
            >
              Transparent Rate Card
            </span>
            <h2 style={{ fontSize: "24px", fontWeight: 800, marginTop: "6px", color: "#0f172a" }}>
              Estimated Moving Charges — {payload.h1}
            </h2>
          </div>

          <div style={{ overflowX: "auto" }}>
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontSize: "14px",
                textAlign: "left",
              }}
            >
              <thead>
                <tr style={{ background: "#f1f5f9", color: "#0f172a" }}>
                  <th style={{ padding: "12px 14px", fontWeight: 700 }}>Relocation Size / Service</th>
                  <th style={{ padding: "12px 14px", fontWeight: 700 }}>Fleet &amp; Packing Mode</th>
                  <th style={{ padding: "12px 14px", fontWeight: 700 }}>Crew Allocation</th>
                  <th style={{ padding: "12px 14px", fontWeight: 700 }}>Estimated Price Range</th>
                </tr>
              </thead>
              <tbody>
                {payload.pricingTable.map((row) => (
                  <tr key={row.moveType} style={{ borderTop: "1px solid #e2e8f0" }}>
                    <td style={{ padding: "13px 14px", fontWeight: 700, color: "#0f172a" }}>
                      {row.moveType}
                    </td>
                    <td style={{ padding: "13px 14px", color: "#475569" }}>{row.localOrTransit}</td>
                    <td style={{ padding: "13px 14px", color: "#475569" }}>{row.crew}</td>
                    <td
                      className="tabular-nums"
                      style={{ padding: "13px 14px", fontWeight: 800, color: "#0045e6" }}
                    >
                      {row.range}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* LOCAL SEO INFRASTRUCTURE MATRIX */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "24px 24px 36px" }}>
        <div style={{ marginBottom: "20px" }}>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#0045e6",
            }}
          >
            Local SEO Coverage &amp; Transit Anchors
          </span>
          <h2 style={{ fontSize: "24px", fontWeight: 800, marginTop: "6px", color: "#0f172a" }}>
            Landmarks, Transit Hubs &amp; Pincode References ({payload.localSeo.pincodeReferences.join(", ")})
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "16px",
          }}
        >
          {localSeoCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "10px",
                  padding: "18px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: "10px",
                  }}
                >
                  <Icon size={16} color="#0045e6" />
                  <span>{card.label}</span>
                </div>
                <ul style={{ margin: 0, paddingLeft: "18px", color: "#475569", fontSize: "13.5px", lineHeight: 1.65 }}>
                  {(card.items || []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* 18-SECTION EDITORIAL SEO CONTENT (1500-2500 WORDS) */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "16px 24px 48px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr)",
            gap: "24px",
          }}
        >
          {/* Quick Section Jump Bar */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "20px 24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 800, fontSize: "15px" }}>
                <FileText size={16} color="#0045e6" />
                <span>Complete Relocation Guide ({payload.wordCount} Words)</span>
              </div>
              <span style={{ fontSize: "12.5px", color: "#64748b", fontWeight: 600 }}>
                Canonical: {payload.canonicalUrl}
              </span>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {payload.sections.map((sec, idx) => (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  style={{
                    fontSize: "12.5px",
                    fontWeight: 600,
                    color: "#1e40af",
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    borderRadius: "6px",
                    padding: "5px 10px",
                    textDecoration: "none",
                  }}
                >
                  {idx + 1}. {sec.heading.split(" in ")[0].split(" from ")[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Editorial Sections */}
          <article
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "32px",
            }}
          >
            {payload.sections.map((sec, idx) => (
              <div
                key={sec.id}
                id={sec.id}
                style={{
                  paddingBottom: idx === payload.sections.length - 1 ? 0 : "26px",
                  marginBottom: idx === payload.sections.length - 1 ? 0 : "26px",
                  borderBottom:
                    idx === payload.sections.length - 1
                      ? "none"
                      : "1px solid #e2e8f0",
                }}
              >
                <h2
                  style={{
                    fontSize: "21px",
                    fontWeight: 800,
                    color: "#0f172a",
                    marginBottom: "6px",
                  }}
                >
                  {sec.heading}
                </h2>
                {sec.subheadings.map((sub) => (
                  <h3
                    key={sub}
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#0045e6",
                      marginBottom: "12px",
                    }}
                  >
                    {sub}
                  </h3>
                ))}
                {sec.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    style={{
                      fontSize: "15px",
                      lineHeight: 1.75,
                      color: "#334155",
                      marginBottom: pIdx === sec.paragraphs.length - 1 ? 0 : "12px",
                    }}
                  >
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </article>
        </div>
      </section>

      {/* 15 UNIQUE FAQs ACCORDION */}
      <section
        style={{
          background: "#ffffff",
          borderTop: "1px solid #e2e8f0",
          borderBottom: "1px solid #e2e8f0",
          padding: "56px 24px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#0045e6",
            }}
          >
            15 Verified Relocation FAQs
          </span>
          <h2 style={{ fontSize: "26px", fontWeight: 800, marginTop: "6px", marginBottom: "24px" }}>
            Frequently Asked Questions — {payload.h1}
          </h2>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {payload.faq.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    background: isOpen ? "#f8fafc" : "#ffffff",
                    border: `1px solid ${isOpen ? "#93c5fd" : "#e2e8f0"}`,
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: "100%",
                      background: "transparent",
                      border: "none",
                      padding: "16px 18px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "12px",
                      textAlign: "left",
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "#0f172a",
                    }}
                  >
                    <span>{idx + 1}. {item.q}</span>
                    <ChevronDown
                      size={18}
                      color="#0045e6"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: "0 18px 16px",
                        fontSize: "14px",
                        lineHeight: 1.7,
                        color: "#475569",
                      }}
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AUTOMATIC INTERNAL LINKS & NEARBY CORRIDORS */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "48px 24px 64px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {/* Core Services & Internal Links */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "14px" }}>
              Explore PackYatra Services
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
              {payload.internalLinks.slice(0, 11).map((linkItem) => (
                <Link
                  key={linkItem.path}
                  to={linkItem.path}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    padding: "10px 12px",
                    background: "#f8fafc",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    color: "#0f172a",
                    textDecoration: "none",
                  }}
                >
                  <span>{linkItem.label}</span>
                  <ArrowRight size={14} color="#0045e6" />
                </Link>
              ))}
            </div>
          </div>

          {/* Nearby Locations / Related Corridors */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <h3 style={{ fontSize: "18px", fontWeight: 800, marginBottom: "14px" }}>
              Nearby Localities &amp; Related Corridors
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
              {payload.nearbyLocations.map((n) => (
                <Link
                  key={n.slug}
                  to={n.slug}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "8px",
                    padding: "10px 12px",
                    background: "#eff6ff",
                    border: "1px solid #bfdbfe",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                    fontWeight: 600,
                    color: "#1e3a8a",
                    textDecoration: "none",
                  }}
                >
                  <span>{n.name}</span>
                  <ArrowRight size={14} color="#0045e6" />
                </Link>
              ))}
            </div>

            <div style={{ marginTop: "18px", paddingTop: "14px", borderTop: "1px solid #e2e8f0" }}>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#64748b", marginBottom: "8px" }}>
                TARGET SEMANTIC KEYWORDS
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {payload.keywords.map((kw) => (
                  <span
                    key={kw}
                    style={{
                      fontSize: "12px",
                      color: "#475569",
                      background: "#f1f5f9",
                      padding: "4px 8px",
                      borderRadius: "4px",
                    }}
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instant Quote Modal */}
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          closeModal={() => setIsModalOpen(false)}
          distance={distance}
          fromAddress={fromAddress}
          toAddress={toAddress}
          shiftingDate={shiftingDate}
          activeTab={activeTab}
          selectedCity={selectedCity}
        />
      )}
    </div>
  );
};

export default ProgrammaticSeoPage;
