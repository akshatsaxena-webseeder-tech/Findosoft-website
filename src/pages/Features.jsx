import { Link } from "react-router";

import {
  LayoutDashboard,
  TrendingUp,
  Wallet,
  CreditCard,
  Boxes,
  PackageCheck,
  CalendarClock,
  FileSpreadsheet,
  Users,
  Barcode,
  ReceiptText,
  Printer,
  ShoppingCart,
  Truck,
  ArrowLeftRight,
  Landmark,
  Calculator,
  CalendarDays,
  ShieldCheck,
  History,
  LifeBuoy,
  Search,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  ClipboardList,
  RotateCcw,
  Building2,
  Activity,
  Filter,
} from "lucide-react";

import { ERP_URLS } from "../config/siteConfig";

import "./Features.css";

// ==========================================
// FEATURE MODULE DATA
// ==========================================

const featureModules = [
  {
    id: "dashboard",
    number: "01",
    label: "Business Intelligence",
    title: "Dashboard & Business Intelligence",
    description:
      "Get a connected overview of your business with sales, purchases, financial KPIs, stock information and recent operational activity.",
    icon: LayoutDashboard,
    features: [
      {
        icon: TrendingUp,
        title: "Business KPI Cards",
        description:
          "Track Total Sales (B2B + B2C), Total Receivable, Revenue Inflow (Cash vs Bank/Card), Purchase & Payable, and Available Stock Value.",
      },
      {
        icon: ClipboardList,
        title: "12 Quick Access Shortcuts",
        description:
          "Reach frequently used company operations through twelve convenient dashboard shortcuts.",
      },
      {
        icon: CalendarClock,
        title: "Low Stock & Expiry Alerts",
        description:
          "Identify products that need replenishment and batches approaching their expiry dates.",
      },
      {
        icon: Boxes,
        title: "Top Selling Items",
        description:
          "Get a view of your top-selling products and monitor business activity.",
      },
      {
        icon: Activity,
        title: "Recent Activity",
        description:
          "Review the latest activity across your company's business operations.",
      },
      {
        icon: TrendingUp,
        title: "Business Performance Charts",
        description:
          "Explore six-month Sales vs Purchases trends alongside Revenue & Collection breakdown charts.",
      },
    ],
    visual: "dashboard",
  },

  {
    id: "inventory-batches",
    number: "02",
    label: "Masters & Inventory",
    title: "Masters & Inventory Control",
    description:
      "Maintain organized product records, manage stock intake and batches, and track inventory with FIFO and expiry awareness.",
    icon: Boxes,
    features: [
      {
        icon: Barcode,
        title: "Items & Products",
        description:
          "Manage a product-code-first catalog with SKU, cost price, selling price, reorder points, units, categories and manufacturers.",
      },
      {
        icon: PackageCheck,
        title: "Batch & Stock Intake",
        description:
          "Record manufacturing dates, expiry dates and batch numbers when receiving stock into your inventory.",
      },
      {
        icon: CalendarClock,
        title: "FIFO & Near-Expiry Tracking",
        description:
          "Support FIFO batch consumption and identify inventory approaching its expiry date.",
      },
      {
        icon: Users,
        title: "Customer, Vendor & Manufacturer Masters",
        description:
          "Access dedicated party pages and detailed records with their respective transaction histories.",
      },
      {
        icon: FileSpreadsheet,
        title: "Excel Bulk Item Import",
        description:
          "Import item information in bulk using Excel to simplify product catalog setup.",
      },
      {
        icon: FileSpreadsheet,
        title: "Bulk Price Updates",
        description:
          "Update product prices in bulk instead of editing every product individually.",
      },
    ],
    visual: "inventory",
  },

  {
    id: "b2b-invoicing",
    number: "03",
    label: "Sales & Retail POS",
    title: "Sales & B2C POS",
    description:
      "Manage wholesale invoicing and retail billing together with connected sales records, payment tracking and customizable documents.",
    icon: ReceiptText,
    features: [
      {
        icon: FileText,
        title: "B2B Tax Invoices",
        description:
          "Create and manage B2B tax invoices with payment recording, due dates and invoice status filters.",
      },
      {
        icon: FileText,
        title: "Proforma Invoices & Sales Returns",
        description:
          "Prepare proforma invoices and record sales returns as part of your B2B sales workflow.",
      },
      {
        icon: ShoppingCart,
        title: "Multi-Tab B2C POS Counter",
        description:
          "Manage multiple retail checkout tabs and handle customer mobile-number lookup.",
      },
      {
        icon: CreditCard,
        title: "Paid & Balance Bills",
        description:
          "Record paid and balance bills, manage retail transactions and handle POS returns.",
      },
      {
        icon: Barcode,
        title: "Fast Retail Billing",
        description:
          "Use SKU and barcode lookup with automatic FIFO batch stock locking and thermal receipt printing.",
      },
      {
        icon: Printer,
        title: "Invoice Customization",
        description:
          "Choose from four invoice templates and configure logo visibility, authorized signature, custom prefixes and terms.",
      },
    ],
    visual: "sales",
  },

  {
    id: "procurement",
    number: "04",
    label: "Purchases & Procurement",
    title: "Purchases & Procurement",
    description:
      "Organize supplier purchasing workflows, keep track of payables and compare vendor quotations before making purchasing decisions.",
    icon: ShoppingCart,
    features: [
      {
        icon: ClipboardList,
        title: "Purchase Orders",
        description:
          "Create and manage Purchase Orders (POs) as part of your procurement process.",
      },
      {
        icon: FileText,
        title: "Purchase Bills",
        description:
          "Maintain purchase bills and connected purchasing records.",
      },
      {
        icon: RotateCcw,
        title: "Purchase Returns",
        description:
          "Record purchase returns and maintain the related procurement history.",
      },
      {
        icon: Wallet,
        title: "Payable Tracking",
        description:
          "Monitor vendor payables and keep purchasing-related financial records organized.",
      },
      {
        icon: ArrowLeftRight,
        title: "Vendor Rate Comparison",
        description:
          "Compare supplier quotations side by side to evaluate vendor rates before purchasing.",
      },
    ],
    visual: "procurement",
  },

  {
    id: "accounting-vat",
    number: "05",
    label: "Accounts & Compliance",
    title: "Accounting, Banking & UAE VAT",
    description:
      "Bring your account structure, banking records and tax settings together with financial-year filtering designed around UAE business operations.",
    icon: Calculator,
    features: [
      {
        icon: Landmark,
        title: "Chart of Accounts",
        description:
          "Manage the Account Master, Chart of Accounts (CoA), custom account groups and individual ledgers.",
      },
      {
        icon: Wallet,
        title: "Bank & Cash Management",
        description:
          "Maintain Bank and Cash accounts and manage the corresponding company ledgers.",
      },
      {
        icon: Calculator,
        title: "Configurable VAT & Tax Slabs",
        description:
          "Configure company-specific VAT and tax slabs according to the available tax settings.",
      },
      {
        icon: Building2,
        title: "Company Tax Registration",
        description:
          "Support company tax registration information, including TRN/GSTIN fields.",
      },
      {
        icon: CalendarDays,
        title: "UAE Financial Year",
        description:
          "Use the January 1 – December 31 calendar year as the default, with multi-year and custom date-range switching.",
      },
    ],
    visual: "accounting",
  },

  {
    id: "audit-logs",
    number: "06",
    label: "Accountability & Support",
    title: "Audit Logs & Support",
    description:
      "Maintain visibility into company account activity and manage support requests directly through the existing ERP portal.",
    icon: ShieldCheck,
    features: [
      {
        icon: History,
        title: "Account-Level Audit Logs",
        description:
          "Track create, update and delete actions, stock intake, stock adjustments and settings changes.",
      },
      {
        icon: FileSpreadsheet,
        title: "Export Activity Tracking",
        description:
          "Record CSV and print export activity as part of the company's audit history.",
      },
      {
        icon: Filter,
        title: "10+ Audit Filters",
        description:
          "Find relevant account activity through more than ten available audit filters.",
      },
      {
        icon: Search,
        title: "JSON Payload Inspection",
        description:
          "Inspect JSON payload information associated with recorded audit activity.",
      },
      {
        icon: LifeBuoy,
        title: "Built-in Support Tickets",
        description:
          "Raise and track support requests through the company helpdesk available inside the ERP portal.",
      },
    ],
    visual: "audit",
  },
];

// ==========================================
// DASHBOARD VISUAL
// ==========================================

function DashboardVisual() {
  const kpis = [
    ["Total Sales", "B2B + B2C"],
    ["Receivables", "Outstanding"],
    ["Revenue Inflow", "Cash / Bank"],
    ["Stock Value", "Available"],
  ];

  return (
    <div className="feature-visual__dashboard">

      <div className="visual-topbar">
        <div>
          <LayoutDashboard size={17} />
          <strong>Business Overview</strong>
        </div>

        <span>Illustrative preview</span>
      </div>

      <div className="visual-kpi-grid">
        {kpis.map(([title, subtitle]) => (
          <div className="visual-kpi" key={title}>
            <span>{title}</span>
            <strong>{subtitle}</strong>
            <i />
          </div>
        ))}
      </div>

      <div className="visual-dashboard-bottom">

        <div className="visual-chart">
          <strong>Sales vs Purchases</strong>
          <span>Six-month business trends</span>

          <div className="visual-chart-bars">
            {[42, 64, 52, 78, 60, 88].map((height, i) => (
              <div className="visual-chart-month" key={i}>
                <i style={{ height: `${height}%` }} />
                <span />
              </div>
            ))}
          </div>
        </div>

        <div className="visual-shortcuts">
          <strong>Quick Access</strong>
          <span>12 shortcuts</span>

          <div className="visual-shortcuts-grid">
            {Array.from({ length: 12 }).map((_, index) => (
              <i key={index} />
            ))}
          </div>
        </div>

      </div>

      <div className="visual-alert-strip">
        <AlertIcon />
        Low Stock & Expiry Alerts
      </div>

    </div>
  );
}

function AlertIcon() {
  return <CalendarClock size={15} />;
}

// ==========================================
// INVENTORY VISUAL
// ==========================================

function InventoryVisual() {
  const rows = [
    { sku: "SKU-001", batch: "LOT-A", status: "Active" },
    { sku: "SKU-002", batch: "LOT-B", status: "Near Expiry" },
    { sku: "SKU-003", batch: "LOT-C", status: "Active" },
  ];

  return (
    <div className="visual-panel">

      <div className="visual-panel__header">
        <div>
          <Boxes size={19} />
          <strong>Inventory & Batches</strong>
        </div>

        <span>Preview</span>
      </div>

      <div className="visual-inventory-summary">
        <div>
          <PackageCheck size={19} />
          <span>Product Catalog</span>
          <strong>SKU First</strong>
        </div>

        <div>
          <CalendarClock size={19} />
          <span>Expiry Tracking</span>
          <strong>Enabled</strong>
        </div>
      </div>

      <div className="visual-table">

        <div className="visual-table__row visual-table__heading">
          <span>Product Code</span>
          <span>Batch</span>
          <span>Status</span>
        </div>

        {rows.map((row) => (
          <div className="visual-table__row" key={row.sku}>
            <span>{row.sku}</span>
            <span>{row.batch}</span>
            <span>
              <i className={row.status === "Active" ? "status-active" : "status-warning"} />
              {row.status}
            </span>
          </div>
        ))}

      </div>

      <div className="visual-fifo-strip">
        <Boxes size={16} />
        FIFO Batch Consumption
        <CheckCircle2 size={16} />
      </div>

    </div>
  );
}

// ==========================================
// SALES & POS VISUAL
// ==========================================

function SalesVisual() {
  return (
    <div className="visual-panel">

      <div className="visual-panel__header">
        <div>
          <ReceiptText size={19} />
          <strong>Sales Workspace</strong>
        </div>

        <span>Preview</span>
      </div>

      <div className="visual-sales-grid">

        <div className="visual-sales-card">
          <FileText size={21} />
          <strong>B2B Sales</strong>
          <span>Tax invoices</span>
          <span>Proformas</span>
          <span>Sales returns</span>
        </div>

        <div className="visual-sales-card visual-sales-card--pos">
          <ShoppingCart size={21} />
          <strong>B2C POS</strong>
          <span>Multi-tab checkout</span>
          <span>Paid / Balance</span>
          <span>POS returns</span>
        </div>

      </div>

      <div className="visual-template-heading">
        <strong>Invoice Templates</strong>
        <span>Four available formats</span>
      </div>

      <div className="visual-template-list">
        {["Modern Banner", "Classic Corporate", "Clean Minimalist", "Compact Thermal"].map(
          (name, index) => (
            <div key={name}>
              <FileText size={15} />
              <span>{name}</span>
              {index === 0 && <CheckCircle2 size={14} />}
            </div>
          )
        )}
      </div>

      <div className="visual-fifo-strip">
        <Barcode size={16} />
        SKU / Barcode Lookup
        <Printer size={16} />
        Thermal Printing
      </div>

    </div>
  );
}

// ==========================================
// PROCUREMENT VISUAL
// ==========================================

function ProcurementVisual() {
  return (
    <div className="visual-panel">

      <div className="visual-panel__header">
        <div>
          <ShoppingCart size={19} />
          <strong>Procurement Workspace</strong>
        </div>

        <span>Preview</span>
      </div>

      <div className="visual-procurement-flow">
        <div>
          <ClipboardList size={19} />
          <strong>Purchase Order</strong>
        </div>

        <ArrowUpRight size={17} />

        <div>
          <FileText size={19} />
          <strong>Purchase Bill</strong>
        </div>

        <ArrowUpRight size={17} />

        <div>
          <RotateCcw size={19} />
          <strong>Returns</strong>
        </div>
      </div>

      <div className="visual-vendor-box">
        <div className="visual-vendor-heading">
          <div>
            <ArrowLeftRight size={18} />
            <strong>Vendor Rate Comparison</strong>
          </div>
          <span>Compare</span>
        </div>

        {["Supplier A", "Supplier B", "Supplier C"].map((vendor) => (
          <div className="visual-vendor-row" key={vendor}>
            <Truck size={16} />
            <span>{vendor}</span>
            <span className="visual-vendor-status">Quote available</span>
          </div>
        ))}
      </div>

      <div className="visual-fifo-strip">
        <Wallet size={16} />
        Vendor Payable Tracking
      </div>

    </div>
  );
}

// ==========================================
// ACCOUNTING VISUAL
// ==========================================

function AccountingVisual() {
  return (
    <div className="visual-panel">

      <div className="visual-panel__header">
        <div>
          <Calculator size={19} />
          <strong>Accounting & VAT</strong>
        </div>

        <span>Preview</span>
      </div>

      <div className="visual-account-card">
        <div>
          <Landmark size={21} />
          <span>Chart of Accounts</span>
        </div>

        <CheckCircle2 size={19} />
      </div>

      <div className="visual-account-grid">
        <div>
          <Wallet size={19} />
          <span>Cash Accounts</span>
        </div>

        <div>
          <Landmark size={19} />
          <span>Bank Ledgers</span>
        </div>

        <div>
          <Calculator size={19} />
          <span>VAT Slabs</span>
        </div>

        <div>
          <Building2 size={19} />
          <span>Company TRN</span>
        </div>
      </div>

      <div className="visual-financial-year">
        <CalendarDays size={18} />

        <div>
          <span>UAE Financial Year</span>
          <strong>January 1 – December 31</strong>
        </div>
      </div>

      <div className="visual-fifo-strip">
        <CheckCircle2 size={16} />
        Custom Date-Range Filtering
      </div>

    </div>
  );
}

// ==========================================
// AUDIT VISUAL
// ==========================================

function AuditVisual() {
  const events = [
    { title: "Record Created", detail: "Create action recorded", icon: FileText },
    { title: "Stock Adjusted", detail: "Inventory activity tracked", icon: Boxes },
    { title: "Settings Updated", detail: "Account change recorded", icon: Activity },
  ];

  return (
    <div className="visual-panel">

      <div className="visual-panel__header">
        <div>
          <ShieldCheck size={19} />
          <strong>Account Activity</strong>
        </div>

        <span>Preview</span>
      </div>

      <div className="visual-audit-summary">
        <div>
          <History size={20} />
          <strong>Audit Logs</strong>
          <span>Account-level tracking</span>
        </div>

        <div>
          <Filter size={20} />
          <strong>10+ Filters</strong>
          <span>Activity filtering</span>
        </div>
      </div>

      <div className="visual-audit-events">
        {events.map((event) => {
          const Icon = event.icon;

          return (
            <div className="visual-audit-event" key={event.title}>
              <div>
                <Icon size={16} />
              </div>

              <span>
                <strong>{event.title}</strong>
                <small>{event.detail}</small>
              </span>

              <CheckCircle2 size={15} />
            </div>
          );
        })}
      </div>

      <div className="visual-audit-bottom">
        <span><FileSpreadsheet size={15} /> CSV / Print Export Logs</span>
        <span><Search size={15} /> JSON Inspection</span>
      </div>

      <div className="visual-fifo-strip">
        <LifeBuoy size={16} />
        Built-in Company Support Tickets
      </div>

    </div>
  );
}

// ==========================================
// VISUAL SELECTOR
// ==========================================

function FeatureVisual({ type }) {
  const visuals = {
    dashboard: <DashboardVisual />,
    inventory: <InventoryVisual />,
    sales: <SalesVisual />,
    procurement: <ProcurementVisual />,
    accounting: <AccountingVisual />,
    audit: <AuditVisual />,
  };

  return (
    <div className="feature-module__visual">
      {visuals[type]}
      <span className="feature-visual__caption">
        Illustrative product interface preview
      </span>
    </div>
  );
}

// ==========================================
// FEATURE MODULE SECTION
// ==========================================

function FeatureModule({ module, reverse = false }) {
  const Icon = module.icon;

  return (
    <section
      className={`feature-module ${reverse ? "feature-module--reverse" : ""
        }`}
      id={module.id}
    >

      <div className="feature-module__intro">

        <div className="feature-module__eyebrow">
          <Icon size={16} />
          {module.label}
        </div>

        <span className="feature-module__number">
          {module.number}
        </span>

        <h2>{module.title}</h2>

        <p className="feature-module__description">
          {module.description}
        </p>

        <div className="feature-module__list">

          {module.features.map((feature) => {
            const FeatureIcon = feature.icon;

            return (
              <article
                className="feature-detail"
                key={feature.title}
              >
                <div className="feature-detail__icon">
                  <FeatureIcon size={19} />
                </div>

                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>

              </article>
            );
          })}

        </div>

      </div>

      <FeatureVisual type={module.visual} />

    </section>
  );
}

// ==========================================
// FEATURES PAGE
// ==========================================

function Features() {
  return (
    <main className="features-page">

      {/* FEATURES HERO */}

      <section className="features-hero">

        <div className="container">

          <span className="eyebrow">
            Complete Business Management
          </span>

          <h1>
            Everything Your Business Needs.
            <span>Connected in One ERP.</span>
          </h1>

          <p>
            From inventory and B2B billing to retail POS,
            procurement, accounting and audit logs,
            explore the tools that bring your business
            operations together.
          </p>

          <div className="features-hero__actions">
            <a
              href={ERP_URLS.signup}
              className="button button-primary"
            >
              Try All Features Free
              <ArrowUpRight size={18} />
            </a>

            <Link
              to="/#core-features"
              className="button button-secondary"
            >
              View Core Highlights
            </Link>
          </div>

          <div className="features-hero__trust">
            <span><CheckCircle2 size={15} /> B2B & B2C workflows</span>
            <span><CheckCircle2 size={15} /> UAE VAT-ready features</span>
            <span><CheckCircle2 size={15} /> Connected business records</span>
          </div>

        </div>

      </section>

      {/* FEATURE NAVIGATION */}

      <nav className="feature-jump-nav" aria-label="Feature modules">

        <div className="container feature-jump-nav__inner">

          {featureModules.map((module) => (
            <a
              key={module.id}
              href={`#${module.id}`}
            >
              {module.number} {module.label}
            </a>
          ))}

        </div>

      </nav>

      {/* SIX FEATURE MODULES */}

      <div className="feature-modules">

        <div className="container">

          {featureModules.map((module, index) => (
            <FeatureModule
              key={module.id}
              module={module}
              reverse={index % 2 !== 0}
            />
          ))}

        </div>

      </div>

      {/* FINAL CTA */}

      <section className="features-final-cta">

        <div className="container">

          <div className="features-final-cta__inner">

            <div>
              <span>Explore the Complete ERP</span>

              <h2>
                Bring your business operations together.
              </h2>

              <p>
                Start your findoSoft company trial and explore
                the tools built for your business.
              </p>
            </div>

            <a
              href={ERP_URLS.signup}
              className="button features-final-cta__button"
            >
              Try All Features Free
              <ArrowUpRight size={18} />
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Features;