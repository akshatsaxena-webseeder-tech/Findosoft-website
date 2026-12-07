import {
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Zap,
  ShieldCheck,
  Globe,
  FileSpreadsheet,
  Boxes,
  Calculator,
  ReceiptText,
  Workflow,
  PackageCheck,
  Landmark,
  Clock3,
  Layers3,
} from "lucide-react";

import { ERP_URLS } from "../config/siteConfig";

import "./About.css";

// ==========================================
// WHY WE BUILT FINDOSOFT
// ==========================================

const reasons = [
  {
    icon: Clock3,
    number: "01",
    title: "Fast & Guided Onboarding",
    description:
      "Get started with guided company setup, demo data and Excel imports to simplify the initial setup process.",
    points: [
      "Guided setup checklist",
      "Demo data availability",
      "Excel-based data imports",
    ],
  },
  {
    icon: PackageCheck,
    number: "02",
    title: "Inventory & Batch Accuracy",
    description:
      "Bring more structure to stock management with batch records, FIFO consumption and expiry awareness.",
    points: [
      "Batch and lot tracking",
      "Manufacturing and expiry dates",
      "FIFO stock management",
    ],
  },
  {
    icon: Calculator,
    number: "03",
    title: "Organized Accounting",
    description:
      "Keep business financial records connected through account masters, ledgers, bank and cash management.",
    points: [
      "Chart of Accounts",
      "Bank and cash ledgers",
      "Configurable VAT settings",
    ],
  },
  {
    icon: ShieldCheck,
    number: "04",
    title: "Business Accountability",
    description:
      "Maintain visibility into company activity through account-level audit logs and recorded business actions.",
    points: [
      "Create and update activity",
      "Stock adjustment tracking",
      "Before-and-after context",
    ],
  },
];

// ==========================================
// OUR PILLARS
// ==========================================

const pillars = [
  {
    icon: Zap,
    number: "01",
    title: "Speed First",
    subtitle: "Work with less friction.",
    description:
      "Business software should make everyday tasks easier. findoSoft focuses on convenient access and efficient workflows.",
    features: [
      "Keyboard shortcuts with Ctrl + K",
      "Quick Access dashboard tiles",
      "Multi-tab retail POS",
    ],
    style: "speed",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Accountability",
    subtitle: "Keep business activity visible.",
    description:
      "Important company actions should be traceable. Account-level audit logs help maintain visibility into operational changes.",
    features: [
      "Actor and timestamp tracking",
      "Recorded create, update and delete actions",
      "Before-and-after context",
    ],
    style: "accountability",
  },
  {
    icon: Globe,
    number: "03",
    title: "Regional Fit",
    subtitle: "Designed around UAE workflows.",
    description:
      "Bring regional business requirements into everyday operations through UAE-focused financial settings and invoicing features.",
    features: [
      "UAE calendar financial year",
      "AED currency formatting",
      "TRN and VAT-ready invoicing",
    ],
    style: "regional",
  },
];

// ==========================================
// BUSINESS WORKFLOW DATA
// ==========================================

const businessAreas = [
  {
    icon: ReceiptText,
    title: "Sales & Billing",
    description:
      "Manage B2B invoices, proformas, retail POS billing and sales returns.",
  },
  {
    icon: Boxes,
    title: "Inventory Management",
    description:
      "Organize product records, batch intake, expiry information and FIFO tracking.",
  },
  {
    icon: Landmark,
    title: "Accounts & Finance",
    description:
      "Connect account masters, ledgers, cash, bank and configurable VAT settings.",
  },
];

// ==========================================
// STORY VISUAL
// ==========================================

function StoryVisual() {
  return (
    <div className="about-story-visual">

      <div className="story-visual__background-circle story-visual__circle-one" />
      <div className="story-visual__background-circle story-visual__circle-two" />

      <div className="story-visual__sheet">

        <div className="story-visual__sheet-header">
          <FileSpreadsheet size={18} />
          <strong>Disconnected Workflows</strong>
        </div>

        <div className="story-visual__sheet-content">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>

        <div className="story-visual__sheet-label">
          Separate records and spreadsheets
        </div>

      </div>

      <div className="story-visual__connector">
        <ArrowRight size={19} />
      </div>

      <div className="story-visual__platform">

        <div className="story-visual__platform-brand">
          <div>f</div>

          <span>
            <strong>findoSoft</strong>
            <small>Connected Business Workspace</small>
          </span>
        </div>

        <div className="story-visual__platform-grid">

          <div>
            <ReceiptText size={19} />
            <span>Sales</span>
          </div>

          <div>
            <Boxes size={19} />
            <span>Inventory</span>
          </div>

          <div>
            <Calculator size={19} />
            <span>Accounts</span>
          </div>

          <div>
            <ShieldCheck size={19} />
            <span>Audit</span>
          </div>

        </div>

        <div className="story-visual__platform-footer">
          <CheckCircle2 size={15} />
          Connected business operations
        </div>

      </div>

      <div className="story-visual__caption">
        <Workflow size={15} />
        One connected workspace for everyday business operations
      </div>

    </div>
  );
}

// ==========================================
// WHY WE BUILT SECTION
// ==========================================

function WhyWeBuilt() {
  return (
    <section className="about-why section" id="why-findosoft">

      <div className="container">

        <div className="section-header text-center">

          <span className="eyebrow">
            Why We Built findoSoft
          </span>

          <h2 className="section-title">
            Built Around the Realities of Business Operations.
          </h2>

          <p className="section-description">
            We focus on the everyday challenges of managing
            products, purchasing, billing and accounts
            across wholesale and retail operations.
          </p>

        </div>

        <div className="about-reasons-grid">

          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                className="about-reason-card"
                key={reason.number}
              >

                <div className="about-reason-card__top">

                  <div className="about-reason-card__icon">
                    <Icon size={24} />
                  </div>

                  <span>{reason.number}</span>

                </div>

                <h3>{reason.title}</h3>

                <p>{reason.description}</p>

                <ul>
                  {reason.points.map((point) => (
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

      </div>

    </section>
  );
}

// ==========================================
// PILLAR CARD
// ==========================================

function PillarCard({ pillar }) {
  const Icon = pillar.icon;

  return (
    <article
      className={`about-pillar-card about-pillar-card--${pillar.style}`}
    >

      <div className="about-pillar-card__top">

        <div className="about-pillar-card__icon">
          <Icon size={26} />
        </div>

        <span>{pillar.number}</span>

      </div>

      <span className="about-pillar-card__subtitle">
        {pillar.subtitle}
      </span>

      <h3>{pillar.title}</h3>

      <p>{pillar.description}</p>

      <ul>
        {pillar.features.map((feature) => (
          <li key={feature}>
            <CheckCircle2 size={16} />
            {feature}
          </li>
        ))}
      </ul>

    </article>
  );
}

// ==========================================
// OUR APPROACH SECTION
// ==========================================

function BusinessApproach() {
  return (
    <section className="about-approach section">

      <div className="container">

        <div className="section-header">

          <span className="eyebrow">
            One Connected Workspace
          </span>

          <h2 className="section-title">
            Your Business Operations.
            <span className="heading-accent">
              Working Together.
            </span>
          </h2>

          <p className="section-description">
            From customer transactions to stock management
            and financial records, findoSoft brings
            important business workflows into one system.
          </p>

        </div>

        <div className="about-approach-grid">

          {businessAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article
                className="about-approach-card"
                key={area.title}
              >

                <div className="about-approach-card__icon">
                  <Icon size={24} />
                </div>

                <h3>{area.title}</h3>

                <p>{area.description}</p>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

// ==========================================
// ABOUT PAGE
// ==========================================

function About() {
  return (
    <main className="about-page">

      {/* ==================================
          SECTION 1: ABOUT HERO
      ================================== */}

      <section className="about-hero">

        <div className="container about-hero__grid">

          <div className="about-hero__content">

            <span className="eyebrow">
              About findoSoft
            </span>

            <h1>
              Business Management,
              <span>Made More Connected.</span>
            </h1>

            <p>
              findoSoft brings inventory, wholesale billing,
              retail POS, purchasing and accounting
              together in one modern cloud workspace
              for UAE and GCC businesses.
            </p>

            <div className="about-hero__actions">

              <a
                href={ERP_URLS.signup}
                className="button button-primary"
              >
                Join findoSoft
                <ArrowUpRight size={18} />
              </a>

              <a
                href="#our-mission"
                className="button button-secondary"
              >
                Discover Our Mission
                <ArrowRight size={17} />
              </a>

            </div>

            <div className="about-hero__note">
              <ShieldCheck size={17} />

              <span>
                Built around speed, accountability and regional fit.
              </span>
            </div>

          </div>

          <StoryVisual />

        </div>

      </section>

      {/* ==================================
          SECTION 2: MISSION & STORY
      ================================== */}

      <section
        className="about-mission section"
        id="our-mission"
      >

        <div className="container about-mission__grid">

          <div className="about-mission__label">

            <span className="eyebrow">
              Our Mission & Story
            </span>

            <h2 className="section-title">
              A More Connected Way to Manage Business.
            </h2>

          </div>

          <div className="about-mission__content">

            <p className="about-mission__lead">
              Managing a business should not mean
              managing disconnected tools and scattered
              information.
            </p>

            <p>
              Fragmented spreadsheets and clunky legacy
              software can make everyday operations harder
              to coordinate across sales, inventory,
              purchasing and accounting.
            </p>

            <p>
              findoSoft is built to bring these business
              workflows together through a modern ERP
              experience tailored for UAE and GCC wholesale
              and retail operations.
            </p>

            <div className="about-mission__principle">

              <div>
                <Layers3 size={22} />
              </div>

              <p>
                <strong>Our focus</strong>
                Making essential business operations
                more connected, organized and manageable.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 3: WHY WE BUILT FINDOSOFT
      ================================== */}

      <WhyWeBuilt />

      {/* ==================================
          SECTION 4: OUR THREE PILLARS
      ================================== */}

      <section className="about-pillars section" id="our-pillars">

        <div className="container">

          <div className="section-header text-center">

            <span className="eyebrow">
              What Guides Us
            </span>

            <h2 className="section-title">
              Three Pillars Behind findoSoft.
            </h2>

            <p className="section-description">
              Our approach is centered on making business
              operations faster to navigate, easier to
              track and more relevant to regional needs.
            </p>

          </div>

          <div className="about-pillars-grid">

            {pillars.map((pillar) => (
              <PillarCard
                pillar={pillar}
                key={pillar.number}
              />
            ))}

          </div>

        </div>

      </section>

      {/* ==================================
          SECTION 5: BUSINESS APPROACH
      ================================== */}

      <BusinessApproach />

      {/* ==================================
          SECTION 6: FINAL CTA
      ================================== */}

      <section className="about-final-cta">

        <div className="container">

          <div className="about-final-cta__inner">

            <div className="about-final-cta__decoration" />

            <span className="about-final-cta__badge">
              Start Your findoSoft Journey
            </span>

            <h2>
              Bring your business operations
              together with findoSoft.
            </h2>

            <p>
              Explore a connected approach to inventory,
              billing, retail POS and accounting.
            </p>

            <a
              href={ERP_URLS.signup}
              className="button about-final-cta__button"
            >
              Join findoSoft — Start Free Trial
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default About;