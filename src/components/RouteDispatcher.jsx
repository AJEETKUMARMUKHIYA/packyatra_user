import React from "react";
import { Navigate, useParams } from "react-router-dom";
import { findHyderabadRouteBySlug } from "../data/hyderabadToBangaloreRoutes.js";
import { findPatnaRouteBySlug } from "../data/patnaToBangaloreRoutes.js";
import { resolveCorridorOrRouteBySlug } from "../data/originToBangaloreCorridors.js";
import { findServicePageBySlug } from "../data/servicePagesCatalog.js";
import { findCitySeoHubBySlug } from "../data/citySeoHubs.js";
import { findPanIndiaCorridorBySlug } from "../data/panIndiaCorridors.js";
import { lazyWithRetry } from "../utils/lazyWithRetry.js";

const LEGACY_CORRIDOR_REDIRECTS = {
  "rs-puram-tamil-nadu-to-bangalore": "/rs-puram-coimbatore-tamil-nadu-to-bangalore",
  "visakhapatnam-to-bangalore": "/visakhapatnam-to-bangalore-packers-and-movers",
  "guwahati-to-bangalore": "/guwahati-to-bangalore-packers-and-movers",
  "gurgaon-to-bangalore": "/gurgaon-to-bangalore-packers-and-movers",
  "ludhiana-to-bangalore": "/ludhiana-to-bangalore-packers-and-movers",
  "pondicherry-to-bangalore": "/pondicherry-to-bangalore-packers-and-movers",
  "jaipur-to-bangalore": "/jaipur-to-bangalore-packers-and-movers",
  "raipur-to-bangalore": "/raipur-to-bangalore-packers-and-movers",
  "dehradun-to-bangalore": "/dehradun-to-bangalore-packers-and-movers",
  "chandigarh-to-bangalore": "/chandigarh-to-bangalore-packers-and-movers",
};

const IntercityRoutePage = lazyWithRetry(() => import("../pages/IntercityRoutePage.jsx"));
const HyderabadToBangalorePage = lazyWithRetry(() => import("../pages/HyderabadToBangalorePage.jsx"));
const PatnaToBangalorePage = lazyWithRetry(() => import("../pages/PatnaToBangalorePage.jsx"));
const CorridorToBangalorePage = lazyWithRetry(() => import("../pages/CorridorToBangalorePage.jsx"));
const ProgrammaticSeoPage = lazyWithRetry(() => import("../pages/ProgrammaticSeoPage.jsx"));
const NotFound = lazyWithRetry(() => import("../pages/NotFound.jsx"));

export const RouteSlugDispatcher = ({ onLoginStatusChange }) => {
  const { routeSlug } = useParams();
  const normalized = (routeSlug || "").toLowerCase().trim();

  if (LEGACY_CORRIDOR_REDIRECTS[normalized]) {
    return <Navigate to={LEGACY_CORRIDOR_REDIRECTS[normalized]} replace />;
  }

  if (
    findCitySeoHubBySlug(normalized) ||
    normalized.startsWith("packers-and-movers-in-") ||
    (normalized.startsWith("bangalore-to-") && normalized.endsWith("-packers-and-movers")) ||
    normalized.endsWith("-to-bangalore-packers-and-movers") ||
    findPanIndiaCorridorBySlug(normalized) ||
    findServicePageBySlug(normalized)
  ) {
    return <ProgrammaticSeoPage />;
  }

  if (
    routeSlug === "hyderabad-to-bangalore" ||
    findHyderabadRouteBySlug(routeSlug)
  ) {
    return <HyderabadToBangalorePage onLoginStatusChange={onLoginStatusChange} />;
  }
  if (
    routeSlug === "patna-to-bangalore" ||
    findPatnaRouteBySlug(routeSlug)
  ) {
    return <PatnaToBangalorePage onLoginStatusChange={onLoginStatusChange} />;
  }
  if (resolveCorridorOrRouteBySlug(routeSlug)) {
    return <CorridorToBangalorePage onLoginStatusChange={onLoginStatusChange} />;
  }
  return <IntercityRoutePage onLoginStatusChange={onLoginStatusChange} />;
};

export const CorridorNestedDispatcher = ({ onLoginStatusChange }) => {
  const { routeSlug, locationSlug } = useParams();
  if (resolveCorridorOrRouteBySlug(routeSlug, locationSlug)) {
    return <CorridorToBangalorePage onLoginStatusChange={onLoginStatusChange} />;
  }
  return <NotFound />;
};
