// data/insight-content/data-protection-board-portal-launch-2026-part7.ts
// Part 7: questions for would-be Consent Managers, interoperability standards, the Board's role in the consent ecosystem,
// Data Fiduciary integration planning, key takeaways.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DPB_PART_7 = `
<h2 id="cm-questions">Questions for would-be Consent Managers</h2>
<p>The First Schedule sets a demanding standard, and the conflict-of-interest rules shape the business model.${cite(6)}</p>
${checklist([
  "Can we be data-blind — unable to read the personal data shared through our platform?",
  "Is our revenue model free of conflicts with the Data Fiduciaries we onboard, their promoters and key managerial personnel?",
  "Do our directors and senior managers have directorships, shareholdings or financial relationships with Data Fiduciaries that would conflict?",
  "Can we keep consent, notice and sharing records for at least seven years and give them to Data Principals in machine-readable form?",
  "Can we run without sub-contracting our core obligations?",
  "Are we ready to publish our ownership details, including holdings above 2%?",
  "Can we obtain independent certification against the Board's interoperability standards?",
  "Are we prepared for periodic reporting to the Board and for its approval of any change of control?",
])}

<h2 id="standards">Interoperability standards</h2>
<p>Part A of the First Schedule requires independent certification that a Consent Manager's interoperable platform conforms to the technical, operational, financial and other conditions, and to the standards published by the Board.${cite(6)} Those standards determine how Consent Managers connect with Data Fiduciaries and with each other. Prospective applicants and integrating businesses should watch the portal for their publication and design flexibly until then.</p>

<h2 id="ecosystem">The Board's role in the consent ecosystem</h2>
${table(
  ["Actor", "Relationship with the Board"],
  [
    ["Consent Managers", "Register with the Board; subject to its oversight, audit reporting and approval of control changes"],
    ["Data Fiduciaries", "No registration; answerable to the Board for compliance from 13 May 2027"],
    ["Data Principals", "May use Consent Managers optionally; may complain to the Board after the grievance process"],
    ["Independent certifiers", "Certify Consent Manager platforms against the Board's standards"],
  ],
  "Who relates to the Board, and how"
)}
<p class="lg-source-note">DPDP Act section 6 and the First Schedule.${cite(3, 6)}</p>
${callout("info", "Consent Managers and Account Aggregators", "<p>The financial sector already has RBI-regulated Account Aggregators for consent-based sharing of financial information. DPDP Consent Managers are a separate, cross-sector category registered with the Data Protection Board. Firms in the financial sector should map how the two frameworks interact for their customers. See <a href=\"/insight/consent-managers-india\">consent managers in India</a>.</p>")}

<h2 id="integration-planning">Planning integration as a Data Fiduciary</h2>
${table(
  ["Step", "Detail"],
  [
    ["Decide whether to support Consent Managers", "Data Principals may choose to use them; plan how consents arriving through them will be accepted"],
    ["Map consent records", "Link consent artefacts from Consent Managers to your own records for section 6(10) evidence"],
    ["Handle withdrawals", "Process withdrawals arriving through Consent Managers within a reasonable time under section 6(6)"],
    ["Verify providers", "Integrate only with providers on the Board's published list"],
    ["Contract", "Agree technical and operational terms consistent with the First Schedule"],
  ],
  "Integration planning"
)}
<p class="lg-source-note">DPDP Act section 6 and the First Schedule.${cite(3, 6)}</p>

<h2 id="dpb-takeaways">Key takeaways</h2>
${checklist([
  "dpbi.gov.in went live on 13 November 2026 for Consent Manager registration",
  "Ordinary businesses do not register with the Board",
  "The Board was established in November 2025, but no Chairperson or Members had been appointed as of late November 2026",
  "Complaints, breach intimations and penalties concerning Data Fiduciaries start on 13 May 2027",
  "Supreme Court challenges are pending with no provision stayed; the next listing is 9 December 2026",
  "Prepare grievance handling, breach reporting and records now, and use only the official portal",
])}
<p class="lg-source-note">Summary of this guide.${cite(2, 5, 10, 11)}</p>
`;
