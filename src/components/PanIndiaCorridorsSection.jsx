import React, { startTransition, useDeferredValue, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { ORIGIN_TO_BANGALORE_CORRIDORS } from "../data/originToBangaloreCorridors.js";
import { HYDERABAD_TO_BANGALORE_ROUTES } from "../data/hyderabadToBangaloreRoutes.js";
import { PATNA_TO_BANGALORE_ROUTES } from "../data/patnaToBangaloreRoutes.js";
import "../styles/IntercityRoutes.css";

const ALL_CORRIDORS = [
  {
    id: "hyderabad",
    corridorName: "Hyderabad",
    searchPlaceholder: "Filter Hyderabad location...",
    routes: HYDERABAD_TO_BANGALORE_ROUTES,
  },
  {
    id: "patna",
    corridorName: "Patna",
    searchPlaceholder: "Filter Patna location...",
    routes: PATNA_TO_BANGALORE_ROUTES,
  },
  ...ORIGIN_TO_BANGALORE_CORRIDORS,
];

const TOTAL_CORRIDOR_ROUTES = ALL_CORRIDORS.reduce(
  (sum, c) => sum + c.routes.length,
  0
);

const PanIndiaCorridorsSection = ({ defaultExpanded = false }) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [activeCorridorId, setActiveCorridorId] = useState(
    ALL_CORRIDORS[0]?.id || "hyderabad"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  const activeCorridor =
    ALL_CORRIDORS.find((c) => c.id === activeCorridorId) ||
    ALL_CORRIDORS[0];

  const totalRoutes = TOTAL_CORRIDOR_ROUTES;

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
                · {ALL_CORRIDORS.length} Corridors ({totalRoutes} Routes)
              </span>
            </button>
          </h2>

          <div className="intercity-routes-controls">
            {isExpanded && activeCorridor && (
              <div className="intercity-routes-search-wrap">
                <Search size={14} className="intercity-routes-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={activeCorridor.searchPlaceholder || "Filter city or locality..."}
                  aria-label={activeCorridor.searchPlaceholder || "Filter corridor location"}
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
          {ALL_CORRIDORS.map((corridor) => {
            const isActive = corridor.id === activeCorridor?.id;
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
            {ALL_CORRIDORS.slice(0, 8).map((corridor) => (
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

        {isExpanded && activeCorridor && (
          <div id="pan-india-corridors-panel" className="intercity-routes-scrollbox">
            {routesToRender.length === 0 ? (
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
