// src/utils/urlSecurity.js
// Centralized URL validation, safe external navigation, and env-backed API helpers.

const ALLOWED_PAYMENT_HOST_SUFFIXES = [
  "phonepe.com",
  "paytm.in",
  "razorpay.com",
  "packyatra.com",
];

/**
 * Returns the configured backend API base URL.
 * Never falls back to plaintext localhost in production builds.
 */
export const getApiBaseUrl = () => {
  const configured = String(import.meta.env.VITE_APP_API_URL || "").trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  if (import.meta.env.DEV) {
    return "http://localhost:5000/api";
  }
  return "/api";
};

/**
 * Returns the origin (scheme + host + port) of the backend API for asset/download URLs.
 */
export const getApiOrigin = () => {
  const base = getApiBaseUrl();
  try {
    if (/^https?:\/\//i.test(base)) {
      return new URL(base).origin;
    }
  } catch {
    // Fall through to current window origin
  }
  return typeof window !== "undefined" ? window.location.origin : "";
};

/**
 * Builds a safe URL for backend-hosted relative paths (e.g. uploaded ticket images).
 * Rejects protocol-relative or non-http(s) URLs.
 */
export const buildSafeApiAssetUrl = (relativePath) => {
  if (!relativePath || typeof relativePath !== "string") return "";
  const trimmed = relativePath.trim();
  if (!trimmed || trimmed.startsWith("//")) return "";

  if (/^https?:\/\//i.test(trimmed)) {
    return isSafeHttpUrl(trimmed) ? trimmed : "";
  }

  const origin = getApiOrigin();
  const normalizedPath = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  try {
    const parsed = new URL(`${origin}${normalizedPath}`);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? parsed.toString()
      : "";
  } catch {
    return "";
  }
};

/**
 * Allows only standard http: and https: URLs (blocks javascript:, data:, vbscript:, etc.).
 */
export const isSafeHttpUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl, typeof window !== "undefined" ? window.location.origin : undefined);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
};

/**
 * Validates payment gateway redirect URLs before calling window.location.href.
 * Allows HTTPS redirects to trusted payment provider domains or the current origin.
 */
export const isSafePaymentRedirectUrl = (rawUrl) => {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl);
    const host = parsed.hostname.toLowerCase();

    if (
      import.meta.env.DEV &&
      (host === "localhost" || host === "127.0.0.1") &&
      (parsed.protocol === "http:" || parsed.protocol === "https:")
    ) {
      return true;
    }

    if (parsed.protocol !== "https:") return false;

    if (typeof window !== "undefined" && host === window.location.hostname.toLowerCase()) {
      return true;
    }

    return ALLOWED_PAYMENT_HOST_SUFFIXES.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`)
    );
  } catch {
    return false;
  }
};

/**
 * Opens an external URL in a new tab only after validating its protocol,
 * enforcing noopener and noreferrer to prevent reverse tabnabbing.
 */
export const safeOpenExternal = (rawUrl) => {
  if (!isSafeHttpUrl(rawUrl) || typeof window === "undefined") return false;
  window.open(rawUrl, "_blank", "noopener,noreferrer");
  return true;
};

/**
 * Builds the Geoapify autocomplete URL using VITE_GEOAPIFY_API_KEY from env.
 * Returns null if the key is not configured so callers can fail gracefully.
 */
export const getGeoapifyAutocompleteUrl = (query, limit = 8) => {
  const apiKey = String(import.meta.env.VITE_GEOAPIFY_API_KEY || "").trim();
  if (!apiKey || !query) return null;
  const safeLimit = Math.min(Math.max(Number(limit) || 8, 1), 15);
  return `https://api.geoapify.com/v1/geocode/autocomplete?text=${encodeURIComponent(
    query
  )}&limit=${safeLimit}&apiKey=${encodeURIComponent(apiKey)}`;
};
