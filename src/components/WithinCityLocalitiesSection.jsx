import React, { startTransition, useDeferredValue, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { WITHIN_CITY_LOCALITIES } from "../data/withinCityLocalities";
import "../styles/IntercityRoutes.css";

const WithinCityLocalitiesSection = ({
  title = "Within-City Packers and Movers in Bangalore",
  excludeSlug = null,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  const baseLocalities = excludeSlug
    ? WITHIN_CITY_LOCALITIES.filter((loc) => loc.slug !== excludeSlug)
    : WITHIN_CITY_LOCALITIES;

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const localitiesToRender = trimmedQuery
    ? baseLocalities.filter(
        (loc) =>
          loc.name.toLowerCase().includes(trimmedQuery) ||
          loc.zone.toLowerCase().includes(trimmedQuery) ||
          loc.pincode.includes(trimmedQuery)
      )
    : baseLocalities;

  const handleToggleExpanded = () => {
    startTransition(() => {
      setIsExpanded((prev) => !prev);
    });
  };

  return (
    <section
      id="within-city-localities"
      className="intercity-routes-section"
      aria-label="Within-City Packers and Movers in Bangalore"
    >
      <div className="intercity-routes-container">
        <div className="intercity-routes-header-row">
          <h2 className="intercity-routes-title">
            <button
              type="button"
              className="intercity-routes-header"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="within-city-localities-list"
            >
              <span>{title}</span>
              <span className="intercity-routes-count">
                · {localitiesToRender.length} Localities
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
                  placeholder="Filter locality..."
                  aria-label="Filter locality"
                  className="intercity-routes-search"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="intercity-routes-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear locality filter"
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
              aria-controls="within-city-localities-list"
              aria-label={
                isExpanded ? "Collapse locality list" : "Expand locality list"
              }
            >
              {isExpanded ? "−" : "+"}
            </button>
          </div>
        </div>

        {!isExpanded && (
          <div className="intercity-featured-bar" aria-label="Popular Bangalore localities">
            <span className="intercity-featured-label">Top Hubs:</span>
            <Link to="/within-city" className="intercity-featured-link">
              All Bangalore Localities
            </Link>
            {baseLocalities.slice(0, 8).map((loc) => (
              <Link
                key={loc.slug}
                to={`/within-city/${loc.slug}`}
                className="intercity-featured-link"
                title={loc.title}
              >
                {loc.name}
              </Link>
            ))}
          </div>
        )}

        {isExpanded && (
          <div
            id="within-city-localities-list"
            className="intercity-routes-scrollbox"
          >
            {localitiesToRender.length === 0 ? (
              <div className="intercity-routes-empty">
                No within-city localities matched "{searchQuery}".
                <button
                  type="button"
                  className="intercity-routes-empty-btn"
                  onClick={() => setSearchQuery("")}
                >
                  Show all localities
                </button>
              </div>
            ) : (
              <div className="intercity-routes-grid">
                {localitiesToRender.map((loc) => (
                  <Link
                    key={loc.slug}
                    to={`/within-city/${loc.slug}`}
                    className="intercity-route-card"
                    title={loc.title}
                  >
                    {loc.title}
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

export default React.memo(WithinCityLocalitiesSection);
