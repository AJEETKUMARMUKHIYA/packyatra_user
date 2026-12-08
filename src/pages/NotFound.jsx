import React from "react";
import { Link, useLocation } from "react-router-dom";
import { usePageSeo } from "../utils/seo";

const NotFound = () => {
  const location = useLocation();

  usePageSeo(
    {
      title: "Page Not Found | PackYatra",
      description:
        "The page or relocation route you requested could not be found. Browse PackYatra services, within-city localities, or request a moving quote.",
      canonicalPath: location.pathname || "/",
      noIndex: true,
    },
    [location.pathname]
  );

  return (
    <section
      style={{
        minHeight: "65vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 20px",
        background: "#f8fafc",
        color: "#0f172a",
      }}
    >
      <div
        style={{
          maxWidth: "620px",
          width: "100%",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "16px",
          padding: "40px 32px",
          textAlign: "center",
          boxShadow: "0 12px 30px rgba(15, 23, 42, 0.06)",
        }}
      >
        <div
          style={{
            fontSize: "0.85rem",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "#1d4ed8",
            marginBottom: "10px",
          }}
        >
          404 · Route Not Found
        </div>
        <h1
          style={{
            fontSize: "2rem",
            fontWeight: 800,
            margin: "0 0 12px",
            color: "#0f172a",
          }}
        >
          We couldn&apos;t find that moving page
        </h1>
        <p
          style={{
            fontSize: "1rem",
            lineHeight: 1.6,
            color: "#475569",
            margin: "0 0 28px",
          }}
        >
          The requested URL may have moved or is unavailable. Explore our Bangalore
          within-city movers, intercity corridors, or calculate an instant quote below.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "12px",
            justifyContent: "center",
          }}
        >
          <Link
            to="/"
            style={{
              background: "#0b5cff",
              color: "#ffffff",
              padding: "12px 22px",
              borderRadius: "10px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Go to Homepage
          </Link>
          <Link
            to="/within-city"
            style={{
              background: "#eff6ff",
              color: "#1e40af",
              padding: "12px 22px",
              borderRadius: "10px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Within-City Bangalore
          </Link>
          <Link
            to="/sitemap"
            style={{
              background: "#f1f5f9",
              color: "#0f172a",
              padding: "12px 22px",
              borderRadius: "10px",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            Browse All Routes
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
