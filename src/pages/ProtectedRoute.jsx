import React, { useState } from "react";
import { Link } from "react-router-dom";
import axiosClient from "../AxiosClient";

const ProtectedRoute = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => Boolean(sessionStorage.getItem("staffToken"))
  );
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedUser = username.trim();
    if (!trimmedUser || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await axiosClient.post("/Auth/login", {
        username: trimmedUser,
        password,
      });

      const token =
        response?.data?.token ||
        response?.data?.accessToken ||
        response?.data?.jwt;

      if (!token) {
        setError("Server did not return a valid session token.");
        return;
      }

      sessionStorage.setItem("staffToken", String(token));
      localStorage.setItem("token", String(token));
      setPassword("");
      setIsAuthenticated(true);
    } catch (err) {
      const message =
        err?.response?.data?.message ||
        "Invalid credentials or authentication service unavailable.";
      setError(typeof message === "string" ? message : "Sign-in failed.");
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated) {
    return children;
  }

  return (
    <div
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#f8fafc",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "100%",
          maxWidth: "400px",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "28px",
          boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
        }}
      >
        <h2 style={{ margin: "0 0 8px", fontSize: "22px", color: "#0f172a" }}>
          Staff Sign In
        </h2>
        <p style={{ margin: "0 0 20px", fontSize: "14px", color: "#475569" }}>
          Sign in with your authorized staff account to access ticket booking.
        </p>

        <label
          htmlFor="staff-username"
          style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#1e293b" }}
        >
          Username
        </label>
        <input
          id="staff-username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "14px",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        <label
          htmlFor="staff-password"
          style={{ display: "block", fontSize: "13px", fontWeight: 600, marginBottom: "6px", color: "#1e293b" }}
        >
          Password
        </label>
        <input
          id="staff-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{
            width: "100%",
            padding: "10px 12px",
            borderRadius: "8px",
            border: "1px solid #cbd5e1",
            marginBottom: "14px",
            fontSize: "14px",
            boxSizing: "border-box",
          }}
        />

        {error && (
          <div
            role="alert"
            style={{
              background: "#fef2f2",
              color: "#b91c1c",
              border: "1px solid #fecaca",
              borderRadius: "8px",
              padding: "10px 12px",
              fontSize: "13px",
              marginBottom: "14px",
            }}
          >
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "11px 16px",
            background: loading ? "#94a3b8" : "#0f4c81",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        <div style={{ marginTop: "14px", textAlign: "center" }}>
          <Link to="/" style={{ fontSize: "13px", color: "#0f4c81", textDecoration: "none" }}>
            Back to Home
          </Link>
        </div>
      </form>
    </div>
  );
};

export default ProtectedRoute;
