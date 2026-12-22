import React, { startTransition, useDeferredValue, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { PATNA_TO_BANGALORE_ROUTES } from "../data/patnaToBangaloreRoutes";
import "../styles/IntercityRoutes.css";

const PatnaToBangaloreSection = ({
  title = "Packers and Movers from Patna Locations to Bangalore",
  excludeSlug = null,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  const baseRoutes = excludeSlug
    ? PATNA_TO_BANGALORE_ROUTES.filter((r) => r.slug !== excludeSlug)
    : PATNA_TO_BANGALORE_ROUTES;

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const routesToRender = trimmedQuery
    ? baseRoutes.filter(
        (r) =>
          r.originLocation.toLowerCase().includes(trimmedQuery) ||
          r.zone.toLowerCase().includes(trimmedQuery) ||
          r.pincode.includes(trimmedQuery)
      )
    : baseRoutes;

  const handleToggleExpanded = () => {
    startTransition(() => {
      setIsExpanded((prev) => !prev);
    });
  };

  return (
    <section
      id="patna-to-bangalore-routes"
      className="intercity-routes-section"
      aria-label="Packers and Movers from Patna Locations to Bangalore"
    >
      <div className="intercity-routes-container">
        <div className="intercity-routes-header-row">
          <h2 className="intercity-routes-title">
            <button
              type="button"
              className="intercity-routes-header"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="patna-to-bangalore-list"
            >
              <span>{title}</span>
              <span className="intercity-routes-count">
                · {routesToRender.length} Routes
              </span>
            </button>
          </h2>

          <div className="intercity-routes-controls">
            {isExpanded && (
              <div className="intercity-routes-search-wrap">
                <Search size={14} className="intercity-routes-search-icon" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter Patna location..."
                  aria-label="Filter Patna location"
                  className="intercity-routes-search"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="intercity-routes-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear location filter"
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
              aria-controls="patna-to-bangalore-list"
              aria-label={
                isExpanded
                  ? "Collapse Patna to Bangalore routes"
                  : "Expand Patna to Bangalore routes"
              }
            >
              {isExpanded ? "−" : "+"}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div
            id="patna-to-bangalore-list"
            className="intercity-routes-scrollbox"
          >
            {routesToRender.length === 0 ? (
              <div className="intercity-routes-empty">
                No Patna locations matched "{searchQuery}".
                <button
                  type="button"
                  className="intercity-routes-empty-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Show all locations
                </button>
              </div>
            ) : (
              <div className="intercity-routes-grid">
                {routesToRender.map((route) => (
                  <Link
                    key={route.slug}
                    to={`/${route.slug}`}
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

export default React.memo(PatnaToBangaloreSection);
