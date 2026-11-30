import React, { useState, useEffect, useRef, Suspense } from "react";
import { Link, NavLink, useNavigate, useLocation } from "react-router-dom";
import { 
  Phone, 
  LogIn, 
  Truck, 
  MessageSquare, 
  ChevronDown, 
  Building2, 
  Home as HomeIcon, 
  Car, 
  Warehouse, 
  HelpCircle, 
  ArrowRight, 
  X,
  Menu,
  PawPrint
} from "lucide-react";
import UserDropdown from "./UserDropdown.jsx";
import PackYatraLogo from "./PackYatraLogo.jsx";
import { getUserInfo, isOtpValid, clearLoginData } from "../utils/auth";
import { lazyWithRetry } from "../utils/lazyWithRetry.js";
import "../styles/Header.css";

const TrackShipment = lazyWithRetry(() => import("../pages/TrackShipment.jsx"));
const OtpLogin = lazyWithRetry(() => import("../components/OtpLogin.jsx"));

const Header = ({ onLoginStatusChange }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isTrackModalOpen, setIsTrackModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);

  /* ======================
     SCROLL EFFECT
  ====================== */
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isLoginModalOpen && !isTrackModalOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsLoginModalOpen(false);
        setIsTrackModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLoginModalOpen, isTrackModalOpen]);

  /* ======================
     AUTO CLOSE ON ROUTE CHANGE
  ====================== */
  const closeMenu = (e) => {
    if (e) {
      if (typeof e.preventDefault === "function") e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
    }
    setMenuOpen(false);
    setMobileServicesOpen(false);
    const nav = document.querySelector(".nav-container");
    if (nav) nav.classList.remove("active");
    const overlay = document.querySelector(".menu-overlay");
    if (overlay) overlay.classList.remove("active");
    const btn = document.querySelector(".mobile-menu-btn");
    if (btn) btn.classList.remove("open", "active");
    document.body.style.overflow = "auto";
  };

  const toggleMenu = (e) => {
    if (e) {
      if (typeof e.preventDefault === "function") e.preventDefault();
      if (typeof e.stopPropagation === "function") e.stopPropagation();
    }
    if (menuOpen) {
      closeMenu();
    } else {
      setMenuOpen(true);
    }
  };

  useEffect(() => {
    closeMenu();
    document.body.style.overflow = "auto";
  }, [location.pathname]);

  /* ======================
     BODY SCROLL LOCK FOR MOBILE MENU
  ====================== */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [menuOpen]);

  /* ======================
     ESC KEY CLOSE
  ====================== */
  useEffect(() => {
    const esc = (e) => {
      if (e.key === "Escape") {
        closeMenu();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  /* ======================
     CLICK OUTSIDE SERVICES DROPDOWN
  ====================== */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* ======================
     DESKTOP RESIZE FIX
  ====================== */
  useEffect(() => {
    const resize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  /* ======================
     LOAD USER
  ====================== */
  useEffect(() => {
    const loadUser = () => {
      const userInfo = getUserInfo();
      if (userInfo) {
        setUser(userInfo);
        onLoginStatusChange?.(true);
      } else {
        setUser(null);
        onLoginStatusChange?.(false);
      }
    };

    loadUser();
    window.addEventListener("user-login", loadUser);
    window.addEventListener("user-logout", loadUser);
    window.addEventListener("storage", loadUser);

    return () => {
      window.removeEventListener("user-login", loadUser);
      window.removeEventListener("user-logout", loadUser);
      window.removeEventListener("storage", loadUser);
    };
  }, [onLoginStatusChange]);

  /* ======================
     HANDLERS
  ====================== */
  const openLogin = () => {
    setMenuOpen(false);
    if (isOtpValid()) {
      const userInfo = getUserInfo();
      if (userInfo && !user) {
        setUser(userInfo);
        onLoginStatusChange?.(true);
      }
      return;
    }
    setIsLoginModalOpen(true);
  };

  const openTrackShipment = () => {
    setMenuOpen(false);
    setIsTrackModalOpen(true);
  };

  const handleLogoutFromDropdown = () => {
    setUser(null);
    onLoginStatusChange?.(false);
  };

  const scrollToSection = (sectionId) => {
    setMenuOpen(false);
    setServicesDropdownOpen(false);
    
    if (location.pathname !== "/") {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 180);
    } else {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleQuoteClick = () => {
    setMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/#home");
      setTimeout(() => {
        const formEl = document.querySelector(".fixed-form") || document.getElementById("home");
        if (formEl) {
          formEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 180);
    } else {
      const formEl = document.querySelector(".fixed-form") || document.getElementById("home");
      if (formEl) {
        formEl.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  };

  const servicesList = [
    {
      id: "commercial",
      title: "Corporate Office Relocation",
      desc: "Zero-downtime workstation de-racking, server moving, and full IT relocation.",
      tag: "Enterprise SLA",
      icon: Building2,
      color: "#2563eb"
    },
    {
      id: "shifting",
      title: "Executive Household Shifting",
      desc: "White-glove multi-layer packing, modular furniture assembly, and art care.",
      tag: "White-Glove",
      icon: HomeIcon,
      color: "#0284c7"
    },
    {
      id: "pet-relocation",
      title: "Safe Pet Relocation",
      desc: "Veterinary-assisted, climate-controlled, stress-free domestic pet transit.",
      tag: "Vet-Certified",
      icon: PawPrint,
      color: "#ea580c"
    },
    {
      id: "vehicles",
      title: "Executive Vehicle Transport",
      desc: "Hydraulic enclosed car carriers and scratch-proof multi-tier bike transport.",
      tag: "Hydraulic Fleet",
      icon: Car,
      color: "#0d9488"
    },
    {
      id: "storage",
      title: "Commercial Warehousing",
      desc: "Climate-controlled 24/7 CCTV surveillance storage vaults & digital inventory.",
      tag: "24/7 Monitored",
      icon: Warehouse,
      color: "#4f46e5"
    },
    {
      id: "intracity",
      title: "Same-Day Intra-City Transit",
      desc: "Dedicated container trucks for fast-track metropolitan house and item shifting.",
      tag: "Same-Day",
      icon: Truck,
      color: "#047857"
    }
  ];

  return (
    <header className="site-header">
      {/* ========================================================
          MAIN STICKY GLASS HEADER
         ======================================================== */}
      <div className={`header ${scrolled ? "header-scrolled" : ""}`}>
        <div className="header-container">
          
          {/* LOGO */}
          <Link
            to="/"
            className="logo-container"
            title="PackYatra Relocation"
          >
            <PackYatraLogo height={44} />
          </Link>

          {/* DESKTOP NAVIGATION MENU */}
          <nav className="desktop-nav" aria-label="Main Navigation">
            {/* Home Link */}
            <NavLink 
              to="/" 
              end 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              <span>Home</span>
            </NavLink>

            {/* Services Dropdown */}
            <div 
              className="nav-item-dropdown" 
              ref={dropdownRef}
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button 
                type="button"
                className={`nav-link dropdown-trigger ${servicesDropdownOpen ? "open" : ""}`}
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                aria-expanded={servicesDropdownOpen}
              >
                <span>Services</span>
                <ChevronDown size={14} className={`dropdown-chevron ${servicesDropdownOpen ? "rotate" : ""}`} />
              </button>

              {/* Mega Dropdown Panel */}
              {servicesDropdownOpen && (
                <div className="services-mega-menu">
                  <div className="mega-menu-header">
                    <div className="mega-title">Our Relocation Services</div>
                    <span className="mega-sub">Safe · On-Time · Insured Pan-India Shifting</span>
                  </div>

                  <div className="mega-grid">
                    {servicesList.map((srv) => {
                      const Icon = srv.icon;
                      const targetPath = srv.id === "intracity" ? "/within-city" : "/#services";
                      return (
                        <Link
                          key={srv.id}
                          to={targetPath}
                          className="mega-card"
                          onClick={(e) => {
                            if (srv.id === "intracity") {
                              setServicesDropdownOpen(false);
                            } else {
                              e.preventDefault();
                              scrollToSection("services");
                            }
                          }}
                        >
                          <div className="mega-icon-box" style={{ color: srv.color, background: `${srv.color}14` }}>
                            <Icon size={18} />
                          </div>
                          <div className="mega-card-content">
                            <div className="mega-card-title-row">
                              <span className="mega-card-title">{srv.title}</span>
                              <span className="mega-tag">{srv.tag}</span>
                            </div>
                            <p className="mega-card-desc">{srv.desc}</p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mega-menu-footer">
                    <div className="mega-footer-text">
                      <strong>Need tailored corporate moving?</strong> Speak to our relocation specialists.
                    </div>
                    <Link
                      to="/#services"
                      className="mega-cta-btn"
                      style={{ textDecoration: "none" }}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection("services");
                      }}
                    >
                      <span>Explore All Solutions</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Within City Bangalore */}
            <NavLink 
              to="/within-city" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              title="Within-City Packers and Movers in Bangalore"
            >
              <span>Within City</span>
            </NavLink>

            {/* FAQ */}
            <NavLink 
              to="/faq" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
              title="Frequently Asked Questions & Moving Guide"
            >
              <span>FAQ</span>
            </NavLink>

            {/* About */}
            <NavLink 
              to="/about" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              <span>About</span>
            </NavLink>

            {/* Contact */}
            <NavLink 
              to="/contact" 
              className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
            >
              <span>Contact</span>
            </NavLink>
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="header-actions">
            {/* Track Shipment Button */}
            <button 
              className="header-track-btn" 
              onClick={openTrackShipment} 
              title="Track your active consignment status"
            >
              <Truck size={14} />
              <span>Track Move</span>
            </button>

            {/* Primary Instant Quote CTA */}
            <button 
              className="header-quote-btn"
              onClick={handleQuoteClick}
              title="Get instant transparent moving quote"
            >
              <span>Get Free Quote</span>
            </button>

            {/* Login / Profile State */}
            {!user ? (
              <button className="header-login-btn" onClick={openLogin} title="User Account Login">
                <LogIn size={14} />
                <span>Sign In</span>
              </button>
            ) : (
              <UserDropdown onLogout={handleLogoutFromDropdown} />
            )}
          </div>

          {/* HAMBURGER BUTTON (MOBILE) */}
          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? "open active" : ""}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>

        {/* OVERLAY FOR MOBILE DRAWER */}
        {menuOpen && (
          <div 
            className="menu-overlay" 
            onClick={closeMenu} 
            onTouchEnd={closeMenu}
            aria-hidden="true"
          />
        )}

        {/* MOBILE NAVIGATION DRAWER */}
        <nav className={`nav-container ${menuOpen ? "active" : ""}`} aria-label="Mobile Navigation">
          <div className="mobile-menu-header">
            <Link
              to="/"
              className="logo-container"
              onClick={closeMenu}
              style={{ cursor: "pointer" }}
              title="PackYatra Relocation"
            >
              <PackYatraLogo height={38} />
            </Link>
            <button 
              type="button"
              className="mobile-close-btn" 
              onClick={closeMenu}
              onTouchEnd={closeMenu}
              aria-label="Close menu"
              title="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Mobile Quick Action Strip */}
          <div className="mobile-quick-strip">
            <a href="tel:+919071535535" className="quick-action-pill call" onClick={closeMenu}>
              <Phone size={13} />
              <span>Call Hotline</span>
            </a>
            <a 
              href="https://wa.me/9071535535" 
              target="_blank" 
              rel="noreferrer" 
              className="quick-action-pill whatsapp"
              onClick={closeMenu}
            >
              <MessageSquare size={13} />
              <span>WhatsApp</span>
            </a>
            <button onClick={() => { closeMenu(); openTrackShipment(); }} className="quick-action-pill track" type="button">
              <Truck size={13} />
              <span>Track</span>
            </button>
          </div>

          {/* Mobile Navigation Links */}
          <div className="mobile-nav-scroll">
            <ul className="mobile-nav-links">
              <li>
                <NavLink 
                  to="/" 
                  end
                  onClick={closeMenu} 
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <HomeIcon size={16} />
                  <span>Home</span>
                </NavLink>
              </li>

              {/* Expandable Services Accordion */}
              <li className="mobile-accordion-item">
                <button 
                  type="button"
                  className="mobile-accordion-toggle"
                  onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                  aria-expanded={mobileServicesOpen}
                >
                  <div className="accordion-label">
                    <Building2 size={16} aria-hidden="true" />
                    <span>Relocation Services</span>
                  </div>
                  <ChevronDown size={15} className={`chevron ${mobileServicesOpen ? "rotate" : ""}`} aria-hidden="true" />
                </button>

                {mobileServicesOpen && (
                  <div className="mobile-services-list">
                    {servicesList.map((srv) => {
                      const Icon = srv.icon;
                      const targetPath = srv.id === "intracity" ? "/within-city" : "/#services";
                      return (
                        <Link
                          key={srv.id}
                          to={targetPath}
                          className="mobile-service-subitem"
                          onClick={(e) => {
                            if (srv.id === "intracity") {
                              closeMenu();
                            } else {
                              e.preventDefault();
                              closeMenu();
                              scrollToSection("services");
                            }
                          }}
                        >
                          <div className="subitem-icon" style={{ color: srv.color }}>
                            <Icon size={14} />
                          </div>
                          <div className="subitem-info">
                            <span className="subitem-title">{srv.title}</span>
                            <span className="subitem-tag">{srv.tag}</span>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </li>

              <li>
                <NavLink 
                  to="/within-city" 
                  onClick={closeMenu} 
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Truck size={16} />
                  <span>Within-City Bangalore</span>
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/faq" 
                  onClick={closeMenu} 
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <HelpCircle size={16} />
                  <span>Frequently Asked Questions</span>
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/about" 
                  onClick={closeMenu} 
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Building2 size={16} />
                  <span>About Us</span>
                </NavLink>
              </li>

              <li>
                <NavLink 
                  to="/contact" 
                  onClick={closeMenu} 
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  <Phone size={16} />
                  <span>Contact Support</span>
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Bottom Actions */}
          <div className="mobile-actions">
            <button type="button" className="mobile-quote-btn" onClick={() => { closeMenu(); handleQuoteClick(); }}>
              <span>Get Free Instant Quote</span>
            </button>

            {!user ? (
              <button type="button" className="mobile-login-btn" onClick={() => { closeMenu(); openLogin(); }}>
                <LogIn size={15} />
                <span>Login / Register</span>
              </button>
            ) : (
              <div className="mobile-user-dropdown-wrap">
                <UserDropdown onLogout={handleLogoutFromDropdown} />
              </div>
            )}
          </div>
        </nav>
      </div>

      {/* LOGIN MODAL */}
      {isLoginModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Login"
          onClick={() => setIsLoginModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1300,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "600px",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#ffffff",
              borderRadius: "12px",
              boxShadow: "0 24px 48px rgba(15, 23, 42, 0.25)",
            }}
          >
            <Suspense fallback={null}>
              <OtpLogin 
                onSuccess={() => {
                  setIsLoginModalOpen(false);
                }}
                onClose={() => setIsLoginModalOpen(false)}
              />
            </Suspense>
          </div>
        </div>
      )}

      {/* TRACK SHIPMENT MODAL */}
      {isTrackModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Track Shipment"
          onClick={() => setIsTrackModalOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1300,
            background: "rgba(15, 23, 42, 0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "16px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "900px",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "#ffffff",
              borderRadius: "12px",
              boxShadow: "0 24px 48px rgba(15, 23, 42, 0.25)",
            }}
          >
            <Suspense fallback={null}>
              <TrackShipment onClose={() => setIsTrackModalOpen(false)} />
            </Suspense>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;