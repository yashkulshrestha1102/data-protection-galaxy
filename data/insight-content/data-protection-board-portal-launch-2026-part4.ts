// data/insight-content/data-protection-board-portal-launch-2026-part4.ts
// Part 4: Consent Manager registration through the portal — eligibility, obligations, documents, after registration,
// complaints against Consent Managers, Data Fiduciary integration.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const DPB_PART_4 = `
<h2 id="cm-registration">Consent Manager registration through the portal</h2>
<p>A Consent Manager is a person registered with the Board who acts as a single point of contact enabling a Data Principal to give, manage, review and withdraw consent through an accessible, transparent and interoperable platform (section 2(g)). Section 6(9) requires every Consent Manager to be registered with the Board, and Rule 4 with the First Schedule sets the conditions and obligations.${cite(3, 4, 6)} Using a Consent Manager remains optional for Data Principals.${cite(7)} For the concept in depth, see <a href="/insight/consent-managers-india">consent managers in India</a>.</p>

<h3>Eligibility — First Schedule, Part A</h3>
${table(
  ["Condition", "Summary"],
  [
    ["Entity", "A company incorporated in India"],
    ["Capacity", "Sufficient technical, operational and financial capacity"],
    ["Soundness", "Sound financial condition and general character of management"],
    ["Net worth", "At least ₹2 crore"],
    ["Business prospects", "Adequate volume of business, capital structure and earning prospects"],
    ["People", "Directors, key managerial personnel and senior management of good reputation for fairness and integrity"],
    ["Constitution", "Memorandum and articles providing for the conflict-of-interest obligations, amendable only with the Board's approval"],
    ["Interests of Data Principals", "Operations in the interests of Data Principals"],
    ["Certification", "Independent certification that the interoperable platform meets the Board's published standards and that the required measures are in place"],
  ],
  "Conditions of registration"
)}
<p class="lg-source-note">First Schedule, Part A, as summarised.${cite(6)}</p>

<h3>Obligations — First Schedule, Part B</h3>
${checklist([
  "Enable consent to onboarded Data Fiduciaries, directly or through a Fiduciary that holds the data",
  "Ensure shared personal data is not readable by the Consent Manager",
  "Keep records of consents given, denied and withdrawn, notices and sharing, available to the Data Principal in machine-readable form and retained for at least seven years",
  "Use a website or app as the primary means of access",
  "Not sub-contract or assign its obligations",
  "Take reasonable security safeguards and act in a fiduciary capacity towards Data Principals",
  "Avoid conflicts of interest with Data Fiduciaries and their promoters and key managerial personnel",
  "Publish information on promoters, directors, key managerial personnel, senior management and holdings above 2%",
  "Maintain audit mechanisms and report periodically to the Board",
  "Not transfer control without the Board's prior approval",
])}
<p class="lg-source-note">First Schedule, Part B, as summarised.${cite(6)}</p>

<h3>The application</h3>
${steps([
  { title: "Check eligibility", body: "Confirm incorporation, net worth of at least ₹2 crore with a chartered accountant's certificate, and the constitutional and certification conditions." },
  { title: "Prepare documents", body: "Trackers report 17 mandatory documents on the portal's application." },
  { title: "Apply through dpbi.gov.in", body: "Submit the application to the Board through the portal." },
  { title: "Assessment", body: "The Board assesses the application and may register the company, subject to its Chairperson and Members being in post." },
  { title: "Publication", body: "Registered Consent Managers are listed on the Board's website." },
])}
<p class="lg-source-note">PIB, the portal and trackers.${cite(1, 2, 11)}</p>

<h2 id="after-registration">After registration</h2>
<p>Registration brings continuing oversight. The Board can inquire into breaches of a Consent Manager's conditions of registration (section 27(1)(d)) — a power already in force — and, from 13 May 2027, into complaints by Data Principals about a Consent Manager's breach of its obligations.${cite(3, 8)} The Rules also allow the Board to suspend or cancel registration where the Consent Manager is not adhering to the conditions and obligations, after giving it an opportunity of being heard.${cite(4)}</p>
${callout("tip", "For Data Fiduciaries", "<p>Data Fiduciaries do not register on the portal. But they should be ready to accept consents and withdrawals arriving through registered Consent Managers, check the published list before integrating with any provider, and treat consent records from a Consent Manager as part of their own evidence under section 6(10).</p>")}

<h2 id="cm-checks">Checks before working with a Consent Manager</h2>
${checklist([
  "Confirm the provider appears on the Board's published list of registered Consent Managers",
  "Review its published ownership and conflict-of-interest disclosures",
  "Agree technical integration for consent, withdrawal and notice records",
  "Clarify how records will be made available if a dispute arises",
  "Treat claims of \"DPBI approval\" before registration with caution",
])}
`;
