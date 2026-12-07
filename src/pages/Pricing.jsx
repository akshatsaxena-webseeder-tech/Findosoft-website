import { Link } from "react-router";
import { useState } from "react";

import {
  ArrowUpRight,
  Check,
  X,
  Building2,
  Store,
  Clock3,
  CreditCard,
  CalendarDays,
  ShieldCheck,
  FileText,
  Boxes,
  ShoppingCart,
  Calculator,
  History,
  ChevronDown,
  Sparkles,
  HelpCircle,
} from "lucide-react";

import { ERP_URLS } from "../config/siteConfig";

import "./Pricing.css";

// ==========================================
// PLAN DATA
// ==========================================

const b2bFeatures = [
  "B2B Bulk Sales",
  "Proforma Invoices & Sales Returns",
  "Purchases, Purchase Orders & Vendor Comparison",
  "Account Master, CoA, Ledgers & Banks",
  "Configurable VAT Rates & Invoices",
  "Masters, Batches & Audit Logs",
];

const b2cFeatures = [
  ...b2bFeatures,
  "Multi-Tab B2C POS Counter",
  "Automatic FIFO Stock Locking",
  "Customer Mobile Lookup",
  "Paid & Balance Bills",
  "B2C Retail Sales",
  "B2C POS Returns",
];

const billingCycles = [
  {
    icon: CalendarDays,
    title: "Monthly",
    description: "Monthly subscription cycle.",
  },
  {
    icon: Clock3,
    title: "Quarterly",
    description: "Subscription every three months.",
  },
  {
    icon: CreditCard,
    title: "Annual",
    description: "Yearly subscription cycle.",
  },
  {
    icon: CalendarDays,
    title: "Custom Multi-Month",
    description: "Flexible multi-month subscription cycles.",
  },
];

// ==========================================
// COMPARISON DATA
// ==========================================

const comparisonRows = [
  {
    category: "Sales & Billing",
    features: [
      {
        name: "B2B Bulk Sales",
        b2b: true,
        b2c: true,
      },
      {
        name: "Proforma Invoices",
        b2b: true,
        b2c: true,
      },
      {
        name: "Sales Returns",
        b2b: true,
        b2c: true,
      },
      {
        name: "B2C Retail Sales",
        b2b: false,
        b2c: true,
      },
      {
        name: "B2C POS Returns",
        b2b: false,
        b2c: true,
      },
    ],
  },
  {
    category: "Retail POS",
    features: [
      {
        name: "Multi-Tab POS Counter",
        b2b: false,
        b2c: true,
      },
      {
        name: "FIFO POS Stock Locking",
        b2b: false,
        b2c: true,
      },
      {
        name: "Customer Mobile Lookup",
        b2b: false,
        b2c: true,
      },
      {
        name: "Paid & Balance Bills",
        b2b: false,
        b2c: true,
      },
    ],
  },
  {
    category: "Purchases & Inventory",
    features: [
      {
        name: "Purchase Orders & Bills",
        b2b: true,
        b2c: true,
      },
      {
        name: "Purchase Returns",
        b2b: true,
        b2c: true,
      },
      {
        name: "Vendor Rate Comparison",
        b2b: true,
        b2c: true,
      },
      {
        name: "Masters & Batch Management",
        b2b: true,
        b2c: true,
      },
    ],
  },
  {
    category: "Accounts & Compliance",
    features: [
      {
        name: "Chart of Accounts & Ledgers",
        b2b: true,
        b2c: true,
      },
      {
        name: "Configurable VAT Rates",
        b2b: true,
        b2c: true,
      },
      {
        name: "Audit Logs",
        b2b: true,
        b2c: true,
      },
    ],
  },
];

// ==========================================
// FAQ DATA
// ==========================================

const faqs = [
  {
    question: "Who is eligible for the free trial?",
    answer:
      "Every new findoSoft account receives a free trial for one company, allowing you to explore the available ERP functionality before subscribing. The trial duration and any additional eligibility conditions should be confirmed with findoSoft.",
  },
  {
    question: "Can I switch between the B2B and B2C plans?",
    answer:
      "The B2C plan includes the complete B2B suite along with additional retail POS capabilities. The exact plan-switching process and applicable subscription terms should be confirmed with findoSoft.",
  },
  {
    question: "How does multi-company billing work?",
    answer:
      "findoSoft supports multi-company management from a single account. Subscription billing is managed separately per company.",
  },
  {
    question: "Does findoSoft support UAE VAT?",
    answer:
      "The ERP includes configurable VAT and tax slabs, company tax registration information such as TRN, and configurable invoicing. These features support tax-related workflows but do not constitute a guarantee of tax or regulatory compliance for every business.",
  },
  {
    question: "Can I export my business data?",
    answer:
      "Audit Log functionality includes tracking of CSV and print export activity. The exact data export options available across other modules should be confirmed with findoSoft.",
  },
];

// ==========================================
// REUSABLE FEATURE ITEM
// ==========================================

function PlanFeature({ children }) {
  return (
    <li className="plan-feature">
      <span className="plan-feature__check">
        <Check size={14} />
      </span>

      <span>{children}</span>
    </li>
  );
}

// ==========================================
// PRICING PLAN CARD
// ==========================================

function PricingCard({
  type,
  title,
  subtitle,
  description,
  features,
  isPopular = false,
}) {
  const isB2C = type === "b2c";

  return (
    <article
      className={`pricing-card ${isPopular ? "pricing-card--popular" : ""
        }`}
    >

      {isPopular && (
        <div className="pricing-card__popular">
          <Sparkles size={14} />
          Most Popular
        </div>
      )}

      <div className="pricing-card__header">

        <div
          className={`pricing-card__icon ${isB2C ? "pricing-card__icon--b2c" : ""
            }`}
        >
          {isB2C ? (
            <Store size={24} />
          ) : (
            <Building2 size={24} />
          )}
        </div>

        <span className="pricing-card__type">
          {subtitle}
        </span>

        <h3>{title}</h3>

        <p>{description}</p>

      </div>

      {/* Price placeholder */}

      <div className="pricing-card__price">

        <strong>Pricing to be confirmed</strong>

        <span>
          Contact findoSoft for applicable subscription pricing.
        </span>

      </div>

      {/* CTA */}

      <a
        href={ERP_URLS.signup}
        className={`pricing-card__button ${isPopular
            ? "pricing-card__button--primary"
            : "pricing-card__button--secondary"
          }`}
      >
        {isB2C
          ? "Start B2C + B2B Free Trial"
          : "Start B2B Free Trial"}

        <ArrowUpRight size={17} />
      </a>

      {/* Included Features */}

      <div className="pricing-card__included">

        <strong>
          What's included
        </strong>

        <ul>
          {features.map((feature) => (
            <PlanFeature key={feature}>
              {feature}
            </PlanFeature>
          ))}
        </ul>

      </div>

    </article>
  );
}

// ==========================================
// PLAN COMPARISON
// ==========================================

function ComparisonTable() {
  return (
    <div className="comparison-table-wrapper">

      <table className="comparison-table">

        <thead>
          <tr>
            <th scope="col">Features</th>
            <th scope="col">B2B Plan</th>
            <th scope="col">B2C Plan</th>
          </tr>
        </thead>

        <tbody>

          {comparisonRows.map((group) => (
            <FragmentGroup
              key={group.category}
              group={group}
            />
          ))}

        </tbody>

      </table>

    </div>
  );
}

function FragmentGroup({ group }) {
  return (
    <>
      <tr className="comparison-category">
        <th colSpan="3" scope="colgroup">
          {group.category}
        </th>
      </tr>

      {group.features.map((feature) => (
        <tr key={feature.name}>
          <th scope="row">{feature.name}</th>

          <td>
            {feature.b2b ? (
              <Check className="comparison-check" size={18} />
            ) : (
              <X className="comparison-cross" size={18} />
            )}
          </td>

          <td>
            {feature.b2c ? (
              <Check className="comparison-check" size={18} />
            ) : (
              <X className="comparison-cross" size={18} />
            )}
          </td>
        </tr>
      ))}

    </>
  );
}

// ==========================================
// BILLING FLEXIBILITY
// ==========================================

function BillingFlexibility() {
  return (
    <section className="pricing-billing section">

      <div className="container">

        <div className="section-header text-center">

          <span className="eyebrow">
            Subscription Options
          </span>

          <h2 className="section-title">
            Billing That Fits Your Business.
          </h2>

          <p className="section-description">
            Choose from the available subscription cycles
            managed individually for each company.
          </p>

        </div>

        <div className="billing-grid">

          {billingCycles.map((cycle) => {
            const Icon = cycle.icon;

            return (
              <article
                className="billing-card"
                key={cycle.title}
              >

                <div className="billing-card__icon">
                  <Icon size={23} />
                </div>

                <h3>{cycle.title}</h3>

                <p>{cycle.description}</p>

              </article>
            );
          })}

        </div>

        <div className="billing-note">
          <ShieldCheck size={18} />

          <p>
            Subscription cycles are managed per company.
            Applicable prices and subscription terms should
            be confirmed before subscribing.
          </p>
        </div>

      </div>

    </section>
  );
}

// ==========================================
// FAQ ACCORDION
// ==========================================

function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex((current) =>
      current === index ? -1 : index
    );
  };

  return (
    <section className="pricing-faq section">

      <div className="container pricing-faq__grid">

        <div className="pricing-faq__intro">

          <span className="eyebrow">
            Frequently Asked Questions
          </span>

          <h2 className="section-title">
            Have Questions About Our Plans?
          </h2>

          <p className="section-description">
            Find answers about free trials, plan differences,
            subscriptions and the capabilities of findoSoft.
          </p>

          <div className="pricing-faq__support">
            <HelpCircle size={21} />

            <div>
              <strong>Still have questions?</strong>
              <Link to="/contact">
                Contact our team
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

        </div>

        <div className="faq-list">

          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <article
                className={`faq-item ${isOpen ? "faq-item--open" : ""
                  }`}
                key={faq.question}
              >

                <h3>

                  <button
                    type="button"
                    className="faq-item__question"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() => toggleFAQ(index)}
                  >

                    <span>{faq.question}</span>

                    <ChevronDown
                      size={19}
                      className="faq-item__icon"
                    />

                  </button>

                </h3>

                <div
                  id={`faq-answer-${index}`}
                  className="faq-item__answer"
                  hidden={!isOpen}
                >
                  <p>{faq.answer}</p>
                </div>

              </article>
            );
          })}

        </div>

      </div>

    </section>
  );
}

// ==========================================
// PRICING PAGE
// ==========================================

function Pricing() {
  return (
    <main className="pricing-page">

      {/* PRICING HERO */}

      <section className="pricing-hero">

        <div className="container">

          <span className="eyebrow">
            Simple Plans. Connected Business.
          </span>

          <h1>
            Choose the Right Plan
            <span>for Your Business.</span>
          </h1>

          <p>
            Whether you manage wholesale operations,
            retail stores or both, findoSoft brings
            your business workflows together.
          </p>

          <div className="pricing-hero__trust">

            <span>
              <Check size={15} />
              One-company free trial
            </span>

            <span>
              <Check size={15} />
              Two company plans
            </span>

            <span>
              <Check size={15} />
              Flexible subscription cycles
            </span>

          </div>

        </div>

      </section>

      {/* FREE TRIAL BANNER */}

      <section className="pricing-trial-banner">

        <div className="container">

          <div className="pricing-trial-banner__inner">

            <div className="pricing-trial-banner__icon">
              <Sparkles size={25} />
            </div>

            <div>
              <strong>
                Start Exploring findoSoft for Free
              </strong>

              <p>
                Every new account gets a one-company free
                trial before subscribing.
              </p>
            </div>

            <a
              href={ERP_URLS.signup}
              className="pricing-trial-banner__link"
            >
              Start Free Trial
              <ArrowUpRight size={17} />
            </a>

          </div>

        </div>

      </section>

      {/* PLAN CARDS */}

      <section className="pricing-plans section">

        <div className="container">

          <div className="section-header text-center">

            <span className="eyebrow">
              Company Plans
            </span>

            <h2 className="section-title">
              Find the Right Fit for Your Operations.
            </h2>

            <p className="section-description">
              Start with the B2B essentials or unlock
              the complete wholesale and retail suite.
            </p>

          </div>

          <div className="pricing-cards">

            <PricingCard
              type="b2b"
              title="B2B Plan"
              subtitle="Wholesale & Distribution"
              description="For wholesalers, distributors and service companies managing B2B business operations."
              features={b2bFeatures}
            />

            <PricingCard
              type="b2c"
              title="B2C Plan"
              subtitle="Wholesale + Retail"
              description="For retail stores, supermarkets and hybrid businesses that need both B2B and B2C operations."
              features={b2cFeatures}
              isPopular
            />

          </div>

        </div>

      </section>

      {/* COMPARISON */}

      <section className="pricing-comparison section">

        <div className="container">

          <div className="section-header text-center">

            <span className="eyebrow">
              Compare Plans
            </span>

            <h2 className="section-title">
              B2B vs B2C. What Changes?
            </h2>

            <p className="section-description">
              The B2C plan includes the complete B2B suite
              and adds the retail POS capabilities.
            </p>

          </div>

          <ComparisonTable />

          <p className="comparison-note">
            All features shown are based on the supplied
            findoSoft company-plan specification.
          </p>

        </div>

      </section>

      {/* BILLING */}

      <BillingFlexibility />

      {/* FAQ */}

      <PricingFAQ />

      {/* FINAL CTA */}

      <section className="pricing-final-cta">

        <div className="container">

          <div className="pricing-final-cta__inner">

            <span className="pricing-final-cta__badge">
              Your Business Starts Here
            </span>

            <h2>
              Ready to bring everything together?
            </h2>

            <p>
              Start your one-company free trial and explore
              the findoSoft ERP experience.
            </p>

            <a
              href={ERP_URLS.signup}
              className="button pricing-final-cta__button"
            >
              Start Your Free Trial
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Pricing;