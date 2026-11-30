import React from "react";

/**
 * Official PackYatra Corporate Wordmark
 *
 * Clean typographic brand mark without emblem/icon graphic:
 * - Bold Corporate Wordmark: "PACK" in executive navy/white + "YATRA" in royal cobalt
 * - Precision accent wedge in amber gold
 * - Optional high-tracking sub-brand: "RELOCATIONS & LOGISTICS"
 */
const PackYatraLogo = ({
  height = 44,
  className = "",
  style = {},
  isDark = false,
  showSubtitle = true,
  subtitle = "RELOCATIONS & LOGISTICS",
}) => {
  const navyColor = isDark ? "#FFFFFF" : "#0A192F";
  const blueColor = isDark ? "#60A5FA" : "#1D4ED8";
  const goldAccent = isDark ? "#F59E0B" : "#D97706";
  const dividerColor = isDark ? "rgba(255, 255, 255, 0.16)" : "#E2E8F0";
  const subtitleColor = isDark ? "#94A3B8" : "#475569";

  const viewBox = showSubtitle ? "0 0 298 96" : "0 0 294 70";

  return (
    <div
      className={`packyatra-brand-logo ${className}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        userSelect: "none",
        cursor: "pointer",
        transition: "transform 0.2s ease",
        ...style,
      }}
      aria-label="PackYatra Relocations & Logistics"
    >
      <svg
        viewBox={viewBox}
        style={{
          height: `${height}px`,
          width: "auto",
          display: "block",
          overflow: "visible",
        }}
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        {showSubtitle ? (
          <g id="packyatra-formal-wordmark-full">
            <text
              x="4"
              y="52"
              fill={navyColor}
              fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="41"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              PACK
            </text>

            <text
              x="130"
              y="52"
              fill={blueColor}
              fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="41"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              YATRA
            </text>

            <polygon
              points="276,24 284,24 278,52 270,52"
              fill={goldAccent}
            />

            <line
              x1="5"
              y1="64"
              x2="284"
              y2="64"
              stroke={dividerColor}
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            <text
              x="6"
              y="81"
              fill={subtitleColor}
              fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="10.8"
              fontWeight="800"
              letterSpacing="0.32em"
            >
              {subtitle}
            </text>
          </g>
        ) : (
          <g id="packyatra-formal-wordmark-compact">
            <text
              x="4"
              y="48"
              fill={navyColor}
              fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="41"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              PACK
            </text>

            <text
              x="130"
              y="48"
              fill={blueColor}
              fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
              fontSize="41"
              fontWeight="900"
              letterSpacing="-0.03em"
            >
              YATRA
            </text>

            <polygon
              points="276,20 284,20 278,48 270,48"
              fill={goldAccent}
            />
          </g>
        )}
      </svg>
    </div>
  );
};

export default PackYatraLogo;
