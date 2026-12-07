import LegalPage from "../components/common/LegalPage";

import "./Legal.css";

const privacySections = [
  {
    id: "introduction",

    title: "Introduction",

    paragraphs: [
      "This Privacy Policy draft describes the privacy matters that findoSoft intends to address in connection with its cloud ERP services for businesses in the UAE and GCC.",
      "The final policy must explain what information is collected, how it is used, how it is protected, and how customers can raise privacy-related requests.",
    ],

    note:
      "Confirm the legal entity operating findoSoft, its registered address, applicable privacy jurisdictions and the final policy contact details.",
  },

  {
    id: "data-ownership",

    title: "Data Ownership",

    paragraphs: [
      "The final policy should clearly explain the ownership and control of information entered into findoSoft by a company and its authorized users.",
      "The proposed position for company review is that customers retain ownership of their business data submitted to the platform. The policy should distinguish customer-owned information from the software, platform and associated intellectual property.",
    ],

    items: [
      "Define ownership of company records and uploaded business information.",
      "Explain how authorized users access and manage their company information.",
      "Describe the process for requesting data access, export or deletion.",
    ],

    note:
      "Company approval is required for data ownership wording, data export rights, deletion procedures and any applicable exceptions.",
  },

  {
    id: "encryption-security",

    title: "Encryption & Data Security",

    paragraphs: [
      "The final Privacy Policy should explain the actual technical and organizational measures used by findoSoft to protect information stored or transmitted through the ERP platform.",
      "Security disclosures must accurately reflect the production infrastructure and the controls currently implemented.",
    ],

    items: [
      "Encryption of information during transmission.",
      "Encryption of stored information, where implemented.",
      "Access control and account security practices.",
      "Backup and recovery procedures, where applicable.",
      "Use of third-party infrastructure and security providers, if applicable.",
    ],

    note:
      "The company must confirm the actual encryption methods, security controls, hosting arrangements and backup practices. No encryption certification or standard is claimed in this draft.",
  },

  {
    id: "audit-retention",

    title: "Audit Trail & Data Retention",

    paragraphs: [
      "findoSoft includes account-level audit logging features intended to record relevant company activities and changes within the ERP application.",
      "The audit-related description should explain the categories of activity recorded and how long corresponding records are retained.",
    ],

    items: [
      "Create, update and delete activities.",
      "Stock intake and stock adjustment activities.",
      "Company settings changes.",
      "CSV and print export activity.",
      "Relevant actor, timestamp and before-and-after information, where recorded.",
    ],

    note:
      "Insert the approved audit log retention period, deletion rules, backup retention arrangements and procedures for handling customer requests.",
  },

  {
    id: "third-party-sharing",

    title: "Third-Party Data Sharing",

    paragraphs: [
      "The supplied findoSoft website specification states that customer data is not sold to third parties. The final policy should include this position only after company confirmation.",
      "The policy should separately explain whether information is processed or shared with infrastructure providers, service providers, payment providers or other authorized third parties.",
    ],

    items: [
      "Explain whether and how third-party service providers process customer information.",
      "Describe applicable legal or regulatory disclosure circumstances.",
      "Explain the safeguards and contractual arrangements governing service providers, where applicable.",
    ],

    note:
      "Confirm the no-third-party-data-selling statement and identify all actual third-party processors and permitted disclosures before publication.",
  },

  {
    id: "privacy-requests",

    title: "Privacy Requests & Contact",

    paragraphs: [
      "The final policy should identify how a customer or authorized individual can raise a privacy-related question or request concerning information handled through findoSoft.",
      "It should explain the available request channels, identity verification requirements and applicable response procedures.",
    ],

    items: [
      "Privacy and data-related enquiries.",
      "Requests for access or correction.",
      "Data export and deletion requests, where supported.",
      "Privacy complaints and escalations.",
    ],

    note:
      "Insert the approved privacy contact email, request-handling procedure and any applicable response timelines.",
  },

  {
    id: "policy-updates",

    title: "Changes to This Policy",

    paragraphs: [
      "The final policy should explain how findoSoft may update its Privacy Policy, how material changes are communicated and when revised terms take effect.",
      "The published document should display a verified effective date and last-updated date.",
    ],

    note:
      "Confirm the policy revision and notification procedure, effective date and approved legal contact information.",
  },
];

function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      eyebrow="Legal & Privacy"
      description="Understand the privacy, data ownership, security and information-handling matters addressed by findoSoft."
      sections={privacySections}
    />
  );
}

export default Privacy;