import LegalPage from "../components/common/LegalPage";

import "./Legal.css";

const termsSections = [
  {
    id: "introduction",

    title: "Introduction & Service Scope",

    paragraphs: [
      "These Terms of Service are a preliminary draft intended to describe the terms governing access to and use of the findoSoft cloud ERP platform.",
      "The platform provides company-facing capabilities covering B2B invoicing, B2C POS, inventory and batch management, purchasing, accounting, VAT settings and audit logging.",
      "The final agreement should identify the operating legal entity, the contracting customer and the services included under the selected subscription plan.",
    ],

    note:
      "Insert the registered company name, legal address, applicable jurisdiction and approved service description.",
  },

  {
    id: "free-trial",

    title: "Free Trial Terms",

    paragraphs: [
      "The supplied findoSoft plan specification provides one-company free trial access to every new account so that businesses can explore the platform before subscribing.",
      "The final terms should explain the eligibility conditions, trial duration, available trial features and the process for transitioning to a paid subscription.",
    ],

    items: [
      "One-company free trial for eligible new accounts.",
      "Trial access to the available findoSoft ERP features, subject to the final trial configuration.",
      "Conditions governing the end of a trial.",
      "The process for choosing a B2B or B2C subscription.",
    ],

    note:
      "Confirm the trial duration, eligibility criteria, feature restrictions, trial expiry procedure and whether any payment information is required.",
  },

  {
    id: "plans-subscriptions",

    title: "Plans & Subscriptions",

    paragraphs: [
      "findoSoft provides two company subscription plans according to the supplied specification: a B2B Plan and a B2C Plan.",
      "The B2B Plan covers wholesale and related business workflows. The B2C Plan includes the complete B2B suite along with retail POS functionality.",
      "Subscriptions are managed per company, with monthly, quarterly, annual and custom multi-month subscription cycles.",
    ],

    items: [
      "B2B Plan: B2B sales, proformas, returns, purchasing, account masters, VAT, inventory and audit logs.",
      "B2C Plan: The B2B suite plus multi-tab retail POS, stock locking, customer mobile lookup, paid/balance bills and POS returns.",
      "Subscription cycles: Monthly, Quarterly, Annual and Custom Multi-Month.",
      "The applicable subscription amount must be displayed or confirmed before a purchase.",
    ],

    note:
      "Insert approved plan prices, currency, taxes, payment methods, invoicing terms and any plan-specific restrictions.",
  },

  {
    id: "renewals-billing",

    title: "Subscription Renewals & Billing",

    paragraphs: [
      "The final Terms of Service must explain how subscription billing and renewals are handled for each company.",
      "Customers should be informed clearly of the billing cycle, applicable charges, renewal conditions and any actions required to continue or discontinue a subscription.",
    ],

    items: [
      "Subscription start and renewal dates.",
      "Applicable billing amounts and billing intervals.",
      "Payment collection methods and failed-payment handling.",
      "Subscription cancellation and non-renewal procedures.",
      "Refund eligibility, if applicable.",
    ],

    note:
      "Renewal behavior, cancellation deadlines, refund rules, late-payment handling and applicable taxes must be approved by findoSoft. No automatic-renewal policy is assumed in this draft.",
  },

  {
    id: "acceptable-use",

    title: "Acceptable Use",

    paragraphs: [
      "The final Terms of Service should establish clear rules for accessing and using the findoSoft platform.",
      "The policy must describe permitted company use, user account responsibilities and activities that are restricted or prohibited.",
    ],

    items: [
      "Authorized access to company accounts and records.",
      "Responsibilities associated with user credentials and permissions.",
      "Rules concerning misuse, unauthorized access and interference with the platform.",
      "Procedures for addressing suspected violations.",
    ],

    note:
      "Insert the company-approved acceptable-use rules, account suspension conditions and violation-handling procedures.",
  },

  {
    id: "customer-responsibilities",

    title: "Customer Responsibilities & Business Data",

    paragraphs: [
      "The final agreement should explain the responsibilities of each subscribing company and its authorized users when using findoSoft.",
      "It should also clarify responsibility for the accuracy of information entered into the platform, management of user access and compliance with applicable business requirements.",
    ],

    items: [
      "Maintaining accurate company and business information.",
      "Managing authorized user access.",
      "Protecting account credentials.",
      "Reviewing records, invoices, inventory information and business transactions.",
    ],

    note:
      "Confirm the approved customer obligations, allocation of responsibilities and any limitations relating to data exports or account access.",
  },

  {
    id: "uptime-support",

    title: "Uptime, Availability & Support",

    paragraphs: [
      "The final terms should explain the expected availability of the cloud ERP service and the scope of technical and customer support provided by findoSoft.",
      "The platform includes a company-facing support ticket facility through which customers can raise and track support requests inside the ERP portal.",
    ],

    items: [
      "Support ticket access through the company portal.",
      "Available support channels and operating hours.",
      "How service interruptions and planned maintenance are communicated.",
      "The scope and limitations of technical support.",
    ],

    note:
      "Insert approved uptime commitments, if any, maintenance policies, support hours, response targets, escalation procedures and service limitations. No uptime SLA is promised by this draft.",
  },

  {
    id: "changes-termination",

    title: "Changes, Suspension & Termination",

    paragraphs: [
      "The final terms should explain the conditions under which findoSoft or a subscribing company may change or terminate a subscription.",
      "The agreement should also describe the circumstances under which access may be suspended and how company data is handled following subscription termination.",
    ],

    note:
      "Insert approved termination rights, suspension grounds, notice periods, post-termination data access and data-retention arrangements.",
  },

  {
    id: "terms-updates",

    title: "Changes to These Terms",

    paragraphs: [
      "The final Terms of Service should state how changes are introduced, how customers are notified and when updated terms become effective.",
      "The published document should display the approved effective date and the date of its latest revision.",
    ],

    note:
      "Confirm the approved notification procedure, revision process, effective date and legal contact details.",
  },
];

function Terms() {
  return (
    <LegalPage
      title="Terms of Service"
      eyebrow="Legal & Service Terms"
      description="Review the terms intended to govern company access, free trials, subscriptions and use of the findoSoft ERP platform."
      sections={termsSections}
    />
  );
}

export default Terms;