import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import {
  SITE_CONFIG,
  ERP_URLS,
  PUBLIC_ROUTES,
} from "../../config/siteConfig";

import "./Footer.css";

import { Link } from "react-router";

// Footer navigation data

const PRODUCT_LINKS = [
  { label: "All Features", href: PUBLIC_ROUTES.features },
  { label: "B2B Billing", href: "/features#b2b-invoicing" },
  { label: "B2C POS", href: "/features#b2b-invoicing" },
  { label: "Inventory & Batches", href: "/features#inventory-batches" },
  { label: "Accounting & VAT", href: "/features#accounting-vat" },
  { label: "Audit Logs", href: "/features#audit-logs" },
];

const COMPANY_LINKS = [
  { label: "About Us", href: PUBLIC_ROUTES.about },
  { label: "Pricing & Free Trial", href: PUBLIC_ROUTES.pricing },
  { label: "Contact Us", href: PUBLIC_ROUTES.contact },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: PUBLIC_ROUTES.privacy },
  { label: "Terms of Service", href: PUBLIC_ROUTES.terms },
];

// Reusable footer column

function FooterColumn({ title, links }) {
  return (
    <div className="footer__column">
      <h3 className="footer__heading">{title}</h3>

      <ul className="footer__link-list">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.href}
              className="footer__link"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Main Footer

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">

      <div className="container">

        {/* Main Footer Grid */}

        <div className="footer__grid">

          {/* 1. Brand Column */}

          <div className="footer__brand">

            <Link
              to={PUBLIC_ROUTES.home}
              className="footer__logo"
              aria-label="findoSoft homepage"
            >
              <img
                src="/brand/logos/Findole%20Logo.png"
                alt="Findole logo"
                className="footer__logo-image"
                draggable="false"
              />
            </Link>

            <p className="footer__description">
              {SITE_CONFIG.tagline}
            </p>

            <div className="footer__contact">

              <div className="footer__contact-item">
                <Mail size={17} aria-hidden="true" />

                <div>
                  <span>Email</span>
                  <p>{SITE_CONFIG.supportEmail}</p>
                </div>
              </div>

              <div className="footer__contact-item">
                <Phone size={17} aria-hidden="true" />

                <div>
                  <span>Phone / WhatsApp</span>
                  <p>{SITE_CONFIG.supportPhone}</p>
                </div>
              </div>

              <div className="footer__contact-item">
                <MapPin size={17} aria-hidden="true" />

                <div>
                  <span>Location</span>
                  <p>{SITE_CONFIG.location}</p>
                </div>
              </div>

            </div>
          </div>

          {/* 2. Product Column */}

          <FooterColumn
            title="Product"
            links={PRODUCT_LINKS}
          />

          {/* 3. Company Column */}

          <FooterColumn
            title="Company"
            links={COMPANY_LINKS}
          />

          {/* 4. Portal Access Column */}

          <div className="footer__column">

            <h3 className="footer__heading">
              Portal Access
            </h3>

            <div className="footer__portal-links">

              <a
                href={ERP_URLS.login}
                className="footer__portal-link"
              >
                Company Login
                <ArrowUpRight size={15} />
              </a>

              <a
                href={ERP_URLS.signup}
                className="footer__portal-link footer__portal-link--primary"
              >
                Start Free Trial
                <ArrowUpRight size={15} />
              </a>

            </div>

            <p className="footer__portal-note">
              Access your existing findoSoft ERP account
              through our secure company portal.
            </p>

          </div>

          {/* 5. Legal Column */}

          <FooterColumn
            title="Legal"
            links={LEGAL_LINKS}
          />

        </div>

        {/* Footer Bottom */}

        <div className="footer__bottom">

          <p className="footer__copyright">
            © {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>

          <p className="footer__bottom-note">
            Built for businesses across UAE & GCC.
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;