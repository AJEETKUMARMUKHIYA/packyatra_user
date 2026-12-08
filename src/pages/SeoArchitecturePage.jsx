// src/pages/SeoArchitecturePage.jsx
// Interactive Programmatic SEO Architecture Explorer, JSON Payload Generator & Dynamic Sitemap Console

import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  Globe,
  Layers,
  MapPin,
  Route as RouteIcon,
  Search,
  Truck,
} from "lucide-react";
import {
  BANGALORE_100KM_CATEGORIES,
  BANGALORE_100KM_LOCALITIES,
  BANGALORE_100KM_ZONES,
} from "../data/bangalore100kmLocalities";
import { INDIA_CITIES_CATALOG } from "../data/indiaCitiesCatalog";
import { SERVICE_PAGES_CATALOG } from "../data/servicePagesCatalog";
import {
  PROGRAMMATIC_STATS,
  resolveProgrammaticSeoBySlug,
  toOutputJsonFormat,
} from "../utils/programmaticSeoEngine";
import {
  generateBlogSitemapXml,
  generateLocationsSitemapXml,
  generateMasterSitemapXml,
  generateRoutesSitemapXml,
  generateServicesSitemapXml,
  getSitemapSummary,
} from "../utils/sitemapGenerator";
import { usePageSeo } from "../utils/seo";

const SeoArchitecturePage = () => {
  usePageSeo(
    {
      title: "Programmatic SEO Architecture & Sitemap Console | PackYatra",
      description:
        "Explore 780+ Bangalore 100km locality pages, 1,300+ Bangalore-India routes, structured JSON payloads, and XML sitemaps for PackYatra.",
      canonicalPath: "/seo-architecture",
      noIndex: true,
    },
    []
  );

  const [activeMode, setActiveMode] = useState("locations");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState("All Zones");
  const [categoryFilter, setCategoryFilter] = useState("All Types");
  const [routeDirection, setRouteDirection] = useState("bangalore-to-india");
  const [selectedSlug, setSelectedSlug] = useState(
    "packers-and-movers-in-electronic-city"
  );
  const [activeSitemapTab, setActiveSitemapTab] = useState("master-sitemap.xml");
  const [copiedKey, setCopiedKey] = useState("");

  const filteredLocalities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BANGALORE_100KM_LOCALITIES.filter((loc) => {
      if (zoneFilter !== "All Zones" && loc.zone !== zoneFilter) return false;
      if (categoryFilter !== "All Types" && loc.category !== categoryFilter)
        return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.pincode.includes(q) ||
        loc.district.toLowerCase().includes(q) ||
        loc.taluk.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, zoneFilter, categoryFilter]);

  const filteredCities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return INDIA_CITIES_CATALOG.filter((c) => {
      if (!q) return true;
      return (
        c.city.toLowerCase().includes(q) ||
        c.state.toLowerCase().includes(q) ||
        c.pincode.includes(q) ||
        c.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery]);

  const selectedPayload = useMemo(
    () => resolveProgrammaticSeoBySlug(selectedSlug),
    [selectedSlug]
  );

  const selectedJson = useMemo(
    () => toOutputJsonFormat(selectedPayload),
    [selectedPayload]
  );

  const sitemapSummary = useMemo(() => getSitemapSummary(), []);

  const sitemapXml = useMemo(() => {
    switch (activeSitemapTab) {
      case "sitemap-locations.xml":
        return generateLocationsSitemapXml();
      case "sitemap-routes.xml":
        return generateRoutesSitemapXml();
      case "sitemap-services.xml":
        return generateServicesSitemapXml();
      case "sitemap-blog.xml":
        return generateBlogSitemapXml();
      default:
        return generateMasterSitemapXml();
    }
  }, [activeSitemapTab]);

  const copyText = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {
      setCopiedKey("");
    }
  };

  const downloadFile = (filename, content, mime = "application/json") => {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ background: "#f8fafc", color: "#0f172a", minHeight: "100vh" }}>
      {/* Header Banner */}
      <section
        style={{
          background:
            "linear-gradient(180deg, #070d18 0%, #0c1527 60%, #070c17 100%)",
          color: "#ffffff",
          padding: "3rem 24px",
        }}
      >
        <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "#93c5fd",
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "10px",
            }}
          >
            <Globe size={14} />
            <span>PackYatra Programmatic SEO Engine</span>
          </div>

          <h1
            style={{
              fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
              fontWeight: 800,
              marginBottom: "10px",
            }}
          >
            Pan-India &amp; Bangalore 100 KM SEO Architecture
          </h1>
          <p style={{ color: "#cbd5e1", maxWidth: "780px", fontSize: "15px", lineHeight: 1.6 }}>
            Database-driven programmatic SEO system generating unique 1,500–2,500 word pages,
            15 FAQs, 8 Schema.org entities, internal linking graphs, and dynamic XML sitemaps.
          </p>

          {/* Stats Strip */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: "12px",
              marginTop: "24px",
            }}
          >
            {[
              {
                label: "Bangalore 100KM Localities",
                val: `${PROGRAMMATIC_STATS.bangaloreLocalitiesCount}+`,
              },
              {
                label: "India ↔ Bangalore Routes",
                val: `${PROGRAMMATIC_STATS.bidirectionalRoutePagesCount}+`,
              },
              {
                label: "Service & Combo Pages",
                val: `${PROGRAMMATIC_STATS.serviceLocationCombinationsCount.toLocaleString("en-IN")}+`,
              },
              {
                label: "Dynamic XML Sitemaps",
                val: "5 Files",
              },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "10px",
                  padding: "14px 16px",
                }}
              >
                <div style={{ fontSize: "12px", color: "#94a3b8" }}>{s.label}</div>
                <div
                  className="tabular-nums"
                  style={{ fontSize: "22px", fontWeight: 800, color: "#60a5fa", marginTop: "4px" }}
                >
                  {s.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Console */}
      <section style={{ maxWidth: "1280px", margin: "0 auto", padding: "32px 24px" }}>
        {/* Mode Switcher & Search */}
        <div
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "16px",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {[
                { id: "locations", label: `Bangalore 100KM (${BANGALORE_100KM_LOCALITIES.length})`, icon: MapPin },
                { id: "routes", label: `Bangalore ↔ India (${INDIA_CITIES_CATALOG.length * 2})`, icon: RouteIcon },
                { id: "services", label: `Services (${SERVICE_PAGES_CATALOG.length})`, icon: Truck },
                { id: "sitemaps", label: "XML Sitemaps (5)", icon: FileCode2 },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveMode(tab.id)}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "7px",
                      padding: "9px 14px",
                      borderRadius: "8px",
                      border: active ? "1px solid #0045e6" : "1px solid #cbd5e1",
                      background: active ? "#0045e6" : "#ffffff",
                      color: active ? "#ffffff" : "#0f172a",
                      fontWeight: 700,
                      fontSize: "13.5px",
                    }}
                  >
                    <Icon size={15} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {activeMode !== "sitemaps" && (
              <div style={{ position: "relative", minWidth: "260px", flex: "0 1 320px" }}>
                <Search
                  size={15}
                  color="#64748b"
                  style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)" }}
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search locality, city, state or pincode..."
                  style={{
                    width: "100%",
                    padding: "9px 12px 9px 36px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                    fontSize: "13.5px",
                  }}
                />
              </div>
            )}
          </div>

          {/* Sub-filters */}
          {activeMode === "locations" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
              <select
                value={zoneFilter}
                onChange={(e) => setZoneFilter(e.target.value)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "13px",
                  background: "#f8fafc",
                }}
              >
                {BANGALORE_100KM_ZONES.map((z) => (
                  <option key={z} value={z}>{z}</option>
                ))}
              </select>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                style={{
                  padding: "8px 12px",
                  borderRadius: "8px",
                  border: "1px solid #cbd5e1",
                  fontSize: "13px",
                  background: "#f8fafc",
                }}
              >
                {BANGALORE_100KM_CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
              <span style={{ alignSelf: "center", fontSize: "13px", color: "#64748b", fontWeight: 600 }}>
                Showing {filteredLocalities.length} localities
              </span>
            </div>
          )}

          {activeMode === "routes" && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
              <button
                type="button"
                onClick={() => setRouteDirection("bangalore-to-india")}
                style={{
                  padding: "7px 12px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  background: routeDirection === "bangalore-to-india" ? "#eff6ff" : "#fff",
                  color: routeDirection === "bangalore-to-india" ? "#0045e6" : "#334155",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                Bangalore → India ({filteredCities.length})
              </button>
              <button
                type="button"
                onClick={() => setRouteDirection("india-to-bangalore")}
                style={{
                  padding: "7px 12px",
                  borderRadius: "6px",
                  border: "1px solid #cbd5e1",
                  background: routeDirection === "india-to-bangalore" ? "#eff6ff" : "#fff",
                  color: routeDirection === "india-to-bangalore" ? "#0045e6" : "#334155",
                  fontWeight: 700,
                  fontSize: "13px",
                }}
              >
                India → Bangalore ({filteredCities.length})
              </button>
            </div>
          )}
        </div>

        {/* Sitemaps View */}
        {activeMode === "sitemaps" ? (
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "8px",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "16px",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {[
                  { id: "master-sitemap.xml", label: "master-sitemap.xml" },
                  { id: "sitemap-locations.xml", label: `sitemap-locations.xml (${sitemapSummary.locationsCount})` },
                  { id: "sitemap-routes.xml", label: `sitemap-routes.xml (${sitemapSummary.routesCount})` },
                  { id: "sitemap-services.xml", label: `sitemap-services.xml (${sitemapSummary.servicesCount})` },
                  { id: "sitemap-blog.xml", label: `sitemap-blog.xml (${sitemapSummary.blogCount})` },
                ].map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveSitemapTab(st.id)}
                    style={{
                      padding: "8px 12px",
                      borderRadius: "6px",
                      border: activeSitemapTab === st.id ? "1px solid #0045e6" : "1px solid #cbd5e1",
                      background: activeSitemapTab === st.id ? "#eff6ff" : "#ffffff",
                      color: activeSitemapTab === st.id ? "#0045e6" : "#334155",
                      fontWeight: 700,
                      fontSize: "12.5px",
                    }}
                  >
                    {st.label}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => copyText("xml", sitemapXml)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    fontWeight: 600,
                    fontSize: "13px",
                  }}
                >
                  {copiedKey === "xml" ? <Check size={14} /> : <Copy size={14} />}
                  <span>{copiedKey === "xml" ? "Copied" : "Copy XML"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadFile(activeSitemapTab, sitemapXml, "application/xml")}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "6px",
                    border: "none",
                    background: "#0045e6",
                    color: "#ffffff",
                    fontWeight: 600,
                    fontSize: "13px",
                  }}
                >
                  <Download size={14} />
                  <span>Download {activeSitemapTab}</span>
                </button>
              </div>
            </div>

            <pre
              style={{
                background: "#0f172a",
                color: "#93c5fd",
                padding: "16px",
                borderRadius: "10px",
                maxHeight: "480px",
                overflow: "auto",
                fontSize: "12px",
                lineHeight: 1.5,
              }}
            >
              {sitemapXml.slice(0, 24000)}
              {sitemapXml.length > 24000 ? "\n<!-- Preview truncated in browser; click Download for full XML -->" : ""}
            </pre>
          </div>
        ) : (
          /* Two-Column Catalog + Live JSON Inspector */
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "24px",
              alignItems: "start",
            }}
          >
            {/* Left Directory List */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "18px",
                maxHeight: "680px",
                overflowY: "auto",
              }}
            >
              {activeMode === "locations" &&
                filteredLocalities.slice(0, 120).map((loc) => {
                  const isSel = selectedSlug === loc.seoSlug;
                  return (
                    <div
                      key={loc.seoSlug}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        marginBottom: "6px",
                        background: isSel ? "#eff6ff" : "#f8fafc",
                        border: isSel ? "1px solid #93c5fd" : "1px solid #e2e8f0",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(loc.seoSlug)}
                        style={{
                          background: "transparent",
                          border: "none",
                          textAlign: "left",
                          padding: 0,
                          flex: 1,
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: "13.5px", color: "#0f172a" }}>
                          {loc.name} ({loc.pincode})
                        </div>
                        <div style={{ fontSize: "12px", color: "#64748b" }}>
                          {loc.category} · {loc.taluk}, {loc.district} · {loc.distanceFromCbdKm} km
                        </div>
                      </button>
                      <Link
                        to={`/${loc.seoSlug}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#0045e6",
                          textDecoration: "none",
                        }}
                      >
                        <span>Open</span>
                        <ExternalLink size={12} />
                      </Link>
                    </div>
                  );
                })}

              {activeMode === "routes" &&
                filteredCities.slice(0, 120).map((city) => {
                  const targetSlug =
                    routeDirection === "bangalore-to-india"
                      ? city.bangaloreToCitySlug
                      : city.cityToBangaloreSlug;
                  const label =
                    routeDirection === "bangalore-to-india"
                      ? `Bangalore → ${city.city}`
                      : `${city.city} → Bangalore`;
                  const isSel = selectedSlug === targetSlug;
                  return (
                    <div
                      key={targetSlug}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        padding: "10px 12px",
                        borderRadius: "8px",
                        marginBottom: "6px",
                        background: isSel ? "#eff6ff" : "#f8fafc",
                        border: isSel ? "1px solid #93c5fd" : "1px solid #e2e8f0",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(targetSlug)}
                        style={{
                          background: "transparent",
                          border: "none",
                          textAlign: "left",
                          padding: 0,
                          flex: 1,
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: "13.5px", color: "#0f172a" }}>
                          {label}
                        </div>
                        <div style={{ fontSize: "12px", color: "#64748b" }}>
                          {city.state} · {city.category} ({city.tier}) · {city.distanceKm} km · ₹{city.basePrice.toLocaleString("en-IN")}
                        </div>
                      </button>
                      <Link
                        to={`/${targetSlug}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#0045e6",
                          textDecoration: "none",
                        }}
                      >
                        <span>Open</span>
                        <ExternalLink size={12} />
                      </Link>
                    </div>
                  );
                })}

              {activeMode === "services" &&
                SERVICE_PAGES_CATALOG.map((srv) => {
                  const isSel = selectedSlug === srv.slug;
                  return (
                    <div
                      key={srv.slug}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: "10px",
                        padding: "12px",
                        borderRadius: "8px",
                        marginBottom: "8px",
                        background: isSel ? "#eff6ff" : "#f8fafc",
                        border: isSel ? "1px solid #93c5fd" : "1px solid #e2e8f0",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedSlug(srv.slug)}
                        style={{
                          background: "transparent",
                          border: "none",
                          textAlign: "left",
                          padding: 0,
                          flex: 1,
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: "14px", color: "#0f172a" }}>
                          {srv.name}
                        </div>
                        <div style={{ fontSize: "12px", color: "#64748b" }}>
                          /{srv.slug} · Starting ₹{srv.startingPrice.toLocaleString("en-IN")}
                        </div>
                      </button>
                      <Link
                        to={`/${srv.slug}`}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                          fontSize: "12px",
                          fontWeight: 700,
                          color: "#0045e6",
                          textDecoration: "none",
                        }}
                      >
                        <span>Open</span>
                        <ExternalLink size={12} />
                      </Link>
                    </div>
                  );
                })}
            </div>

            {/* Right Live JSON Payload Preview */}
            {selectedPayload && selectedJson && (
              <div
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "12px",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                    gap: "10px",
                    marginBottom: "14px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        fontSize: "12px",
                        fontWeight: 700,
                        color: "#0045e6",
                      }}
                    >
                      <Code2 size={14} />
                      <span>LIVE SEO PAYLOAD</span>
                    </div>
                    <h2 style={{ fontSize: "17px", fontWeight: 800, marginTop: "4px" }}>
                      {selectedPayload.seoTitle}
                    </h2>
                    <div style={{ fontSize: "12.5px", color: "#64748b", marginTop: "4px" }}>
                      Words: <strong>{selectedPayload.wordCount}</strong> · FAQs:{" "}
                      <strong>{selectedPayload.faq.length}</strong> · Schemas:{" "}
                      <strong>{selectedPayload.schema["@graph"].length}</strong>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "8px" }}>
                    <button
                      type="button"
                      onClick={() =>
                        copyText("json", JSON.stringify(selectedJson, null, 2))
                      }
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "7px 12px",
                        borderRadius: "6px",
                        border: "1px solid #cbd5e1",
                        background: "#ffffff",
                        fontSize: "12.5px",
                        fontWeight: 600,
                      }}
                    >
                      {copiedKey === "json" ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedKey === "json" ? "Copied" : "Copy JSON"}</span>
                    </button>
                    <Link
                      to={selectedPayload.slug}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "5px",
                        padding: "7px 12px",
                        borderRadius: "6px",
                        background: "#0045e6",
                        color: "#ffffff",
                        fontSize: "12.5px",
                        fontWeight: 600,
                        textDecoration: "none",
                      }}
                    >
                      <span>View Live Page</span>
                      <ExternalLink size={13} />
                    </Link>
                  </div>
                </div>

                <pre
                  style={{
                    background: "#0f172a",
                    color: "#93c5fd",
                    padding: "14px",
                    borderRadius: "10px",
                    maxHeight: "540px",
                    overflow: "auto",
                    fontSize: "12px",
                    lineHeight: 1.5,
                  }}
                >
                  {JSON.stringify(selectedJson, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
};

export default SeoArchitecturePage;
