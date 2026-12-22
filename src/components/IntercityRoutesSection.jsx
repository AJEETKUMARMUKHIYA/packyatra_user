import React, { startTransition, useDeferredValue, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { INTERCITY_ROUTES } from "../data/intercityRoutes";
import "../styles/IntercityRoutes.css";

const IntercityRoutesSection = ({
  title = "Intercity Packers and Movers from Bangalore",
  excludeSlug = null,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  const baseRoutes = excludeSlug
    ? INTERCITY_ROUTES.filter((r) => r.slug !== excludeSlug)
    : INTERCITY_ROUTES;

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const routesToRender = trimmedQuery
    ? baseRoutes.filter(
        (r) =>
          r.destination.toLowerCase().includes(trimmedQuery) ||
          r.state.toLowerCase().includes(trimmedQuery)
      )
    : baseRoutes;

  const handleToggleExpanded = () => {
    startTransition(() => {
      setIsExpanded((prev) => !prev);
    });
  };

  return (
    <section
      id="intercity-routes"
      className="intercity-routes-section"
      aria-label="Intercity Packers and Movers from Bangalore"
    >
      <div className="intercity-routes-container">
        <div className="intercity-routes-header-row">
          <h2 className="intercity-routes-title">
            <button
              type="button"
              className="intercity-routes-header"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls="intercity-routes-list"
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
                  placeholder="Filter destination city..."
                  aria-label="Filter destination city"
                  className="intercity-routes-search"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="intercity-routes-clear-btn"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear city filter"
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
              aria-controls="intercity-routes-list"
              aria-label={isExpanded ? "Collapse route list" : "Expand route list"}
            >
              {isExpanded ? "−" : "+"}
            </button>
          </div>
        </div>

        {!isExpanded && (
          <div className="intercity-featured-bar" aria-label="Popular intercity routes">
            <span className="intercity-featured-label">Top Routes:</span>
            {baseRoutes.slice(0, 8).map((route) => (
              <Link
                key={route.slug}
                to={`/${route.slug}`}
                className="intercity-featured-link"
                title={route.title}
              >
                Bangalore to {route.destination}
              </Link>
            ))}
          </div>
        )}

        {isExpanded && (
          <div id="intercity-routes-list" className="intercity-routes-scrollbox">
            {routesToRender.length === 0 ? (
              <div className="intercity-routes-empty">
                No intercity routes matched "{searchQuery}".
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

export default React.memo(IntercityRoutesSection);
