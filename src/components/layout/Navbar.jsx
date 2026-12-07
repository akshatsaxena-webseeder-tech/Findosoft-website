import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "./Navbar.css";
import { ERP_URLS } from "../../config/siteConfig";
import { Link, NavLink } from "react-router";

const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // Close mobile menu when Escape is pressed.
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Close the menu when the viewport returns to desktop size.
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Main navigation">
        {/* Official GBR Findole Brand Logo */}
        <Link
          to="/"
          className="navbar__brand"
          aria-label="GBR Findole homepage"
          onClick={closeMenu}
        >
          <img
            src="/brand/logos/GBR%20Findole%20Logo.png"
            alt="GBR Findole - Management Consultants"
            className="navbar__logo"
            draggable="false"
          />
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setIsMenuOpen((previous) => !previous)}
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation Content */}
        <div
          id="primary-navigation"
          className={`navbar__content ${
            isMenuOpen ? "navbar__content--open" : ""
          }`}
        >
          {/* Navigation Links */}
          <div className="navbar__links">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.href}
                end={link.href === "/"}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? "navbar__link--active" : ""}`
                }
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="navbar__actions">
            <a
              href={ERP_URLS.login}
              className="button button-secondary navbar__login"
              onClick={closeMenu}
            >
              Login
            </a>

            <a
              href={ERP_URLS.signup}
              className="button button-primary navbar__trial"
              onClick={closeMenu}
            >
              Start Free Trial
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;