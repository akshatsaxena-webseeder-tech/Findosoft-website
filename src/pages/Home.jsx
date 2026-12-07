import { Link } from "react-router";

import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Store,
  PackageCheck,
  BarChart3,
  Boxes,
  FileText,
  ShoppingCart,
  ReceiptText,
  ShieldCheck,
  Keyboard,
  Link2,
  CheckCircle2,
  ClipboardCheck,
  Settings2,
  Search,
} from "lucide-react";

import { ERP_URLS } from "../config/siteConfig";

import DashboardPreview from "../components/home/DashboardPreview";

import "./Home.css";

// ======================================
// WHO IS FINDOSOFT FOR?
// ======================================

const industries = [
  {
    icon: Building2,
    title: "Wholesale & Distribution",
    category: "B2B",
    description:
      "Manage proforma invoices, bulk orders, customer ledgers, credit and receivables from one place.",
    features: [
      "Proforma invoices",
      "Bulk order management",
      "Customer credit tracking",
    ],
  },
  {
    icon: Store,
    title: "Retail & Supermarkets",
    category: "B2C POS",
    description:
      "Speed up retail checkout with barcode search, multi-tab POS and flexible payment recording.",
    features: [
      "Multi-tab POS counter",
      "Barcode and SKU lookup",
      "Cash, card and bank payments",
    ],
  },
  {
    icon: PackageCheck,
    title: "FMCG & Batch Businesses",
    category: "Inventory",
    description:
      "Maintain batch accuracy with manufacturing dates, expiry tracking and FIFO stock deduction.",
    features: [
      "Batch and lot tracking",
      "FIFO stock deduction",
      "Low-stock and expiry alerts",
    ],
  },
];

// ======================================
// CORE FEATURE HIGHLIGHTS
// ======================================

const features = [
  {
    icon: BarChart3,
    number: "01",
    title: "Smart Dashboard & Live KPIs",
    description:
      "Monitor sales, receivables, payables, cash and bank inflows, stock value and six-month sales versus purchase trends.",
    tags: ["Business analytics", "Quick access"],
  },
  {
    icon: Boxes,
    number: "02",
    title: "Inventory, Batches & Expiry",
    description:
      "Manage product codes, batch and lot intake, manufacturing dates, expiry alerts, reorder thresholds and FIFO deduction.",
    tags: ["FIFO tracking", "Excel imports"],
  },
  {
    icon: FileText,
    number: "03",
    title: "B2B Invoicing & Proformas",
    description:
      "Create tax invoices, proformas and sales returns with four customizable invoice and print templates.",
    tags: ["Tax invoices", "Print templates"],
  },
  {
    icon: ReceiptText,
    number: "04",
    title: "High-Speed B2C POS",
    description:
      "Run multi-tab retail billing with barcode search, automatic FIFO batch stock locking and instant receipt printing.",
    tags: ["Multi-tab POS", "Thermal receipts"],
  },
  {
    icon: ShoppingCart,
    number: "05",
    title: "Purchases & Vendor Comparison",
    description:
      "Manage purchase orders, purchase bills, purchase returns and compare vendor quotations side by side.",
    tags: ["Purchase orders", "Vendor rates"],
  },
  {
    icon: ShieldCheck,
    number: "06",
    title: "UAE VAT, Accounts & Audit",
    description:
      "Configure VAT rates, manage account and bank ledgers, filter by UAE calendar year and track account-level activity.",
    tags: ["VAT-ready", "Audit trails"],
  },
];

// ======================================
// DESIGNED FOR SPEED & CONTROL
// ======================================

const capabilities = [
  {
    icon: Settings2,
    title: "Munim-Style Power Tables",
    description:
      "Work efficiently with flexible data tables designed for day-to-day business operations.",
    points: [
      "Drag-and-drop column reordering",
      "Show or hide columns",
      "Adjustable row density",
      "Fullscreen mode with Esc to exit",
      "Multi-filter toolbars",
    ],
  },
  {
    icon: Keyboard,
    title: "Multi-Company Management",
    description:
      "Switch between multiple companies from one account and quickly find records across your workspace.",
    points: [
      "Multiple company switching",
      "Global Ctrl+K search",
      "Quick access to business records",
    ],
  },
  {
    icon: Link2,
    title: "Interlinked Records",
    description:
      "Navigate connected business records without having to search through disconnected modules.",
    points: [
      "Customer and vendor details",
      "Manufacturer and product history",
      "Connected invoice records",
    ],
  },
];

// ======================================
// HOW IT WORKS
// ======================================

const onboardingSteps = [
  {
    number: "01",
    icon: Building2,
    title: "Create Your Account",
    description:
      "Sign up on the findoSoft ERP portal and activate your one-company free trial.",
  },
  {
    number: "02",
    icon: ClipboardCheck,
    title: "Set Up Your Company",
    description:
      "Complete the guided setup checklist, configure your company profile, TRN, VAT slabs, invoice prefixes and bank ledgers.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Start Billing & Tracking",
    description:
      "Issue B2B invoices, run your POS counter, track stock batches and monitor your business operations.",
  },
];

// ======================================
// HOMEPAGE
// ======================================

function Home() {
  return (
    <main className="home-page">

      {/* ==================================
          SECTION 1: HERO
      ================================== */}

      <section className="home-hero">

        <div className="container home-hero__grid">

          <div className="home-hero__content">

            <div className="home-hero__badge">
              <span className="home-hero__badge-dot" />

              Built for UAE & GCC Businesses

              <span className="home-hero__badge-divider">|</span>

              VAT-Ready ERP
            </div>

            <h1>
              Run Your Entire Business.

              <span>
                All in One Place.
              </span>
            </h1>

            <p className="home-hero__description">
              From B2B invoicing and stock batches to B2C POS,
              findoSoft brings inventory, expiry tracking, billing, purchases,
              accounting and audit trails together in one
              fast cloud workspace.
            </p>

            <div className="home-hero__actions">

              <a
                href={ERP_URLS.signup}
                className="button button-primary home-hero__primary"
              >
                Start Your Free Trial
                <ArrowUpRight size={19} />
              </a>

              <a
                href={ERP_URLS.login}
                className="button button-secondary home-hero__secondary"
              >
                Company Login
                <ArrowRight size={17} />
              </a>

            </div>

            <div className="home-hero__trust">

              <span>
                <CheckCircle2 size={15} />
                1-company free trial
              </span>

              <span>
                <CheckCircle2 size={15} />
                No credit card required
              </span>

              <span>
                <CheckCircle2 size={15} />
                Ready in 2 minutes
              </span>

            </div>

            <div className="home-hero__regional">
              <span className="home-hero__regional-icon">
                <ShieldCheck size={18} />
              </span>

              <div>
                <strong>Built for regional business operations</strong>
                <span>UAE VAT-ready workflows and AED formatting</span>
              </div>
            </div>

          </div>

          <div className="home-hero__visual">
            <DashboardPreview />
          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 2: INDUSTRIES
      ================================== */}

      <section className="home-industries home-section">

        <div className="container">

          <div className="section-header text-center">
            <span className="eyebrow">
              One ERP. Different Business Needs.
            </span>

            <h2 className="section-title">
              Who Is findoSoft For?
            </h2>

            <p className="section-description">
              One connected business workspace for wholesale,
              retail and batch-tracked operations.
            </p>
          </div>

          <div className="industry-grid">

            {industries.map((industry) => {
              const Icon = industry.icon;

              return (
                <article
                  className="industry-card card"
                  key={industry.title}
                >

                  <div className="industry-card__top">

                    <div className="industry-card__icon">
                      <Icon size={25} />
                    </div>

                    <span className="industry-card__category">
                      {industry.category}
                    </span>

                  </div>

                  <h3>{industry.title}</h3>

                  <p>{industry.description}</p>

                  <ul className="industry-card__features">
                    {industry.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={15} />
                        {feature}
                      </li>
                    ))}
                  </ul>

                </article>
              );
            })}

          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 3: CORE FEATURES
      ================================== */}

      <section className="home-features home-section" id="core-features">

        <div className="container">

          <div className="section-header">

            <span className="eyebrow">
              Everything Connected
            </span>

            <h2 className="section-title">
              Everything Your Business Needs.
              <span className="heading-accent">
                One Smart ERP.
              </span>
            </h2>

            <p className="section-description">
              Bring your daily business operations together
              with connected tools for sales, inventory,
              purchasing, POS and accounting.
            </p>

          </div>

          <div className="feature-grid">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="feature-card card card-hover"
                  key={feature.number}
                >

                  <div className="feature-card__top">

                    <div className="feature-card__icon">
                      <Icon size={23} />
                    </div>

                    <span className="feature-card__number">
                      {feature.number}
                    </span>

                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                  <div className="feature-card__tags">
                    {feature.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                </article>
              );
            })}

          </div>

          <div className="home-features__action">
            <Link to="/features" className="home-text-link">
              Explore all features
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 4: SPEED & CONTROL
      ================================== */}

      <section className="home-control home-section">

        <div className="container">

          <div className="section-header text-center">

            <span className="eyebrow home-control__eyebrow">
              Built for Productivity
            </span>

            <h2 className="section-title home-control__title">
              Designed for Speed & Control.
            </h2>

            <p className="section-description home-control__description">
              Less time navigating. More control over your
              everyday business operations.
            </p>

          </div>

          <div className="control-grid">

            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <article
                  className="control-card"
                  key={capability.title}
                >

                  <div className="control-card__header">

                    <div className="control-card__icon">
                      <Icon size={25} />
                    </div>

                    <span>
                      0{index + 1}
                    </span>

                  </div>

                  <h3>{capability.title}</h3>

                  <p>{capability.description}</p>

                  <ul>
                    {capability.points.map((point) => (
                      <li key={point}>
                        <CheckCircle2 size={15} />
                        {point}
                      </li>
                    ))}
                  </ul>

                </article>
              );
            })}

          </div>

          <div className="control-command">

            <div className="control-command__icon">
              <Search size={20} />
            </div>

            <div>
              <strong>Find what you need, faster.</strong>
              <span>Use global search with Ctrl + K.</span>
            </div>

            <kbd>Ctrl</kbd>
            <span className="control-command__plus">+</span>
            <kbd>K</kbd>

          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 5: HOW IT WORKS
      ================================== */}

      <section className="home-steps home-section">

        <div className="container">

          <div className="section-header text-center">

            <span className="eyebrow">
              Getting Started
            </span>

            <h2 className="section-title">
              Get Started in Three Simple Steps.
            </h2>

            <p className="section-description">
              Move from signup to managing your business
              with a guided onboarding experience.
            </p>

          </div>

          <div className="steps-grid">

            {onboardingSteps.map((step) => {
              const Icon = step.icon;

              return (
                <article
                  className="step-card"
                  key={step.number}
                >

                  <div className="step-card__top">

                    <div className="step-card__icon">
                      <Icon size={24} />
                    </div>

                    <span>{step.number}</span>

                  </div>

                  <h3>{step.title}</h3>

                  <p>{step.description}</p>

                </article>
              );
            })}

          </div>

          <div className="home-steps__action">
            <a
              href={ERP_URLS.signup}
              className="button button-primary"
            >
              Launch Free Trial Now
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 6: FINAL CTA
      ================================== */}

      <section className="home-final-cta">

        <div className="container">

          <div className="home-final-cta__inner">

            <div className="home-final-cta__content">

              <span className="home-final-cta__badge">
                Your Business. Better Connected.
              </span>

              <h2>
                Ready to simplify your inventory,
                billing and accounts?
              </h2>

              <p>
                Bring your business operations together
                with findoSoft's connected cloud ERP.
              </p>

            </div>

            <div className="home-final-cta__actions">

              <a
                href={ERP_URLS.signup}
                className="button home-final-cta__primary"
              >
                Start Free Trial
                <ArrowUpRight size={18} />
              </a>

              <a
                href={ERP_URLS.login}
                className="button home-final-cta__secondary"
              >
                Login to Your Company
                <ArrowRight size={17} />
              </a>

            </div>

            <div className="home-final-cta__decoration" />

          </div>

        </div>

      </section>

    </main>
  );
}

export default Home;