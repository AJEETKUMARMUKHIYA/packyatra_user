import React, { startTransition, useDeferredValue, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import "../styles/IntercityRoutes.css";

const CorridorToBangaloreSection = ({
  corridor,
  title,
  excludeSlug = null,
  defaultExpanded = true,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const [searchQuery, setSearchQuery] = useState("");
  const deferredQuery = useDeferredValue(searchQuery);

  if (!corridor) return null;

  const baseRoutes = excludeSlug
    ? corridor.routes.filter((r) => r.slug !== excludeSlug)
    : corridor.routes;

  const trimmedQuery = deferredQuery.trim().toLowerCase();
  const routesToRender = trimmedQuery
    ? baseRoutes.filter(
        (r) =>
          r.name.toLowerCase().includes(trimmedQuery) ||
          r.zone.toLowerCase().includes(trimmedQuery) ||
          r.pincode.includes(trimmedQuery)
      )
    : baseRoutes;

  const handleToggleExpanded = () => {
    startTransition(() => {
      setIsExpanded((prev) => !prev);
    });
  };

  const sectionHeading = title || corridor.sectionTitle;
  const listId = `${corridor.id}-to-bangalore-list`;

  return (
    <section
      id={`${corridor.id}-to-bangalore-routes`}
      className="intercity-routes-section"
      aria-label={sectionHeading}
    >
      <div className="intercity-routes-container">
        <div className="intercity-routes-header-row">
          <h2 className="intercity-routes-title">
            <button
              type="button"
              className="intercity-routes-header"
              onClick={handleToggleExpanded}
              aria-expanded={isExpanded}
              aria-controls={listId}
            >
              <span>{sectionHeading}</span>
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
                  placeholder={corridor.searchPlaceholder || "Filter location..."}
                  aria-label={corridor.searchPlaceholder || "Filter location"}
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
              aria-controls={listId}
              aria-label={
                isExpanded
                  ? `Collapse ${corridor.corridorName} to Bangalore routes`
                  : `Expand ${corridor.corridorName} to Bangalore routes`
              }
            >
              {isExpanded ? "−" : "+"}
            </button>
          </div>
        </div>

        {isExpanded && (
          <div id={listId} className="intercity-routes-scrollbox">
            {routesToRender.length === 0 ? (
              <div className="intercity-routes-empty">
                No {corridor.corridorName} locations matched "{searchQuery}".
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

export default React.memo(CorridorToBangaloreSection);
