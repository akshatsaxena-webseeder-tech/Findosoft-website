export const SITE_URL = "https://findosoft.com";

export const SEO_CONFIG = {
  "/": {
    title: "findoSoft | Cloud ERP for UAE & GCC Businesses",

    description:
      "Manage B2B invoicing, inventory, batch and expiry tracking, B2C POS, purchasing, accounting and VAT workflows with findoSoft cloud ERP.",

    indexable: true,
  },

  "/features": {
    title: "ERP Features | Inventory, B2B Billing & B2C POS | findoSoft",

    description:
      "Explore findoSoft ERP features including dashboard analytics, inventory and FIFO batches, B2B invoicing, retail POS, procurement, accounting, VAT and audit logs.",

    indexable: true,
  },

  "/pricing": {
    title: "Pricing & Plans | B2B and B2C ERP | findoSoft",

    description:
      "Explore findoSoft B2B and B2C ERP plans, compare included features and discover flexible company subscription cycles and free trial access.",

    indexable: true,
  },

  "/about": {
    title: "About findoSoft | Cloud ERP for UAE & GCC Businesses",

    description:
      "Discover findoSoft's approach to connected business management, inventory accuracy, accounting, accountability and regional business workflows.",

    indexable: true,
  },

  "/contact": {
    title: "Contact findoSoft | Sales, Demo & Support Enquiries",

    description:
      "Contact findoSoft regarding ERP features, sales enquiries, product demonstrations, free trial assistance and business partnerships.",

    // Keep excluded from indexing until the actual
    // company contact details and form endpoint are confirmed.
    indexable: false,
  },

  "/privacy": {
    title: "Privacy Policy | findoSoft",

    description:
      "Review findoSoft's draft privacy policy covering data ownership, security, audit trail retention and third-party information sharing.",

    // Legal content is currently awaiting approval.
    indexable: false,
  },

  "/terms": {
    title: "Terms of Service | findoSoft",

    description:
      "Review the draft findoSoft Terms of Service covering free trials, subscriptions, acceptable use, service availability and support.",

    // Legal content is currently awaiting approval.
    indexable: false,
  },

  "/404": {
    title: "Page Not Found | findoSoft",

    description:
      "The requested findoSoft page could not be found.",

    indexable: false,
  },
};

export const DEFAULT_SEO = SEO_CONFIG["/"];