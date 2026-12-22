import React, { useState } from "react";
import { ChevronDown, ArrowRight, CheckCircle2, MapPin, Truck, ShieldCheck } from "lucide-react";

const CitySeoInsightsSection = ({
  mode = "intercity",
  locationLabel,
  destinationLabel = "Bangalore",
  subLabel = "",
  faqs = [],
  onQuoteClick,
}) => {
  const [openIndex, setOpenIndex] = useState(0);

  const trendingServices =
    mode === "within-city"
      ? [
          {
            title: `1 BHK, 2 BHK & 3 BHK House Shifting in ${locationLabel}`,
            desc: `Door-to-door apartment and villa shifting in ${locationLabel} with 5-layer packing, carpentry dismantling, and same-day delivery.`,
          },
          {
            title: `PG, Hostel & Single-Item Shifting in ${locationLabel}`,
            desc: `Budget-friendly mini-truck / Tata Ace and compact luggage shifting for IT professionals and students around ${locationLabel}.`,
          },
          {
            title: `Gated Society & Office Relocation (${locationLabel})`,
            desc: `Elevator padding, society gate-pass coordination, IT workstation packing, and GST invoices accepted for corporate reimbursement.`,
          },
        ]
      : [
          {
            title: `1 BHK, 2 BHK & 3 BHK Relocation: ${locationLabel} to ${destinationLabel}`,
            desc: `Dedicated closed-container household shifting from ${locationLabel} to ${destinationLabel} with barcoded inventory and GPS tracking.`,
          },
          {
            title: `Part-Load & Shared Truck (${locationLabel} → ${destinationLabel})`,
            desc: `Pay only for the space you use—ideal for compact flats, PG luggage, furniture parcels, and flexible budget moves.`,
          },
          {
            title: `Car, Bike & Household Combo Transport`,
            desc: `IBA-standard enclosed car carriers, wheel-locked two-wheeler transit, and full GST billing for IT & corporate employee transfers.`,
          },
        ];

  return (
    <section
      style={{
        background: "#ffffff",
        borderTop: "1px solid #e2e8f0",
        padding: "64px 24px",
      }}
      aria-label={`Popular Relocation Searches and FAQs for ${locationLabel}`}
    >
      <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "12px",
                fontWeight: "700",
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "#0045e6",
                marginBottom: "8px",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
              }}
            >
              <MapPin size={13} />
              <span>
                {mode === "within-city"
                  ? `${locationLabel} Local Relocation Guide`
                  : `${locationLabel} to ${destinationLabel} Relocation Guide`}
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)",
                fontWeight: "800",
                color: "#0f172a",
                margin: 0,
                letterSpacing: "-0.025em",
              }}
            >
              {mode === "within-city"
                ? `Popular Shifting Services & FAQs in ${locationLabel}`
                : `Trending Moving Services & FAQs: ${locationLabel} to ${destinationLabel}`}
            </h2>
            {subLabel && (
              <p
                style={{
                  fontSize: "14.5px",
                  color: "#475569",
                  marginTop: "8px",
                  marginBottom: 0,
                  maxWidth: "740px",
                  lineHeight: "1.6",
                }}
              >
                {subLabel}
              </p>
            )}
          </div>

          {onQuoteClick && (
            <button
              type="button"
              onClick={onQuoteClick}
              style={{
                background: "#0045e6",
                color: "#ffffff",
                border: "none",
                borderRadius: "8px",
                padding: "11px 18px",
                fontSize: "13.5px",
                fontWeight: "700",
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>Get Instant {locationLabel} Quote</span>
              <ArrowRight size={14} />
            </button>
          )}
        </div>

        {/* 3 Service Highlight Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "18px",
            marginBottom: faqs.length > 0 ? "36px" : "0",
          }}
        >
          {trendingServices.map((srv, idx) => (
            <div
              key={idx}
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "22px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#0045e6",
                  fontSize: "12px",
                  fontWeight: "700",
                  marginBottom: "8px",
                }}
              >
                {idx === 0 ? (
                  <Truck size={15} />
                ) : idx === 1 ? (
                  <CheckCircle2 size={15} />
                ) : (
                  <ShieldCheck size={15} />
                )}
                <span>Verified Service</span>
              </div>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: "800",
                  color: "#0f172a",
                  margin: "0 0 8px 0",
                  lineHeight: "1.35",
                }}
              >
                {srv.title}
              </h3>
              <p
                style={{
                  fontSize: "13.5px",
                  color: "#475569",
                  margin: 0,
                  lineHeight: "1.6",
                }}
              >
                {srv.desc}
              </p>
            </div>
          ))}
        </div>

        {/* City-Specific FAQ Accordion (Mirrors FAQPage JSON-LD) */}
        {faqs.length > 0 && (
          <div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "800",
                color: "#0f172a",
                margin: "0 0 16px 0",
                letterSpacing: "-0.02em",
              }}
            >
              Frequently Asked Questions — {locationLabel}
              {mode === "within-city" ? "" : ` to ${destinationLabel}`}
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={faq.q}
                    style={{
                      background: isOpen ? "#f8fafc" : "#ffffff",
                      border: `1px solid ${isOpen ? "#93c5fd" : "#e2e8f0"}`,
                      borderRadius: "10px",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        padding: "16px 18px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        textAlign: "left",
                        cursor: "pointer",
                        color: "#0f172a",
                        fontSize: "14.5px",
                        fontWeight: "700",
                      }}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={16}
                        style={{
                          flexShrink: 0,
                          color: "#0045e6",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "0 18px 16px",
                          fontSize: "13.5px",
                          color: "#475569",
                          lineHeight: "1.65",
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default React.memo(CitySeoInsightsSection);
