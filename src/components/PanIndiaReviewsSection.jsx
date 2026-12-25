// src/components/PanIndiaReviewsSection.jsx
import React, { useMemo } from "react";
import { Star, ExternalLink, MessageSquarePlus } from "lucide-react";
import { GOOGLE_REVIEW_URL, getRegionalReviews } from "../data/panIndiaReviews";

const GoogleMark = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" style={{ display: "block", flexShrink: 0 }} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const StarRow = ({ size = 14 }) => (
  <span style={{ display: "inline-flex", alignItems: "center", gap: "2px", color: "#f59e0b" }} aria-hidden="true">
    {[0, 1, 2, 3, 4].map((idx) => (
      <Star key={idx} size={size} fill="#f59e0b" color="#f59e0b" />
    ))}
  </span>
);

const PanIndiaReviewsSection = ({
  state = "",
  city = "",
  location = "",
  pageType = "",
  regionTitle = "Across India",
}) => {
  const reviews = useMemo(
    () => getRegionalReviews({ state, city, location, pageType, limit: 4 }),
    [state, city, location, pageType]
  );

  return (
    <section
      aria-labelledby="panindia-reviews-heading"
      style={{
        background: "#f8fafc",
        borderTop: "1px solid #e2e8f0",
        padding: "56px 24px",
      }}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        <div style={{ marginBottom: "28px" }}>
          <div
            style={{
              fontSize: "12px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#0045e6",
            }}
          >
            Audited Customer Feedback
          </div>
          <h2
            id="panindia-reviews-heading"
            style={{
              fontSize: "26px",
              fontWeight: 800,
              color: "#0f172a",
              marginTop: "6px",
              marginBottom: "8px",
            }}
          >
            Verified Client Reviews ({regionTitle}) · 4.9 / 5 on Google
          </h2>
          <p style={{ fontSize: "14.5px", color: "#475569", margin: 0, maxWidth: "740px" }}>
            Rated consistently across 1,250+ household, corporate, and enclosed vehicle moves nationwide with transparent quotes and on-time delivery.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            alignItems: "stretch",
          }}
        >
          {/* Rating Summary + Write Review CTA Card */}
          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "12px",
              padding: "28px 24px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "18px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                <GoogleMark />
                <span style={{ fontSize: "17px", fontWeight: 800, color: "#0f172a" }}>Google Reviews</span>
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: "10px", marginBottom: "6px" }}>
                <span
                  style={{
                    fontSize: "48px",
                    fontWeight: 800,
                    color: "#0f172a",
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  4.9
                </span>
                <span style={{ fontSize: "15px", fontWeight: 600, color: "#475569" }}>/ 5.0</span>
              </div>

              <div style={{ marginBottom: "10px" }}>
                <StarRow size={17} />
              </div>

              <p style={{ fontSize: "13.5px", fontWeight: 700, color: "#0f172a", margin: "0 0 4px" }}>
                1,250+ Verified Pan-India Customers
              </p>
              <p style={{ fontSize: "12.5px", color: "#475569", margin: 0, lineHeight: 1.55 }}>
                Completed a home, office, or car move with PackYatra? Share your city &amp; shifting route on Google to help fellow families.
              </p>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  background: "#0045e6",
                  color: "#ffffff",
                  padding: "11px 16px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                <ExternalLink size={15} />
                <span>Read All 1,250+ Reviews</span>
              </a>

              <a
                href={GOOGLE_REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  background: "#f8fafc",
                  color: "#0f172a",
                  border: "1px solid #cbd5e1",
                  padding: "10px 16px",
                  borderRadius: "8px",
                  fontSize: "13.5px",
                  fontWeight: 700,
                  textDecoration: "none",
                }}
              >
                <MessageSquarePlus size={15} color="#0045e6" />
                <span>Write a Google Review</span>
              </a>
            </div>
          </div>

          {/* 4 Region-Matched Client Reviews */}
          {reviews.map((rev) => (
            <article
              key={rev.id}
              style={{
                background: "#ffffff",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "22px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "12px",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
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
                      fontSize: "14px",
                      fontWeight: 800,
                      flexShrink: 0,
                    }}
                  >
                    {rev.initial}
                  </div>
                  <div>
                    <div style={{ fontSize: "14.5px", fontWeight: 700, color: "#0f172a" }}>{rev.name}</div>
                    <div style={{ fontSize: "12px", color: "#475569" }}>
                      {rev.role} · {rev.routeLabel}
                    </div>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
                  <StarRow size={13} />
                  <span style={{ fontSize: "11.5px", color: "#475569", fontWeight: 600 }}>
                    · {rev.dateLabel}
                  </span>
                </div>

                <p style={{ fontSize: "13.5px", color: "#334155", lineHeight: 1.65, margin: 0 }}>
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default React.memo(PanIndiaReviewsSection);
