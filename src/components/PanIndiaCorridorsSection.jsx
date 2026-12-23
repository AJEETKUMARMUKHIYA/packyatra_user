import React, { startTransition, useDeferredValue, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import "../styles/IntercityRoutes.css";

const CORRIDOR_SUMMARIES = [
  { id: "hyderabad", corridorName: "Hyderabad", hubSlug: "hyderabad-to-bangalore", searchPlaceholder: "Filter Hyderabad location...", count: 50 },
  { id: "patna", corridorName: "Patna", hubSlug: "patna-to-bangalore", searchPlaceholder: "Filter Patna location...", count: 45 },
  { id: "kolkata", corridorName: "Kolkata", hubSlug: "kolkata-to-bangalore", searchPlaceholder: "Filter Kolkata location...", count: 24 },
  { id: "odisha", corridorName: "Odisha", hubSlug: "odisha-to-bangalore", searchPlaceholder: "Filter Odisha city or location...", count: 20 },
  { id: "delhi", corridorName: "Delhi", hubSlug: "delhi-to-bangalore", searchPlaceholder: "Filter Delhi district or area...", count: 142 },
  { id: "mumbai", corridorName: "Mumbai", hubSlug: "mumbai-to-bangalore", searchPlaceholder: "Filter Mumbai location...", count: 22 },
  { id: "pune", corridorName: "Pune", hubSlug: "pune-to-bangalore", searchPlaceholder: "Filter Pune location...", count: 20 },
  { id: "chennai", corridorName: "Chennai", hubSlug: "chennai-to-bangalore", searchPlaceholder: "Filter Chennai location...", count: 20 },
  { id: "goa", corridorName: "Goa", hubSlug: "goa-to-bangalore", searchPlaceholder: "Filter Goa district, taluka, or area...", count: 55 },
  { id: "gujarat", corridorName: "Gujarat", hubSlug: "gujarat-to-bangalore", searchPlaceholder: "Filter Gujarat city...", count: 18 },
  { id: "up", corridorName: "Uttar Pradesh", hubSlug: "up-to-bangalore", searchPlaceholder: "Filter UP district, city, or area...", count: 211 },
  { id: "mp", corridorName: "Madhya Pradesh", hubSlug: "mp-to-bangalore", searchPlaceholder: "Filter MP city...", count: 18 },
  { id: "bihar", corridorName: "Bihar", hubSlug: "bihar-to-bangalore", searchPlaceholder: "Filter Bihar district...", count: 38 },
  { id: "west-bengal", corridorName: "West Bengal", hubSlug: "west-bengal-to-bangalore", searchPlaceholder: "Filter West Bengal district...", count: 23 },
  { id: "maharashtra", corridorName: "Maharashtra", hubSlug: "maharashtra-to-bangalore", searchPlaceholder: "Filter Maharashtra district...", count: 36 },
  { id: "jharkhand", corridorName: "Jharkhand", hubSlug: "jharkhand-to-bangalore", searchPlaceholder: "Filter Jharkhand district or area...", count: 66 },
  { id: "kerala", corridorName: "Kerala", hubSlug: "kerala-to-bangalore", searchPlaceholder: "Filter Kerala district, city, or town...", count: 77 },
  { id: "tamil-nadu", corridorName: "Tamil Nadu", hubSlug: "tamil-nadu-to-bangalore", searchPlaceholder: "Filter Tamil Nadu district, city, or area...", count: 94 },
  { id: "telangana", corridorName: "Telangana", hubSlug: "telangana-to-bangalore", searchPlaceholder: "Filter Telangana district, city, or area...", count: 68 },
];

const TOTAL_CORRIDOR_ROUTES = CORRIDOR_SUMMARIES.reduce((sum, c) => sum + c.count, 0);

const PanIndiaCorridorsSection = ({ defaultExpanded = false }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [activeCorridorId, setActiveCorridorId] = useState(CORRIDOR_SUMMARIES[0].id);
  const [searchQuery, setSearchQuery] = useState("");
  const [corridorsData, setCorridorsData] = useState(null);
  const deferredQuery = useDeferredValue(searchQuery);

  useEffect(() => {
    if (!isExpanded || corridorsData) return;
    let active = true;
    Promise.all([
      import("../data/originToBangaloreCorridors.js"),
      import("../data/hyderabadToBangaloreRoutes.js"),
      import("../data/patnaToBangaloreRoutes.js"),
    ]).then(([corrMod, hydMod, patMod]) => {
      if (!active) return;
      const merged = [
        {
          id: "hyderabad",
          corridorName: "Hyderabad",
          hubSlug: "hyderabad-to-bangalore",
          searchPlaceholder: "Filter Hyderabad location...",
          routes: hydMod.HYDERABAD_TO_BANGALORE_ROUTES,
        },
        {
          id: "patna",
          corridorName: "Patna",
          hubSlug: "patna-to-bangalore",
          searchPlaceholder: "Filter Patna location...",
          routes: patMod.PATNA_TO_BANGALORE_ROUTES,
        },
        ...corrMod.ORIGIN_TO_BANGALORE_CORRIDORS,
      ];
      startTransition(() => {
        setCorridorsData(merged);
      });
    });
    return () => {
      active = false;
    };
  }, [isExpanded, corridorsData]);

  const activeMeta =
    CORRIDOR_SUMMARIES.find((c) => c.id === activeCorridorId) ||
    CORRIDOR_SUMMARIES[0];

  const activeCorridor = corridorsData
    ? corridorsData.find((c) => c.id === activeCorridorId) || corridorsData[0]
    : null;

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const routesToRender = activeCorridor
    ? trimmedQuery
      ? activeCorridor.routes.filter(
          (r) =>
            (r.name || r.originLocation || "").toLowerCase().includes(trimmedQuery) ||
            (r.zone || "").toLowerCase().includes(trimmedQuery) ||
            (r.pincode || "").includes(trimmedQuery)
        )
      : activeCorridor.routes
    : [];

  const handleToggleExpanded = () => {
    startTransition(() => {
      setIsExpanded((prev) => !prev);
    });
  };

  const handleSelectCorridor = (id) => {
    startTransition(() => {
      setActiveCorridorId(id);
      setSearchQuery("");
      if (!isExpanded) setIsExpanded(true);
    });
  };

  return (
    <section
      id="pan-india-corridors"
      className="intercity-routes-section"
      aria-label="Pan-India Relocation Corridors to Bangalore"
    >
      <div className="intercity-routes-container">
        <div className="intercity-routes-header-row">
          <h2 className="intercity-routes-title">
            <button
              type="button"
              className="intercity-routes-header"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="pan-india-corridors-panel"
            >
              <span>Packers and Movers from Major Indian Cities to Bangalore</span>
              <span className="intercity-routes-count">
                · {CORRIDOR_SUMMARIES.length} Corridors ({TOTAL_CORRIDOR_ROUTES} Routes)
              </span>
            </button>
          </h2>

          <div className="intercity-routes-controls">
            {isExpanded && activeMeta && (
              <div className="intercity-routes-search-wrap">
                <Search size={14} className="intercity-routes-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={activeMeta.searchPlaceholder || "Filter city or locality..."}
                  aria-label={activeMeta.searchPlaceholder || "Filter corridor location"}
                  className="intercity-routes-search"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="intercity-routes-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear corridor filter"
                  >
                    ×
                  </button>
                )}
              </div>
            )}

            <button
              type="button"
              className="intercity-routes-toggle-btn"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="pan-india-corridors-panel"
              aria-label={
                isExpanded
                  ? "Collapse Pan-India relocation corridors"
                  : "Expand Pan-India relocation corridors"
              }
            >
              {isExpanded ? "−" : "+"}
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Select origin state or city corridor"
          className="corridor-tabs-bar"
        >
          {CORRIDOR_SUMMARIES.map((corridor) => {
            const isActive = corridor.id === activeMeta?.id;
            return (
              <button
                key={corridor.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectCorridor(corridor.id)}
                className={`corridor-tab-btn${isActive ? " active" : ""}`}
              >
                {corridor.corridorName}
              </button>
            );
          })}
        </div>

        {!isExpanded && (
          <div className="intercity-featured-bar" aria-label="Popular Pan-India to Bangalore corridors">
            <span className="intercity-featured-label">Major Hubs:</span>
            {CORRIDOR_SUMMARIES.slice(0, 8).map((corridor) => (
              <Link
                key={corridor.id}
                to={`/${corridor.hubSlug || `${corridor.id}-to-bangalore`}`}
                className="intercity-featured-link"
              >
                {corridor.corridorName} to Bangalore
              </Link>
            ))}
          </div>
        )}

        {isExpanded && (
          <div id="pan-india-corridors-panel" className="intercity-routes-scrollbox">
            {!activeCorridor ? (
              <div className="intercity-routes-empty">
                Loading {activeMeta.corridorName} routes...
              </div>
            ) : routesToRender.length === 0 ? (
              <div className="intercity-routes-empty">
                No {activeCorridor.corridorName} locations matched "{searchQuery}".
                <button
                  type="button"
                  className="intercity-routes-empty-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Show all routes
                </button>
              </div>
            ) : (
              <div className="intercity-routes-grid">
                {routesToRender.map((route) => (
                  <Link
                    key={route.slug}
                    to={route.canonicalPath || `/${route.slug}`}
                    className="intercity-route-card"
                    title={route.title}
                  >
                    {route.title}
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default React.memo(PanIndiaCorridorsSection);
