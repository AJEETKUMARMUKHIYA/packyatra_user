import React from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import FixedMovingForm from "../sections/FixedMovingForm";
import heroBannerImg from "../assets/images/packyatra_hero_banner_branded_1795929077958.webp";
import heroBannerMobileImg from "../assets/images/packyatra_hero_banner_mobile.webp";
import "../styles/Home.css";

const RouteHeroBanner = ({
  id = "route-hero",
  ariaLabel = "PackYatra Relocation Overview",
  breadcrumbs = [],
  kicker,
  title,
  subtitle,
  slogan = null,
  imageAlt = "PackYatra relocation crew wrapping furniture and loading boxes into a sealed container truck",
  isModalOpen,
  formProps,
  formKey,
  metrics = [],
  highlights = [],
  extraLinks = null,
}) => {
  return (
    <section className="hero-banner-shell" id={id} aria-label={ariaLabel}>
      <div className="hero-banner-stage">
        <img
          src={heroBannerImg}
          srcSet={`${heroBannerMobileImg} 768w, ${heroBannerImg} 1120w`}
          sizes="100vw"
          alt={imageAlt}
          width="1120"
          height="625"
          fetchpriority="high"
          decoding="async"
          referrerPolicy="no-referrer"
          className="hero-banner-bg"
        />
        <div className="hero-banner-scrim" aria-hidden="true" />

        <div className="hero-banner-copy">
          {breadcrumbs.length > 0 && (
            <nav className="route-hero-breadcrumb" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, idx) => (
                <React.Fragment key={`${crumb.path || crumb.name}-${idx}`}>
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.path && idx < breadcrumbs.length - 1 ? (
                    <Link to={crumb.path}>{crumb.name}</Link>
                  ) : (
                    <span className="route-hero-breadcrumb-current">{crumb.name}</span>
                  )}
                </React.Fragment>
              ))}
            </nav>
          )}

          {kicker && <div className="hero-banner-kicker">{kicker}</div>}
          <h1 className="hero-banner-title">{title}</h1>
          {subtitle && <p className="hero-banner-subtitle">{subtitle}</p>}
          {slogan && <p className="hero-banner-slogan">{slogan}</p>}
        </div>
      </div>

      {/* Overlapping Horizontal Quote Widget */}
      <div className="hero-quote-dock-wrap">
        <FixedMovingForm key={formKey} variant="banner" {...formProps} />
      </div>

      {/* Clean SLA & Trust Metrics Strip + Route Highlights directly below quote dock */}
      <div className="hero-proof-band">
        {metrics.length > 0 && (
          <div className="hero-proof-grid">
            {metrics.map((metric, idx) => (
              <div className="hero-proof-item" key={idx}>
                <div>
                  <div
                    className="hero-proof-value"
                    style={metric.color ? { color: metric.color } : undefined}
                  >
                    {metric.value}
                  </div>
                  <div className="hero-proof-label">{metric.label}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(highlights.length > 0 || extraLinks) && (
          <div className="route-hero-subband">
            {highlights.length > 0 && (
              <div className="route-hero-highlights">
                {highlights.map((point, idx) => (
                  <div className="route-hero-highlight-item" key={idx}>
                    <FontAwesomeIcon
                      icon={faCheck}
                      className="route-hero-highlight-icon"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            )}

            {extraLinks && <div className="route-hero-actions">{extraLinks}</div>}
          </div>
        )}
      </div>
    </section>
  );
};

export default React.memo(RouteHeroBanner);
