import React from "react";
import { Navigate } from "react-router-dom";
import { isUserLoggedIn } from "../utils/auth";

const hasPendingPayment = () => {
  try {
    return Boolean(
      localStorage.getItem("merchantTransactionId") &&
        localStorage.getItem("postPaymentPayload")
    );
  } catch {
    return false;
  }
};

/**
 * Blocks direct access to internal routes when opened without an active login session
 * (e.g., copying and pasting /booking into another browser or incognito window),
 * redirecting straight to the home page.
 */
const RequireAuth = ({ children, allowPendingPayment = false }) => {
  if (isUserLoggedIn()) {
    return children;
  }

  if (allowPendingPayment && hasPendingPayment()) {
    return children;
  }

  return <Navigate to="/" replace />;
};

export default RequireAuth;
