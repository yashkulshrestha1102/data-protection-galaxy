// data/insight-content/sector-specific-data-protection-part8.ts
// Part 8: a financial-sector control map, a patient journey map, an e-commerce journey map, a sector timeline.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, table } from "../guide-content/html";

export const SECTOR_PART_8 = `
<h2 id="control-map">A combined control map for financial services</h2>
${table(
  ["Control", "DPDP Act and Rules", "Sector frameworks"],
  [
    ["Board-approved policy", "Organisational measures (section 8(4)); SDF board reporting", "Board-approved cyber and IT policies under RBI, SEBI and IRDAI frameworks"],
    ["Encryption and masking", "Rule 6(1)(a)", "Encryption expectations across sector frameworks"],
    ["Access control", "Rule 6(1)(b)", "Privileged access management and reviews"],
    ["Logging and monitoring", "Rule 6(1)(c); logs kept a year (Rule 8(3))", "Security operations monitoring; CERT-In 180-day logs"],
    ["Backups and continuity", "Rule 6(1)(d)", "Business continuity and resilience testing"],
    ["Third-party risk", "Section 8(2); Rule 6(1)(f)", "Outsourcing and third-party policies; accountability for providers"],
    ["Incident reporting", "Rule 7 — Board and affected people", "CERT-In 6 hours; regulator-specific timelines"],
    ["Data location", "Section 16; Rule 13(4) for SDFs", "Payment data, digital lending, cloud and records rules"],
  ],
  "One control, several requirements"
)}
<p class="lg-source-note">Rule references from the DPDP Rules; sector frameworks summarised.${cite(2, 5, 7)}</p>

<h2 id="patient-journey">A patient journey data map</h2>
${table(
  ["Stage", "Data", "Ground and key duty"],
  [
    ["Appointment booking", "Name, phone, symptoms", "Specified purpose the patient provided data for; minimise symptom detail in booking tools"],
    ["Registration", "ID, address, insurance details", "Section 7(a) for data given for registration; retention where law requires; secure storage of ID copies"],
    ["Consultation and diagnosis", "Clinical notes, test results", "Section 7(a) for treatment the patient sought; strict access control; professional confidentiality"],
    ["Lab and imaging", "Samples, reports", "Processor contracts with labs"],
    ["Billing and insurance", "Payment and claim data", "Section 7(a) for billing; sharing with the insurer for the patient's claim; records kept as law requires"],
    ["Follow-up reminders", "Phone, appointment data", "Service messages; promotions need consent"],
    ["Records retention", "Full record", "Medical records rules; delete non-record data"],
    ["Emergency", "Any needed data", "Section 7 medical emergency legitimate use"],
  ],
  "From booking to records"
)}

<h2 id="ecommerce-journey">An e-commerce journey data map</h2>
${table(
  ["Stage", "Data", "Ground and key duty"],
  [
    ["Browsing", "Cookies, device data", "Consent for non-essential trackers; no tracking of children"],
    ["Account creation", "Name, email, phone", "Specified purpose; notice; no forced marketing consent"],
    ["Checkout", "Address, payment", "Section 7(a) for the order; payment data with RBI-regulated partners"],
    ["Delivery", "Address, phone shared with logistics", "Processor contracts; number masking"],
    ["Returns and support", "Order history, messages", "Service; retention limits"],
    ["Marketing", "Contact, preferences, purchases", "Consent per channel; TRAI rules for SMS"],
    ["Inactivity", "Account data", "Rule 8 erasure after three years for large platforms"],
  ],
  "From browsing to erasure"
)}
<p class="lg-source-note">Applying the DPDP Act, Rule 8, the E-Commerce Rules, RBI payment rules and TRAI rules.${cite(1, 2, 3, 9, 11)}</p>

<h2 id="sector-timeline">Sector rules timeline</h2>
${table(
  ["Date", "Rule"],
  [
    ["6 April 2018", "RBI storage of payment system data"],
    ["2020", "Consumer Protection (E-Commerce) Rules"],
    ["28 April 2022", "CERT-In cyber security directions"],
    ["October 2022", "Amendments to the IT Intermediary Rules"],
    ["30 November 2023", "Dark patterns guidelines"],
    ["April 2024", "RBI guidance on operational risk and resilience"],
    ["August 2024", "SEBI Cybersecurity and Cyber Resilience Framework"],
    ["12 February 2025", "TRAI amendments to commercial communication rules"],
    ["8 May 2025", "RBI Digital Lending Directions, 2025"],
    ["13 November 2025", "DPDP Rules notified; Labour Codes in force from 21 November 2025"],
    ["May 2027", "Main DPDP duties apply"],
  ],
  "Key dates across sectors"
)}
<p class="lg-source-note">Dates from the sources listed for this guide.${cite(3, 4, 5, 6, 7, 9, 10, 11, 12)}</p>
`;
