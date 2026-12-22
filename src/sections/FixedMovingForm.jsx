import React, { useState, useEffect, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faMapMarkerAlt, 
  faLocationArrow, 
  faCalendarAlt, 
  faChevronRight, 
  faShieldAlt, 
  faCheckCircle,
  faInfoCircle,
  faBuilding,
  faHome
} from "@fortawesome/free-solid-svg-icons";
import "../styles/Cityddl.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { isWeekendDate, isMonthEndDate } from "../utils/datePricing";

const FixedMovingForm = ({
  activeTab,
  setActiveTab,
  fromAddress,
  setFromAddress,
  toAddress,
  setToAddress,
  shiftingDate,
  setShiftingDate,
  selectedCity,
  error,
  setError,
  shiftFromSuggestion,
  setShiftFromSuggestion,
  shiftingToSuggestion,
  setShiftingToSuggestion,
  fetchAddressSuggestions,
  handleCheckPrices,
  fromCoords,
  setFromCoords,
  toCoords,
  setToCoords,
  variant = "card",
  moveType = "home",
  setMoveType,
}) => {
  const [fromFocused, setFromFocused] = useState(false);
  const [toFocused, setToFocused] = useState(false);
  const [societyFocused, setSocietyFocused] = useState(false);
  const [pickupUnit, setPickupUnit] = useState("");
  const [destUnit, setDestUnit] = useState("");
  const [localMoveType, setLocalMoveType] = useState(moveType);
  const activeMoveType = setMoveType ? moveType : localMoveType;
  const updateMoveType = (nextType) => {
    if (setMoveType) {
      setMoveType(nextType);
    } else {
      setLocalMoveType(nextType);
    }
    localStorage.setItem("moveCategory", nextType);
    if (nextType === "vehicle" && activeTab !== "between") {
      handleTabSwitch("between");
    }
  };
  const isInitialMount = useRef(true);
  const suggestTimersRef = useRef({ from: null, to: null });

  useEffect(() => {
    const timers = suggestTimersRef.current;
    return () => {
      if (timers.from) window.clearTimeout(timers.from);
      if (timers.to) window.clearTimeout(timers.to);
    };
  }, []);

  const scheduleAddressLookup = (key, val, setter) => {
    if (suggestTimersRef.current[key]) {
      window.clearTimeout(suggestTimersRef.current[key]);
      suggestTimersRef.current[key] = null;
    }
    if (!val || val.trim().length < 2) {
      setter([]);
      return;
    }
    suggestTimersRef.current[key] = window.setTimeout(() => {
      suggestTimersRef.current[key] = null;
      fetchAddressSuggestions(val, setter, selectedCity);
    }, 200);
  };
  
  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      localStorage.setItem("shiftingType", activeTab === "same_apartment" ? "same_apartment" : activeTab);
      return;
    }
    setToAddress("");
    setShiftingToSuggestion([]);
    setError(""); // Clear error when tab changes
    setPickupUnit("");
    setDestUnit("");
    if (activeTab !== "same_apartment") {
      localStorage.removeItem("pickupFlat");
      localStorage.removeItem("dropFlat");
      localStorage.removeItem("pickupUnit");
      localStorage.removeItem("destUnit");
      localStorage.setItem("shiftingType", activeTab);
    } else {
      localStorage.setItem("shiftingType", "same_apartment");
    }
  }, [activeTab]);

  const onFormSubmit = () => {
    if (activeTab === "same_apartment") {
      if (!fromAddress) {
        setError("Please enter and select your Apartment / Society complex address.");
        return;
      }
      if (!fromCoords) {
        setError("Please select the Apartment / Society from verified suggestions.");
        return;
      }
      if (!pickupUnit.trim()) {
        setError("Please enter your Pickup Flat / Tower / Floor (e.g. Tower B, Flat 302).");
        return;
      }
      if (!destUnit.trim()) {
        setError("Please enter your Destination Flat / Tower / Floor (e.g. Tower E, Flat 701).");
        return;
      }
      if (!shiftingDate) {
        setError("Please select your scheduled move date.");
        return;
      }

      // Format clean full addresses with unit tags
      const cleanBase = fromAddress.replace(/ \(Pickup: .*\)/, "").replace(/ \(Drop: .*\)/, "");
      const fullFrom = `${cleanBase} (Pickup: ${pickupUnit.trim()})`;
      const fullTo = `${cleanBase} (Drop: ${destUnit.trim()})`;
      
      setFromAddress(fullFrom);
      setToAddress(fullTo);
      setToCoords(fromCoords);

      localStorage.setItem("shiftingType", "same_apartment");
      localStorage.setItem("pickupFlat", pickupUnit.trim());
      localStorage.setItem("dropFlat", destUnit.trim());
      localStorage.setItem("pickupUnit", pickupUnit.trim());
      localStorage.setItem("destUnit", destUnit.trim());
      localStorage.setItem("fromAddress", fullFrom);
      localStorage.setItem("toAddress", fullTo);

      handleCheckPrices(fullFrom, fullTo, pickupUnit.trim(), destUnit.trim());
      return;
    }

    // For non-same_apartment moves, ensure flat/tower data is not retained
    localStorage.removeItem("pickupFlat");
    localStorage.removeItem("dropFlat");
    localStorage.removeItem("pickupUnit");
    localStorage.removeItem("destUnit");
    localStorage.setItem("shiftingType", activeTab);

    handleCheckPrices();
  };

  const handleTabSwitch = (nextTab) => {
    if (suggestTimersRef.current.from) {
      window.clearTimeout(suggestTimersRef.current.from);
      suggestTimersRef.current.from = null;
    }
    if (suggestTimersRef.current.to) {
      window.clearTimeout(suggestTimersRef.current.to);
      suggestTimersRef.current.to = null;
    }
    setActiveTab(nextTab);
    setFromAddress("");
    setToAddress("");
    setFromCoords(null);
    setToCoords(null);
    setShiftFromSuggestion([]);
    setShiftingToSuggestion([]);
    setError("");
  };

  const getCalendarDayClassName = (date) => {
    const weekend = isWeekendDate(date);
    const monthEnd = isMonthEndDate(date);
    if (weekend && monthEnd) return "py-day-surge-both";
    if (monthEnd) return "py-day-surge-monthend";
    if (weekend) return "py-day-surge-weekend";
    return "";
  };

  const renderCalendarDayContents = (dayOfMonth, date) => {
    const weekend = isWeekendDate(date);
    const monthEnd = isMonthEndDate(date);
    const pct = (weekend ? 10 : 0) + (monthEnd ? 15 : 0);
    return (
      <span className="py-dp-day-inner">
        <span>{dayOfMonth}</span>
        {pct > 0 && <span className="py-dp-day-tag">+{pct}%</span>}
      </span>
    );
  };

  if (variant === "banner") {
    const originPlaceholder =
      activeMoveType === "vehicle"
        ? "Pickup City (e.g. Bangalore)"
        : activeMoveType === "office"
        ? "Office Location (e.g. Koramangala)"
        : "Sending from (e.g. Indiranagar)";

    const dropPlaceholder =
      activeMoveType === "vehicle"
        ? "Drop City (e.g. Mumbai, Delhi, Hyderabad)"
        : activeTab === "between"
        ? "Destination City (e.g. Hyderabad, Pune)"
        : "Sending to (e.g. Whitefield)";

    return (
      <aside className="right-section fixed-form fixed-form-banner">
        <form
          className="quote-banner-card quote-banner-card-unified"
          onSubmit={(e) => {
            e.preventDefault();
            onFormSubmit();
          }}
          noValidate
        >
          <div className="quote-banner-card-topbar">
            <div className="quote-banner-tabs" role="tablist" aria-label="Select shifting mode">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "within"}
                className={`quote-banner-tab-btn ${activeTab === "within" ? "active" : ""}`}
                onClick={() => handleTabSwitch("within")}
              >
                Intra-City
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "between"}
                className={`quote-banner-tab-btn ${activeTab === "between" ? "active" : ""}`}
                onClick={() => handleTabSwitch("between")}
              >
                Inter-City
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "same_apartment"}
                className={`quote-banner-tab-btn ${activeTab === "same_apartment" ? "active" : ""}`}
                onClick={() => handleTabSwitch("same_apartment")}
                title="Shifting within the same apartment complex or society"
              >
                Same Apartment
              </button>
            </div>

            <div className="quote-move-type-group" role="group" aria-label="Select relocation type">
              {[
                { id: "home", label: "Home Shifting" },
                { id: "vehicle", label: "Car / Bike Carrier" },
                { id: "office", label: "Office Move" },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={activeMoveType === item.id}
                  className={`quote-move-type-btn ${activeMoveType === item.id ? "active" : ""}`}
                  onClick={() => updateMoveType(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="quote-banner-error" role="alert">
              <FontAwesomeIcon icon={faInfoCircle} style={{ color: "#dc2626", fontSize: "12px" }} aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className={`quote-banner-grid ${activeTab === "same_apartment" ? "same-apartment-mode" : ""}`}>
            {activeTab !== "same_apartment" ? (
              <>
                <div className="quote-banner-cell">
                  <label htmlFor="quote-origin" className="quote-banner-label">
                    Pickup Location<span className="req-star">*</span>
                  </label>
                  <div className="quote-banner-input-wrap">
                    <span className="quote-banner-input-icon" style={{ color: "#0045e6" }} aria-hidden="true">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </span>
                    <input
                      id="quote-origin"
                      name="originAddress"
                      type="text"
                      autoComplete="street-address"
                      placeholder={originPlaceholder}
                      value={fromAddress}
                      onFocus={() => setFromFocused(true)}
                      onBlur={() => setTimeout(() => setFromFocused(false), 200)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFromAddress(val);
                        setFromCoords(null);
                        setError("");
                        scheduleAddressLookup("from", val, setShiftFromSuggestion);
                      }}
                      className="quote-banner-input"
                    />
                  </div>
                  {shiftFromSuggestion.length > 0 && (
                    <div
                      className="suggestions"
                      role="listbox"
                      aria-label="Pickup address suggestions"
                      style={{ zIndex: 9999 }}
                    >
                      {shiftFromSuggestion.map((p, i) => (
                        <button
                          type="button"
                          role="option"
                          key={i}
                          className="suggestion-item"
                          onClick={() => {
                            setFromAddress(p.properties?.formatted || "");
                            setFromCoords({ lat: p.properties?.lat, lon: p.properties?.lon });
                            setShiftFromSuggestion([]);
                            setError("");
                          }}
                          style={{
                            width: "100%",
                            border: "none",
                            borderBottom: i < shiftFromSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                            textAlign: "left",
                          }}
                        >
                          <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                          <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="quote-banner-cell">
                  <label htmlFor="quote-destination" className="quote-banner-label">
                    Drop Location<span className="req-star">*</span>
                  </label>
                  <div className="quote-banner-input-wrap">
                    <span className="quote-banner-input-icon" style={{ color: "#059669" }} aria-hidden="true">
                      <FontAwesomeIcon icon={faMapMarkerAlt} />
                    </span>
                    <input
                      id="quote-destination"
                      name="destinationAddress"
                      type="text"
                      autoComplete="street-address"
                      placeholder={dropPlaceholder}
                      value={toAddress}
                      onFocus={() => setToFocused(true)}
                      onBlur={() => setTimeout(() => setToFocused(false), 200)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setToAddress(val);
                        setToCoords(null);
                        setError("");
                        scheduleAddressLookup("to", val, setShiftingToSuggestion);
                      }}
                      className="quote-banner-input"
                    />
                  </div>
                  {shiftingToSuggestion.length > 0 && (
                    <div
                      className="suggestions"
                      role="listbox"
                      aria-label="Delivery address suggestions"
                      style={{ zIndex: 9999 }}
                    >
                      {shiftingToSuggestion.map((p, i) => (
                        <button
                          type="button"
                          role="option"
                          key={i}
                          className="suggestion-item"
                          onClick={() => {
                            setToAddress(p.properties?.formatted || "");
                            setToCoords({ lat: p.properties?.lat, lon: p.properties?.lon });
                            setShiftingToSuggestion([]);
                            setError("");
                          }}
                          style={{
                            width: "100%",
                            border: "none",
                            borderBottom: i < shiftingToSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                            textAlign: "left",
                          }}
                        >
                          <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                          <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="quote-banner-cell">
                  <label htmlFor="quote-society" className="quote-banner-label">
                    Apartment / Society<span className="req-star">*</span>
                  </label>
                  <div className="quote-banner-input-wrap">
                    <span className="quote-banner-input-icon" style={{ color: "#0045e6" }} aria-hidden="true">
                      <FontAwesomeIcon icon={faBuilding} />
                    </span>
                    <input
                      id="quote-society"
                      name="societyAddress"
                      type="text"
                      autoComplete="street-address"
                      placeholder="e.g. Prestige Lakeside Habitat"
                      value={fromAddress}
                      onFocus={() => setSocietyFocused(true)}
                      onBlur={() => setTimeout(() => setSocietyFocused(false), 200)}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFromAddress(val);
                        setFromCoords(null);
                        setError("");
                        scheduleAddressLookup("from", val, setShiftFromSuggestion);
                      }}
                      className="quote-banner-input"
                    />
                  </div>
                  {shiftFromSuggestion.length > 0 && (
                    <div
                      className="suggestions"
                      role="listbox"
                      aria-label="Apartment complex suggestions"
                      style={{ zIndex: 9999 }}
                    >
                      {shiftFromSuggestion.map((p, i) => (
                        <button
                          type="button"
                          role="option"
                          key={i}
                          className="suggestion-item"
                          onClick={() => {
                            const formatted = p.properties?.formatted || "";
                            setFromAddress(formatted);
                            setToAddress(formatted);
                            const coords = { lat: p.properties?.lat, lon: p.properties?.lon };
                            setFromCoords(coords);
                            setToCoords(coords);
                            setShiftFromSuggestion([]);
                            setError("");
                          }}
                          style={{
                            width: "100%",
                            border: "none",
                            borderBottom: i < shiftFromSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                            textAlign: "left",
                          }}
                        >
                          <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                          <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="quote-banner-cell">
                  <label htmlFor="quote-pickup-unit" className="quote-banner-label">
                    Pickup Flat / Tower<span className="req-star">*</span>
                  </label>
                  <div className="quote-banner-input-wrap">
                    <input
                      id="quote-pickup-unit"
                      name="pickupUnit"
                      type="text"
                      placeholder="Tower B, Flat 302"
                      value={pickupUnit}
                      onChange={(e) => {
                        setPickupUnit(e.target.value);
                        setError("");
                      }}
                      className="quote-banner-input no-icon"
                    />
                  </div>
                </div>

                <div className="quote-banner-cell">
                  <label htmlFor="quote-dest-unit" className="quote-banner-label">
                    Drop Flat / Tower<span className="req-star">*</span>
                  </label>
                  <div className="quote-banner-input-wrap">
                    <input
                      id="quote-dest-unit"
                      name="destUnit"
                      type="text"
                      placeholder="Tower E, Flat 701"
                      value={destUnit}
                      onChange={(e) => {
                        setDestUnit(e.target.value);
                        setError("");
                      }}
                      className="quote-banner-input no-icon"
                    />
                  </div>
                </div>
              </>
            )}

            <div className="quote-banner-cell">
              <label htmlFor="quote-move-date" className="quote-banner-label">
                Shifting Date<span className="req-star">*</span>
              </label>
              <div style={{ position: "relative" }} className="date-input-wrapper-corporate">
                <span
                  aria-hidden="true"
                  className="quote-banner-input-icon"
                  style={{ color: "#475569", zIndex: 2 }}
                >
                  <FontAwesomeIcon icon={faCalendarAlt} />
                </span>
                <DatePicker
                  id="quote-move-date"
                  name="shiftingDate"
                  selected={shiftingDate}
                  onChange={(date) => setShiftingDate(date)}
                  dateFormat="dd-MM-yyyy"
                  placeholderText="DD-MM-YYYY"
                  className="date-input"
                  showIcon={false}
                  minDate={new Date()}
                  dayClassName={getCalendarDayClassName}
                  renderDayContents={renderCalendarDayContents}
                >
                  <div className="py-dp-legend">
                    <span><i className="dot weekend" />Sat/Sun +10%</span>
                    <span><i className="dot monthend" />28th–2nd +15%</span>
                  </div>
                </DatePicker>
              </div>
            </div>

            <div className="quote-banner-cta-cell">
              <button type="submit" className="quote-banner-submit-btn">
                <span>Check Price</span>
                <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: "12px" }} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="quote-banner-footnote">
            <div className="quote-banner-footnote-group">
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <FontAwesomeIcon icon={faCheckCircle} style={{ color: "#0045e6" }} aria-hidden="true" />
                <span>100% Transparent Price</span>
              </span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "5px" }}>
                <FontAwesomeIcon icon={faShieldAlt} style={{ color: "#047857" }} aria-hidden="true" />
                <span>Zero Hidden Charges</span>
              </span>
            </div>
            <div className="quote-banner-footnote-group">
              <span>
                24/7 Dispatch:{" "}
                <a href="tel:08047291107" className="tabular-nums">
                  08047291107
                </a>
              </span>
              <a href="https://wa.me/9071535535" target="_blank" rel="noreferrer">
                WhatsApp Coordinator →
              </a>
            </div>
          </div>
        </form>
      </aside>
    );
  }

  return (
    <aside className="right-section fixed-form">
      <form
        className="form-container-corporate"
        onSubmit={(e) => {
          e.preventDefault();
          onFormSubmit();
        }}
        noValidate
        style={{
          background: "#ffffff",
          borderRadius: "12px",
          padding: "24px 22px",
          boxShadow: "0 20px 40px -15px rgba(15, 23, 42, 0.25), 0 0 0 1px rgba(226, 232, 240, 0.9)",
          border: "1px solid #e2e8f0",
          maxWidth: "400px",
          width: "100%",
          boxSizing: "border-box",
          fontFamily: "var(--py-font-body, 'Public Sans', system-ui, sans-serif)"
        }}
      >
        <h2 style={{
          fontFamily: "var(--py-font-display, 'Plus Jakarta Sans', system-ui, sans-serif)",
          fontSize: "19px",
          fontWeight: "800",
          color: "#0f172a",
          marginBottom: "4px",
          lineHeight: "1.3",
          letterSpacing: "-0.02em"
        }}>
          Calculate Shifting Quote
        </h2>
        
        <p style={{
          fontSize: "12px",
          color: "#475569",
          marginBottom: "16px",
          lineHeight: "1.4"
        }}>
          Instant guaranteed pricing for intra-city, inter-city & apartment moves.
        </p>
        
        {/* Segmented Corporate Tabs with 3 Options */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          background: "#f1f5f9",
          padding: "3px",
          borderRadius: "10px",
          marginBottom: "16px",
          border: "1px solid #e2e8f0",
          gap: "2px"
        }}>
          <button
            type="button"
            onClick={() => {
              setActiveTab("within");
              setFromAddress("");
              setToAddress("");
              setFromCoords(null);
              setToCoords(null);
              setShiftFromSuggestion([]);
              setShiftingToSuggestion([]);
              setError("");
            }}
            style={{
              border: "none",
              padding: "8px 4px",
              borderRadius: "7px",
              fontSize: "11.5px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
              background: activeTab === "within" ? "#0045e6" : "transparent",
              color: activeTab === "within" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "within" ? "0 2px 6px rgba(0, 69, 230, 0.25)" : "none",
              whiteSpace: "nowrap",
              textAlign: "center"
            }}
          >
            Intra-City
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("between");
              setFromAddress("");
              setToAddress("");
              setFromCoords(null);
              setToCoords(null);
              setShiftFromSuggestion([]);
              setShiftingToSuggestion([]);
              setError("");
            }}
            style={{
              border: "none",
              padding: "8px 4px",
              borderRadius: "7px",
              fontSize: "11.5px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
              background: activeTab === "between" ? "#0045e6" : "transparent",
              color: activeTab === "between" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "between" ? "0 2px 6px rgba(0, 69, 230, 0.25)" : "none",
              whiteSpace: "nowrap",
              textAlign: "center"
            }}
          >
            Inter-City
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("same_apartment");
              setFromAddress("");
              setToAddress("");
              setFromCoords(null);
              setToCoords(null);
              setShiftFromSuggestion([]);
              setShiftingToSuggestion([]);
              setError("");
            }}
            style={{
              border: "none",
              padding: "8px 4px",
              borderRadius: "7px",
              fontSize: "11.5px",
              fontWeight: "700",
              cursor: "pointer",
              transition: "background-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease",
              background: activeTab === "same_apartment" ? "#0045e6" : "transparent",
              color: activeTab === "same_apartment" ? "#ffffff" : "#475569",
              boxShadow: activeTab === "same_apartment" ? "0 2px 6px rgba(0, 69, 230, 0.25)" : "none",
              whiteSpace: "nowrap",
              textAlign: "center"
            }}
            title="Shifting within the same apartment complex or society"
          >
            Same Apartment
          </button>
        </div>

        {error && (
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#fef2f2",
            border: "1px solid #fee2e2",
            borderRadius: "8px",
            padding: "8px 12px",
            marginBottom: "14px"
          }}>
            <FontAwesomeIcon icon={faInfoCircle} style={{ color: "#ef4444", fontSize: "12px" }} />
            <span style={{ color: "#b91c1c", fontSize: "12px", fontWeight: "600" }}>{error}</span>
          </div>
        )}

        {/* ========================================================
            TAB 1 & 2: STANDARD INTRA-CITY & INTER-CITY FIELDS
           ======================================================== */}
        {activeTab !== "same_apartment" && (
          <>
            {/* Shifting From Input */}
            <div style={{ marginBottom: "14px", position: "relative" }}>
              <label
                htmlFor="quote-origin"
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "700",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  marginBottom: "5px"
                }}
              >
                Origin Location (Pickup)
              </label>
              <div style={{ position: "relative" }}>
                <span aria-hidden="true" style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#0045e6",
                  fontSize: "13px",
                  zIndex: 1
                }}>
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </span>
                <input
                  id="quote-origin"
                  name="originAddress"
                  type="text"
                  autoComplete="street-address"
                  placeholder="e.g. Indiranagar, Bengaluru or Street Name"
                  value={fromAddress}
                  onFocus={() => setFromFocused(true)}
                  onBlur={() => setTimeout(() => setFromFocused(false), 200)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFromAddress(val);
                    setFromCoords(null);
                    setError("");
                    scheduleAddressLookup("from", val, setShiftFromSuggestion);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 12px 10px 34px",
                    borderRadius: "10px",
                    border: fromFocused ? "1.5px solid #0045e6" : "1.5px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
                    background: "#ffffff",
                    boxShadow: fromFocused ? "0 0 0 3px rgba(0, 69, 230, 0.12)" : "none"
                  }}
                />
              </div>
              {shiftFromSuggestion.length > 0 && (
                <div className="suggestions" role="listbox" aria-label="Pickup address suggestions" style={{
                  position: "absolute",
                  width: "100%",
                  background: "#ffffff",
                  borderRadius: "10px",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  zIndex: 9999,
                  maxHeight: "190px",
                  overflowY: "auto"
                }}>
                  {shiftFromSuggestion.map((p, i) => (
                    <button
                      type="button"
                      role="option"
                      key={i}
                      className="suggestion-item"
                      onClick={() => {
                        setFromAddress(p.properties?.formatted || "");
                        setFromCoords({ lat: p.properties?.lat, lon: p.properties?.lon });
                        setShiftFromSuggestion([]);
                        setError("");
                      }}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        padding: "9px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12.5px",
                        color: "#334155",
                        cursor: "pointer",
                        borderBottom: i < shiftFromSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                        transition: "background 0.15s ease",
                        textAlign: "left"
                      }}
                    >
                      <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                      <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Shifting To Input */}
            <div style={{ marginBottom: "14px", position: "relative" }}>
              <label
                htmlFor="quote-destination"
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "700",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  marginBottom: "5px"
                }}
              >
                Destination Location (Delivery)
              </label>
              <div style={{ position: "relative" }}>
                <span aria-hidden="true" style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#059669",
                  fontSize: "13px",
                  zIndex: 1
                }}>
                  <FontAwesomeIcon icon={faMapMarkerAlt} />
                </span>
                <input
                  id="quote-destination"
                  name="destinationAddress"
                  type="text"
                  autoComplete="street-address"
                  placeholder="e.g. Whitefield, Bengaluru or Destination City"
                  value={toAddress}
                  onFocus={() => setToFocused(true)}
                  onBlur={() => setTimeout(() => setToFocused(false), 200)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setToAddress(val);
                    setToCoords(null);
                    setError("");
                    scheduleAddressLookup("to", val, setShiftingToSuggestion);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 12px 10px 34px",
                    borderRadius: "10px",
                    border: toFocused ? "1.5px solid #0045e6" : "1.5px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
                    background: "#ffffff",
                    boxShadow: toFocused ? "0 0 0 3px rgba(0, 69, 230, 0.12)" : "none"
                  }}
                />
              </div>
              {shiftingToSuggestion.length > 0 && (
                <div className="suggestions" role="listbox" aria-label="Delivery address suggestions" style={{
                  position: "absolute",
                  width: "100%",
                  background: "#ffffff",
                  borderRadius: "10px",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  zIndex: 9999,
                  maxHeight: "190px",
                  overflowY: "auto"
                }}>
                  {shiftingToSuggestion.map((p, i) => (
                    <button
                      type="button"
                      role="option"
                      key={i}
                      className="suggestion-item"
                      onClick={() => {
                        setToAddress(p.properties?.formatted || "");
                        setToCoords({ lat: p.properties?.lat, lon: p.properties?.lon });
                        setShiftingToSuggestion([]);
                        setError("");
                      }}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        padding: "9px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12.5px",
                        color: "#334155",
                        cursor: "pointer",
                        borderBottom: i < shiftingToSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                        transition: "background 0.15s ease",
                        textAlign: "left"
                      }}
                    >
                      <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                      <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

        {/* ========================================================
            TAB 3: SAME APARTMENT SHIFTING MODE
           ======================================================== */}
        {activeTab === "same_apartment" && (
          <div style={{ marginBottom: "14px" }}>
            {/* Apartment / Society Complex Address with Suggestions */}
            <div style={{ marginBottom: "12px", position: "relative" }}>
              <label
                htmlFor="quote-society"
                style={{
                  display: "block",
                  fontSize: "11px",
                  fontWeight: "700",
                  color: "#475569",
                  textTransform: "uppercase",
                  letterSpacing: "0.6px",
                  marginBottom: "5px"
                }}
              >
                Apartment / Society Name & Address
              </label>
              <div style={{ position: "relative" }}>
                <span aria-hidden="true" style={{
                  position: "absolute",
                  left: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#0045e6",
                  fontSize: "13px",
                  zIndex: 1
                }}>
                  <FontAwesomeIcon icon={faBuilding} />
                </span>
                <input
                  id="quote-society"
                  name="societyAddress"
                  type="text"
                  autoComplete="street-address"
                  placeholder="e.g. Prestige Lakeside Habitat, Varthur"
                  value={fromAddress}
                  onFocus={() => setSocietyFocused(true)}
                  onBlur={() => setTimeout(() => setSocietyFocused(false), 200)}
                  onChange={(e) => {
                    const val = e.target.value;
                    setFromAddress(val);
                    setFromCoords(null);
                    setError("");
                    scheduleAddressLookup("from", val, setShiftFromSuggestion);
                  }}
                  style={{
                    width: "100%",
                    padding: "10px 12px 10px 34px",
                    borderRadius: "10px",
                    border: societyFocused ? "1.5px solid #0045e6" : "1.5px solid #cbd5e1",
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
                    background: "#ffffff",
                    boxShadow: societyFocused ? "0 0 0 3px rgba(0, 69, 230, 0.12)" : "none"
                  }}
                />
              </div>
              {shiftFromSuggestion.length > 0 && (
                <div className="suggestions" role="listbox" aria-label="Apartment complex suggestions" style={{
                  position: "absolute",
                  width: "100%",
                  background: "#ffffff",
                  borderRadius: "10px",
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.15), 0 0 1px rgba(0, 0, 0, 0.1)",
                  border: "1px solid #cbd5e1",
                  marginTop: "4px",
                  zIndex: 9999,
                  maxHeight: "190px",
                  overflowY: "auto"
                }}>
                  {shiftFromSuggestion.map((p, i) => (
                    <button
                      type="button"
                      role="option"
                      key={i}
                      className="suggestion-item"
                      onClick={() => {
                        const formatted = p.properties?.formatted || "";
                        setFromAddress(formatted);
                        setToAddress(formatted);
                        const coords = { lat: p.properties?.lat, lon: p.properties?.lon };
                        setFromCoords(coords);
                        setToCoords(coords);
                        setShiftFromSuggestion([]);
                        setError("");
                      }}
                      style={{
                        width: "100%",
                        background: "transparent",
                        border: "none",
                        padding: "9px 12px",
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        fontSize: "12.5px",
                        color: "#334155",
                        cursor: "pointer",
                        borderBottom: i < shiftFromSuggestion.length - 1 ? "1px solid #f1f5f9" : "none",
                        transition: "background 0.15s ease",
                        textAlign: "left"
                      }}
                    >
                      <FontAwesomeIcon icon={faLocationArrow} style={{ color: "#0045e6", fontSize: "11px" }} aria-hidden="true" />
                      <span style={{ fontWeight: "500" }}>{p.properties?.formatted}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Side-by-Side: Pickup Flat/Tower and Drop Flat/Tower */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
              <div>
                <label
                  htmlFor="quote-pickup-unit"
                  style={{
                    display: "block",
                    fontSize: "10.5px",
                    fontWeight: "700",
                    color: "#475569",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "4px"
                  }}
                >
                  Pickup Flat / Tower
                </label>
                <input
                  id="quote-pickup-unit"
                  name="pickupUnit"
                  type="text"
                  placeholder="e.g. Tower B, Flat 302"
                  value={pickupUnit}
                  onChange={(e) => {
                    setPickupUnit(e.target.value);
                    setError("");
                  }}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1.5px solid #cbd5e1",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                    background: "#ffffff"
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor="quote-dest-unit"
                  style={{
                    display: "block",
                    fontSize: "10.5px",
                    fontWeight: "700",
                    color: "#475569",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "4px"
                  }}
                >
                  Drop Flat / Tower
                </label>
                <input
                  id="quote-dest-unit"
                  name="destUnit"
                  type="text"
                  placeholder="e.g. Tower E, Flat 701"
                  value={destUnit}
                  onChange={(e) => {
                    setDestUnit(e.target.value);
                    setError("");
                  }}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1.5px solid #cbd5e1",
                    fontSize: "12px",
                    fontWeight: "500",
                    color: "#0f172a",
                    outline: "none",
                    boxSizing: "border-box",
                    background: "#ffffff"
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Shifting Date Input */}
        <div style={{ marginBottom: "18px" }}>
          <label
            htmlFor="quote-move-date"
            style={{
              display: "block",
              fontSize: "11px",
              fontWeight: "700",
              color: "#475569",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
              marginBottom: "5px"
            }}
          >
            Scheduled Move Date
          </label>
          <div style={{ position: "relative" }} className="date-input-wrapper-corporate">
            <span aria-hidden="true" style={{
              position: "absolute",
              left: "13px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "#475569",
              fontSize: "13px",
              zIndex: 2,
              pointerEvents: "none"
            }}>
              <FontAwesomeIcon icon={faCalendarAlt} />
            </span>
            <DatePicker
              id="quote-move-date"
              name="shiftingDate"
              selected={shiftingDate}
              onChange={(date) => setShiftingDate(date)}
              dateFormat="dd-MM-yyyy"
              placeholderText="Select date (DD-MM-YYYY)"
              className="date-input"
              showIcon={false}
              minDate={new Date()}
              dayClassName={getCalendarDayClassName}
              renderDayContents={renderCalendarDayContents}
            >
              <div className="py-dp-legend">
                <span><i className="dot weekend" />Sat/Sun +10%</span>
                <span><i className="dot monthend" />28th–2nd +15%</span>
              </div>
            </DatePicker>
          </div>
        </div>

        {/* Corporate Primary Action Button in #0045e6 */}
        <button 
          type="submit"
          className="submit-btn" 
          style={{
            width: "100%",
            background: "#0045e6",
            color: "#ffffff",
            border: "none",
            borderRadius: "8px",
            padding: "13px 18px",
            fontSize: "14px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 4px 14px rgba(0, 69, 230, 0.3)",
            transition: "background-color 0.2s ease, box-shadow 0.2s ease",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            letterSpacing: "0.01em"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0033aa";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 69, 230, 0.45)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#0045e6";
            e.currentTarget.style.boxShadow = "0 6px 16px rgba(0, 69, 230, 0.35)";
          }}
        >
          <span>Check Prices & Availability</span>
          <FontAwesomeIcon icon={faChevronRight} style={{ fontSize: "11px" }} aria-hidden="true" />
        </button>

        {/* Corporate Assurance Footnote */}
        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: "16px",
          paddingTop: "12px",
          borderTop: "1px solid #f1f5f9"
        }}>
          <span style={{ fontSize: "11px", color: "#475569", display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: "600" }}>
            <FontAwesomeIcon icon={faCheckCircle} style={{ color: "#0045e6" }} aria-hidden="true" /> 100% Transparent Price
          </span>
          <span style={{ fontSize: "11px", color: "#475569", display: "inline-flex", alignItems: "center", gap: "4px", fontWeight: "600" }}>
            <FontAwesomeIcon icon={faShieldAlt} style={{ color: "#047857" }} aria-hidden="true" /> Zero Hidden Charges
          </span>
        </div>
      </form>
    </aside>
  );
};

export default React.memo(FixedMovingForm);
