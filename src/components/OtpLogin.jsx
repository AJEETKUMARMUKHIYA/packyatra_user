import { useState, useEffect } from "react";
import {
  Phone,
  ShieldCheck,
  Clock,
  CheckCircle2,
  X,
  Loader2,
  ArrowRight,
  ArrowLeft,
  AlertCircle
} from "lucide-react";
import PackYatraLogo from "./PackYatraLogo.jsx";
import axiosClient from "../AxiosClient";
import { checkAndCreateUser } from "../utils/userService";
import { isOtpValid } from "../utils/auth";
import "../styles/Login.css";

const HERO_FLEET_IMG = "/Images/packyatra-hero.webp";

const OtpLogin = ({ onSuccess, onClose, userData = {} }) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("MOBILE");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [resendCooldown, setResendCooldown] = useState(0);

  // Automatically continue if session OTP is still valid
  useEffect(() => {
    if (isOtpValid()) {
      const savedMobile = localStorage.getItem("mobile");
      if (savedMobile) {
        const timer = setTimeout(() => {
          onSuccess?.();
          onClose?.();
        }, 100);
        return () => clearTimeout(timer);
      }
    }
  }, [onSuccess, onClose]);

  // Escape key to close popup reliably
  useEffect(() => {
    if (!onClose) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // Resend cooldown countdown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  // SMS WebOTP auto-fill when on OTP step
  useEffect(() => {
    if (step !== "OTP") return;

    if ("OTPCredential" in window) {
      const ac = new AbortController();
      navigator.credentials
        .get({ otp: { transport: ["sms"] }, signal: ac.signal })
        .then((res) => res?.code && setOtp(res.code))
        .catch(() => {});
      return () => ac.abort();
    }
  }, [step]);

  const handleClose = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    onClose?.();
  };

  const sendOtp = async () => {
    if (!/^\d{10}$/.test(mobileNumber)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      await axiosClient.post("/otp/send", { mobileNumber });
      setStep("OTP");
      setResendCooldown(30);
    } catch (err) {
      const errorMessage =
        err?.response?.data?.errors?.[0] ||
        err?.response?.data?.title ||
        err?.response?.data?.detail ||
        "Failed to send OTP. Please try again.";
      setError(typeof errorMessage === "string" ? errorMessage : JSON.stringify(errorMessage));
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!/^\d{6}$/.test(otp)) {
      setError("Please enter the 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await axiosClient.post("/otp/verify", { mobileNumber, otp });

      const { userID, addressID, name, email } = await checkAndCreateUser(mobileNumber, userData);

      localStorage.setItem("mobile", mobileNumber);
      localStorage.setItem("userID", userID);
      localStorage.setItem("addressID", addressID);
      if (name) {
        localStorage.setItem("userName", name);
      } else {
        localStorage.removeItem("userName");
      }
      if (email) {
        localStorage.setItem("userEmail", email);
      } else {
        localStorage.removeItem("userEmail");
      }
      localStorage.setItem("loginType", "OTP");
      localStorage.setItem("otpLoginTime", Date.now());

      window.dispatchEvent(new Event("user-login"));
      window.dispatchEvent(new Event("storage"));

      onSuccess?.();
      onClose?.();
    } catch (err) {
      const errorMessage =
        err?.response?.data?.errors?.[0] ||
        err?.response?.data?.title ||
        err?.response?.data?.detail ||
        "Failed to verify OTP. Please try again.";
      setError(typeof errorMessage === "string" ? errorMessage : JSON.stringify(errorMessage));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="login-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="otp-login-title"
    >
      <div className="login-overlay-backdrop" onClick={handleClose} aria-hidden="true" />

      <div className="login-popup" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="close-btn-premium"
          onClick={handleClose}
          aria-label="Close login window"
          title="Close"
        >
          <X size={18} strokeWidth={2.25} aria-hidden="true" />
        </button>

        {/* Left Column: PackYatra Executive Showcase Panel */}
        <div className="login-brand-panel">
          <div className="login-brand-grid-bg" aria-hidden="true" />

          <div className="login-brand-top">
            <PackYatraLogo height={34} isDark={true} />
            <h2 className="login-brand-headline">
              Safe Home, Office &amp; Vehicle Shifting
            </h2>
            <p className="login-brand-copy">
              Verify your phone to unlock instant itemized quotes, transparent GST billing, and live GPS shipment tracking.
            </p>
          </div>

          <div className="login-media-frame">
            <img
              src={HERO_FLEET_IMG}
              alt="PackYatra sealed container fleet and relocation crew"
              width="640"
              height="360"
              referrerPolicy="no-referrer"
              className="login-media-photo"
            />
            <div className="login-media-scrim" aria-hidden="true" />
            <div className="login-media-caption">
              In-House Crew · Closed Container Fleet · Bangalore &amp; Pan-India
            </div>
          </div>

          <div className="login-metrics-grid">
            <div>
              <div className="login-metric-val">10,000+</div>
              <div className="login-metric-label">Verified Moves</div>
            </div>
            <div>
              <div className="login-metric-val highlight">4.9 ★</div>
              <div className="login-metric-label">Google Rating</div>
            </div>
            <div>
              <div className="login-metric-val">99.8%</div>
              <div className="login-metric-label">On-Time Delivery</div>
            </div>
            <div>
              <div className="login-metric-val">50+</div>
              <div className="login-metric-label">Cities Across India</div>
            </div>
          </div>
        </div>

        {/* Right Column: Clean OTP Authentication Flow */}
        <div className="login-content-section">
          {step === "MOBILE" ? (
            <form
              key="mobile-step"
              className="step-container"
              onSubmit={(e) => {
                e.preventDefault();
                sendOtp();
              }}
              noValidate
            >
              <div className="login-header-group">
                <div className="login-step-kicker">
                  <span>Quick Phone Login</span>
                  <span className="login-step-sep" aria-hidden="true">·</span>
                  <span className="login-step-meta">Step 1 of 2</span>
                </div>
                <h3 id="otp-login-title" className="login-title">
                  Welcome to PackYatra
                </h3>
                <p className="login-subtitle">
                  Enter your 10-digit mobile number to view exact moving pricing and confirm your slot.
                </p>
              </div>

              <div className="input-field-wrapper">
                <label htmlFor="otp-login-mobile" className="input-label">
                  Mobile number
                </label>
                <div className="phone-input-premium">
                  <span className="country-prefix">
                    <Phone size={15} className="country-icon" aria-hidden="true" />
                    <span className="prefix-text">+91</span>
                  </span>
                  <div className="prefix-divider" aria-hidden="true" />
                  <input
                    id="otp-login-mobile"
                    name="mobileNumber"
                    type="tel"
                    inputMode="numeric"
                    autoComplete="tel-national"
                    value={mobileNumber}
                    onChange={(e) => {
                      setMobileNumber(e.target.value.replace(/\D/g, ""));
                      if (error) setError("");
                    }}
                    placeholder="Enter 10-digit mobile number"
                    maxLength={10}
                    autoFocus
                    className="mobile-text-input"
                  />
                </div>
              </div>

              {error && (
                <div className="error-message-box" role="alert">
                  <AlertCircle size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                  <p>{error}</p>
                </div>
              )}

              <button
                type="submit"
                className="login-btn-premium"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="spinner-icon" size={18} aria-hidden="true" />
                    <span>Sending OTP...</span>
                  </>
                ) : (
                  <>
                    <span>Send OTP</span>
                    <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                  </>
                )}
              </button>

              <div className="trust-features-grid">
                <div className="trust-feature-item">
                  <div className="feature-icon" aria-hidden="true">
                    <ShieldCheck size={16} />
                  </div>
                  <span>Zero-damage insured door-to-door transit</span>
                </div>
                <div className="trust-feature-item">
                  <div className="feature-icon" aria-hidden="true">
                    <CheckCircle2 size={16} />
                  </div>
                  <span>Transparent quote with zero hidden charges</span>
                </div>
                <div className="trust-feature-item">
                  <div className="feature-icon" aria-hidden="true">
                    <Clock size={16} />
                  </div>
                  <span>Instant booking confirmation &amp; 24/7 move support</span>
                </div>
              </div>
            </form>
          ) : (
            <form
              key="otp-step"
              className="step-container"
              onSubmit={(e) => {
                e.preventDefault();
                verifyOtp();
              }}
              noValidate
            >
              <div className="login-header-group">
                <div className="login-step-kicker">
                  <span>SMS Verification</span>
                  <span className="login-step-sep" aria-hidden="true">·</span>
                  <span className="login-step-meta">Step 2 of 2</span>
                </div>
                <h3 id="otp-login-title" className="login-title">
                  Verify your number
                </h3>
                <p className="login-subtitle">
                  Enter the 6-digit code sent to{" "}
                  <strong className="highlight-phone">+91 {mobileNumber}</strong>
                </p>
              </div>

              <div className="input-field-wrapper">
                <label htmlFor="otp-login-code" className="input-label">
                  6-digit verification code
                </label>
                <input
                  id="otp-login-code"
                  name="otp"
                  type="text"
                  inputMode="numeric"
                  className="otp-input-premium"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, ""));
                    if (error) setError("");
                  }}
                  placeholder="000000"
                  maxLength={6}
                  autoComplete="one-time-code"
                  autoFocus
                />
              </div>

              {error && (
                <div className="error-message-box" role="alert">
                  <AlertCircle size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                  <p>{error}</p>
                </div>
              )}

              <button
                type="submit"
                className="login-btn-premium"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="spinner-icon" size={18} aria-hidden="true" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <span>Verify &amp; Continue</span>
                    <ArrowRight size={16} className="btn-arrow" aria-hidden="true" />
                  </>
                )}
              </button>

              <div className="otp-secondary-actions">
                <button
                  type="button"
                  className="back-link-btn"
                  onClick={() => {
                    setStep("MOBILE");
                    setOtp("");
                    setError("");
                  }}
                >
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Change number</span>
                </button>

                <div className="resend-container">
                  <span>Didn&apos;t get the code?</span>
                  <button
                    type="button"
                    className="resend-link-btn"
                    onClick={sendOtp}
                    disabled={loading || resendCooldown > 0}
                  >
                    {resendCooldown > 0 ? `Resend in ${resendCooldown}s` : "Resend OTP"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default OtpLogin;
