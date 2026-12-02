// data/insight-content/sector-specific-data-protection-part7.ts
// Part 7: professional services, manufacturing and B2B, real estate, fitness and wellness, connected vehicles,
// utilities, a combined regulatory register.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, table, checklist } from "../guide-content/html";

export const SECTOR_PART_7 = `
<h2 id="professional">Professional services: law, accounting and company secretarial firms</h2>
<p>Law firms, chartered accountants and company secretaries hold large amounts of client personal data — directors' identity documents, shareholders' details, employees' payroll, litigants' records. Professional confidentiality rules already apply; the DPDP Act adds its own duties.${cite(1)}</p>
${table(
  ["Activity", "Typical role", "DPDP points"],
  [
    ["Filings for a client company (incorporation, annual returns, director KYC)", "Often a processor for the client, or a fiduciary where the professional decides how to deliver statutory work", "Contracts covering roles; secure handling of ID documents; retention for professional and statutory periods"],
    ["Audit and tax work", "Usually an independent fiduciary with professional duties", "Notices in engagement letters; security; retention under professional standards"],
    ["Legal advice and litigation", "Fiduciary for client matters", "Section 17(1)(a) exempts processing necessary to enforce legal rights or claims from most duties; security still applies"],
    ["Firm's own marketing and newsletters", "Fiduciary", "Consent and opt-outs"],
    ["Staff and articled clerks", "Employer", "Section 7(i) employment processing; notices and retention"],
  ],
  "Professional firms and the DPDP Act"
)}
${checklist([
  "Engagement letters that state roles and data handling",
  "Secure portals instead of email attachments for identity documents",
  "Access limited to the team on each engagement",
  "Retention set by professional and statutory requirements, then deletion",
  "Vendor contracts for practice management and document storage tools",
])}

<h2 id="manufacturing">Manufacturing and B2B businesses</h2>
<p>Even businesses with no consumers process personal data: employees and contract workers, visitors, distributors' and dealers' staff, warranty claimants and B2B contacts. Priorities are employee data, CCTV and access control at plants, dealer portals and B2B marketing consent. See <a href="/insight/employee-data-dpdp-act">employee data</a>.</p>

<h2 id="real-estate">Real estate developers and brokers</h2>
<p>Property leads are heavily shared between developers, channel partners and portals, and often resold. Developers are Data Fiduciaries for their marketing; leads without evidence of consent naming them carry risk. Buyers' KYC and payment records follow legal retention needs, and site-visit registers and CCTV need limited retention. See <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.${cite(1)}</p>

<h2 id="wellness">Fitness, wellness and beauty</h2>
<p>Gyms, wellness apps and clinics collect body measurements, health conditions, menstrual and sleep data, photos and payment details. The DPDP Act has no special category for this data, but its sensitivity raises security and breach-harm expectations. Use it only for the service the person signed up for, keep marketing consent separate, and check apps' third-party SDKs.${cite(1)}</p>

<h2 id="vehicles">Connected vehicles and mobility devices</h2>
<p>Connected cars, two-wheelers and telematics devices collect location, driving behaviour and sometimes in-cabin data. Manufacturers and service providers should define roles with dealers, insurers and fleet operators, collect only what each feature needs, let owners control sharing, and secure data flows from devices to the cloud.</p>

<h2 id="utilities">Utilities and smart meters</h2>
<p>Smart meters can reveal household routines. Utilities and their technology vendors should limit collection frequency to what billing and grid management need, protect consumption data, and avoid secondary uses without a lawful basis.</p>

<h2 id="register">One regulatory register</h2>
<p>A single register of every rule that touches personal data keeps a multi-regulator programme manageable.</p>
${table(
  ["Field", "Example"],
  [
    ["Rule", "RBI Digital Lending Directions, 2025"],
    ["Regulator", "Reserve Bank of India"],
    ["Data affected", "Loan applicants' data collected through apps"],
    ["Requirement", "Explicit consent with audit trail; storage in India"],
    ["DPDP interaction", "Aligns with consent and notice; adds localisation"],
    ["Owner", "Head of Digital Lending Compliance"],
    ["Evidence", "Consent logs; hosting records"],
    ["Review date", "Quarterly"],
  ],
  "Regulatory register entry"
)}
<p class="lg-source-note">Example based on the RBI Digital Lending Directions.${cite(4)}</p>
`;
