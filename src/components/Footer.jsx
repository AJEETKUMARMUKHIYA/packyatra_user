import React from "react";
import { Link } from "react-router-dom";
import { 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  Clock, 
  Truck, 
  HelpCircle 
} from "lucide-react";
import PackYatraLogo from "./PackYatraLogo.jsx";
import "../styles/Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-top-wave"></div>
      
      <div className="footer-container">
        {/* COLUMN 1: BRAND PLATFORM */}
        <div className="footer-box brand-col">
          <button
            type="button"
            className="footer-logo-container"
            aria-label="Scroll to top of PackYatra"
            style={{ background: "transparent", border: "none", padding: 0, textAlign: "left", cursor: "pointer" }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <PackYatraLogo height={52} isDark={true} />
          </button>
          
          <p className="footer-description">
            India's most premium, transparent, and technology-driven relocation partner. 
            We make shifting stress-free, secure, and fully insured.
          </p>

          {/* Trust Badge */}
          <div className="footer-trust-badge">
            <ShieldCheck className="trust-icon" size={16} />
            <span>100% Safe & Insured Shifting</span>
          </div>

          {/* Social Media Links */}
          <div className="footer-social">
            <a href="https://wa.me/9071535535" target="_blank" rel="noreferrer" aria-label="PackYatra WhatsApp" className="social-icon wa">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.13c-.25.7-1.45 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41.01.59.01.19 0 .44-.07.69.53.25.61.86 2.1.94 2.25.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.39-.45.53-.15.15-.31.32-.13.62.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.48 1.53.3.15.48.13.66-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.22.58.35.08.13.08.73-.17 1.43z" />
              </svg>
            </a>
            <a href="https://www.facebook.com/profile.php?id=61588337520152" target="_blank" rel="noreferrer" aria-label="PackYatra Facebook" className="social-icon fb">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/pack.yatra?utm_source=qr&igsh=MXMwdXo1cTh6MGg3eQ==" target="_blank" rel="noreferrer" aria-label="PackYatra Instagram" className="social-icon ig">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>

          {/* Google Customer Reviews Badge */}
          <a 
            href="https://www.google.com/search?q=PackYatra+Packers+and+Movers+Reviews" 
            target="_blank" 
            rel="noopener noreferrer"
            title="View PackYatra Google Reviews"
            className="footer-google-reviews"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "24px",
              padding: "8px 14px",
              background: "rgba(255, 255, 255, 0.04)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
              textDecoration: "none",
              color: "#ffffff",
              transition: "all 0.2s"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
              e.currentTarget.style.borderColor = "rgba(66, 133, 244, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
            }}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" style={{ display: "block" }} aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: "11px", color: "#cbd5e1", fontWeight: "500", lineHeight: "1" }}>Rated on Google</div>
              <div style={{ fontSize: "13px", fontWeight: "700", display: "flex", alignItems: "center", gap: "4px", marginTop: "3px" }}>
                <span>4.9 / 5</span>
                <span style={{ color: "#fbc02d" }} aria-hidden="true">★★★★★</span>
              </div>
            </div>
          </a>
        </div>

        {/* COLUMN 2: SERVICES OFFERED */}
        <div className="footer-box links-col">
          <h3>Our Services</h3>
          <ul className="footer-links">
            <li>
              <Link to="/within-city">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Within-City Bangalore</span>
              </Link>
            </li>
            <li>
              <Link to="/household-shifting">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Household Shifting</span>
              </Link>
            </li>
            <li>
              <Link to="/office-relocation">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Office Relocation</span>
              </Link>
            </li>
            <li>
              <Link to="/car-transport">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Car Transport</span>
              </Link>
            </li>
            <li>
              <Link to="/car-shifting">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Car Shifting</span>
              </Link>
            </li>
            <li>
              <Link to="/bike-transport">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Bike Transport</span>
              </Link>
            </li>
            <li>
              <Link to="/storage-warehouse">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Storage &amp; Warehousing</span>
              </Link>
            </li>
            <li>
              <Link to="/packers-and-movers-charges-india">
                <ArrowRight size={12} className="arrow-icon" />
                <span>India Shifting Charges</span>
              </Link>
            </li>
            <li>
              <Link to="/packers-and-movers-bangalore-charges">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Bangalore Shifting Charges</span>
              </Link>
            </li>
            <li>
              <Link to="/pg-hostel-shifting-bangalore">
                <ArrowRight size={12} className="arrow-icon" />
                <span>PG &amp; Hostel Shifting</span>
              </Link>
            </li>
            <li>
              <Link to="/mini-truck-shifting-bangalore">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Mini Truck Shifting</span>
              </Link>
            </li>
            <li>
              <Link to="/iba-approved-packers-and-movers-bangalore">
                <ArrowRight size={12} className="arrow-icon" />
                <span>IBA Approved Movers</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* COLUMN 3: CORPORATE LINKS */}
        <div className="footer-box links-col">
          <h3>Company</h3>
          <ul className="footer-links">
            <li>
              <Link to="/about">
                <ArrowRight size={12} className="arrow-icon" />
                <span>About Us</span>
              </Link>
            </li>
            <li>
              <Link to="/contact">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Contact Support</span>
              </Link>
            </li>
            <li>
              <Link to="/faq">
                <ArrowRight size={12} className="arrow-icon" />
                <span>FAQs</span>
              </Link>
            </li>
            <li>
              <Link to="/terms-and-conditions">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Terms &amp; Conditions</span>
              </Link>
            </li>
            <li>
              <Link to="/refund-policy">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Refund Policy</span>
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy">
                <ArrowRight size={12} className="arrow-icon" />
                <span>Privacy Policy</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* COLUMN 4: DIRECT CONTACT DETAILED */}
        <div className="footer-box contact-col">
          <h3>Get in Touch</h3>
          
          <div className="footer-contact-items">
            <a href="tel:08047291107" className="footer-contact-card">
              <div className="contact-card-icon">
                <Phone size={16} />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Call Customer Care</span>
                <span className="contact-value">08047291107</span>
              </div>
            </a>

            <a href="mailto:info@packyatra.com" className="footer-contact-card">
              <div className="contact-card-icon">
                <Mail size={16} />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Email Support</span>
                <span className="contact-value">info@packyatra.com</span>
              </div>
            </a>

            <div className="footer-contact-card non-clickable">
              <div className="contact-card-icon">
                <MapPin size={16} />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Corporate Office</span>
                <span className="contact-value address-text">
                  122, 4th Main, 1st Stage, 1st Phase, West of Chord Road, Manjunath Nagar, Bangalore - 560010
                </span>
              </div>
            </div>

            <div className="footer-contact-card non-clickable">
              <div className="contact-card-icon timeline">
                <Clock size={16} />
              </div>
              <div className="contact-card-text">
                <span className="contact-label">Working Hours</span>
                <span className="contact-value">Mon - Sun: 24/7 Support Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* POPULAR RELOCATION CORRIDORS HUB STRIP */}
      <div className="footer-corridors-bar">
        <div className="footer-corridors-container">
          <span className="footer-corridors-label">Top Relocation Hubs:</span>
          <div className="footer-corridors-links">
            <Link to="/within-city">Within-City Bangalore</Link>
            <Link to="/hyderabad-to-bangalore">Hyderabad to Bangalore</Link>
            <Link to="/mumbai-to-bangalore">Mumbai to Bangalore</Link>
            <Link to="/pune-to-bangalore">Pune to Bangalore</Link>
            <Link to="/maharashtra-to-bangalore">Maharashtra to Bangalore</Link>
            <Link to="/delhi-to-bangalore">Delhi to Bangalore</Link>
            <Link to="/chennai-to-bangalore">Chennai to Bangalore</Link>
            <Link to="/kolkata-to-bangalore">Kolkata to Bangalore</Link>
            <Link to="/west-bengal-to-bangalore">West Bengal to Bangalore</Link>
            <Link to="/patna-to-bangalore">Patna to Bangalore</Link>
            <Link to="/bihar-to-bangalore">Bihar to Bangalore</Link>
            <Link to="/up-to-bangalore">Uttar Pradesh to Bangalore</Link>
            <Link to="/tamil-nadu-to-bangalore">Tamil Nadu to Bangalore</Link>
            <Link to="/telangana-to-bangalore">Telangana to Bangalore</Link>
            <Link to="/kerala-to-bangalore">Kerala to Bangalore</Link>
            <Link to="/jharkhand-to-bangalore">Jharkhand to Bangalore</Link>
            <Link to="/goa-to-bangalore">Goa to Bangalore</Link>
            <Link to="/gujarat-to-bangalore">Gujarat to Bangalore</Link>
            <Link to="/odisha-to-bangalore">Odisha to Bangalore</Link>
            <Link to="/packers-and-movers-patna">Packers &amp; Movers Patna</Link>
            <Link to="/packers-and-movers-ranchi">Packers &amp; Movers Ranchi</Link>
            <Link to="/packers-and-movers-delhi">Packers &amp; Movers Delhi</Link>
            <Link to="/packers-and-movers-hubli">Packers &amp; Movers Hubli</Link>
            <Link to="/packers-and-movers-kochi">Packers &amp; Movers Kochi</Link>
            <Link to="/packers-and-movers-coimbatore">Packers &amp; Movers Coimbatore</Link>
            <Link to="/packers-and-movers-jharkhand">Packers &amp; Movers Jharkhand</Link>
            <Link to="/packers-and-movers-bihar">Packers &amp; Movers Bihar</Link>
            <Link to="/packers-and-movers-uttar-pradesh">Packers &amp; Movers UP</Link>
            <Link to="/packers-and-movers-west-bengal">Packers &amp; Movers West Bengal</Link>
            <Link to="/packers-and-movers-tamil-nadu">Packers &amp; Movers Tamil Nadu</Link>
            <Link to="/packers-and-movers-maharashtra">Packers &amp; Movers Maharashtra</Link>
            <Link to="/packers-and-movers-karnataka">Packers &amp; Movers Karnataka</Link>
            <Link to="/packers-and-movers-telangana">Packers &amp; Movers Telangana</Link>
            <Link to="/packers-and-movers-kerala">Packers &amp; Movers Kerala</Link>
            <Link to="/packers-and-movers-gujarat">Packers &amp; Movers Gujarat</Link>
            <Link to="/packers-and-movers-rajasthan">Packers &amp; Movers Rajasthan</Link>
            <Link to="/packers-and-movers-odisha">Packers &amp; Movers Odisha</Link>
            <Link to="/packers-and-movers-goa">Packers &amp; Movers Goa</Link>
            <Link to="/delhi-to-mumbai-packers-and-movers">Delhi to Mumbai</Link>
            <Link to="/mumbai-to-pune-packers-and-movers">Mumbai to Pune</Link>
            <Link to="/hyderabad-to-pune-packers-and-movers">Hyderabad to Pune</Link>
            <Link to="/patna-to-delhi-packers-and-movers">Patna to Delhi</Link>
            <Link to="/kolkata-to-delhi-packers-and-movers">Kolkata to Delhi</Link>
            <Link to="/packers-and-movers-charges-india">India Shifting Charges</Link>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <div className="footer-bottom-left">
            <span className="copyright-text">
              © {currentYear} <strong>PackYatra Relocation Pvt. Ltd.</strong> All Rights Reserved.
            </span>
          </div>
          <div className="footer-bottom-right">
            <div className="footer-legal-links">
              <Link to="/terms-and-conditions">Terms</Link>
              <span className="legal-dot">•</span>
              <Link to="/refund-policy">Payments</Link>
              <span className="legal-dot">•</span>
              <Link to="/privacy-policy">Privacy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default React.memo(Footer);
