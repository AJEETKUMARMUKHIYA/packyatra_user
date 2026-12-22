import React from "react";
import {
  BadgePercent,
  CheckCircle2,
  CalendarSync,
  Wrench,
  PackageCheck,
  MapPin,
  Headset,
  FilePenLine,
  Puzzle,
  ArrowUpToLine,
  RotateCcw,
  ArrowRight,
} from "lucide-react";
import "../styles/WhyChoosePackYatra.css";

const WhyChoosePackYatra = () => {
  const scrollToQuote = () => {
    const el = document.querySelector(".fixed-form") || document.getElementById("home");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section id="why-choose-packyatra" className="why-choose-section" aria-label="Why Choose PackYatra">
      <div className="why-choose-container">

        {/* Section Header */}
        <div className="why-choose-header">
          <div className="why-choose-eyebrow">
            The PackYatra Assurance
          </div>
          <h2 className="why-choose-title">
            Built for Stress-Free, Reliable Relocation
          </h2>
          <p className="why-choose-subtitle">
            Every household, apartment, and enterprise move is backed by transparent pricing, bonded crews, and flexible scheduling.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="why-choose-grid">

          {/* 1. Economical prices */}
          <div className="why-card why-col-economical">
            <div className="why-icon-box">
              <BadgePercent size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Economical prices</h3>
            <p className="why-card-desc">
              Transparent upfront pricing with zero hidden surcharges or surprise fees.
            </p>
            <span className="why-card-meta">Best Rates</span>
          </div>

          {/* 2. On time shifting */}
          <div className="why-card why-col-ontime">
            <div className="why-icon-box">
              <CheckCircle2 size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">On time shifting</h3>
            <p className="why-card-desc">
              Punctual arrival windows and GPS-monitored routes for on-schedule delivery.
            </p>
            <span className="why-card-meta tabular-nums">99.8% SLA</span>
          </div>

          {/* 3. Free reschedule at any time */}
          <div className="why-card why-col-reschedule">
            <div className="why-icon-box">
              <CalendarSync size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Free reschedule at any time</h3>
            <p className="why-card-desc">
              Change your moving date whenever your plans adjust with zero penalty fees.
            </p>
            <span className="why-card-meta">Zero Penalty</span>
          </div>

          {/* 4. Uninstallation & installation of electrical items */}
          <div className="why-card why-col-electrical">
            <div className="why-icon-box">
              <Wrench size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">
              Uninstallation & installation of electrical items by professionals
            </h3>
            <p className="why-card-desc">
              Certified technicians handle split AC unmounting, TV wall bracket mounts, geysers, and modular fixtures safely.
            </p>
            <span className="why-card-meta">Certified Technicians</span>
          </div>

          {/* 5. Damage proof packaging */}
          <div className="why-card why-col-damageproof">
            <div className="why-icon-box">
              <PackageCheck size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Damage proof packaging</h3>
            <p className="why-card-desc">
              Industrial 5-ply cartons, multi-layer bubble wrap, foam corner guards, and sealed stretch wrap.
            </p>
            <span className="why-card-meta">Multi-Layer Defense</span>
          </div>

          {/* 6. CENTER HIGHLIGHT CARD: Why choose PackYatra */}
          <div className="why-card why-card-center why-col-center">
            <div className="why-icon-box why-icon-box-primary">
              <MapPin size={24} strokeWidth={2.2} />
            </div>
            <h3 className="why-card-title">Why choose PackYatra</h3>
            <p className="why-card-desc">
              India's tech-enabled relocation fleet. Verified in-house crew, insured transit, and 4.9★ Google satisfaction.
            </p>
            <button
              type="button"
              onClick={scrollToQuote}
              className="why-card-center-cta"
              title="Get an instant transparent price quote"
            >
              <span>Get Instant Quote</span>
              <ArrowRight size={14} />
            </button>
          </div>

          {/* 7. 24/7 support */}
          <div className="why-card why-col-support">
            <div className="why-icon-box">
              <Headset size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">24/7 support</h3>
            <p className="why-card-desc">
              Dedicated move captain on direct hotline and live WhatsApp support.
            </p>
            <span className="why-card-meta">Direct Hotline</span>
          </div>

          {/* 8. Edit booking any time */}
          <div className="why-card why-col-editbooking">
            <div className="why-icon-box">
              <FilePenLine size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Edit booking any time</h3>
            <p className="why-card-desc">
              Modify inventory items or update addresses anytime before transit.
            </p>
            <span className="why-card-meta">Self-Serve Portal</span>
          </div>

          {/* 9. Add ons for extra ease */}
          <div className="why-card why-col-addons">
            <div className="why-icon-box">
              <Puzzle size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Add ons for extra ease</h3>
            <p className="why-card-desc">
              Custom wooden crating for art & marble, premium unpacking, and comprehensive insurance riders.
            </p>
            <span className="why-card-meta">Flexible Services</span>
          </div>

          {/* 10. Rope pulling services */}
          <div className="why-card why-col-ropepulling">
            <div className="why-icon-box">
              <ArrowUpToLine size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">Rope pulling services</h3>
            <p className="why-card-desc">
              Specialized balcony and high-rise pulley hoisting for oversized sofas, king mattresses & bulky furniture.
            </p>
            <span className="why-card-meta">Balcony Hoisting</span>
          </div>

          {/* 11. Free cancellation till 24 hours */}
          <div className="why-card why-col-cancellation">
            <div className="why-icon-box">
              <RotateCcw size={22} strokeWidth={2} />
            </div>
            <h3 className="why-card-title">
              Free cancellation till 24 hours before shifting date
            </h3>
            <p className="why-card-desc">
              Plans changed? Enjoy a 100% instant full refund with zero questions asked and zero cancellation fees.
            </p>
            <span className="why-card-meta tabular-nums">100% Full Refund</span>
          </div>

        </div>

      </div>
    </section>
  );
};

export default React.memo(WhyChoosePackYatra);
