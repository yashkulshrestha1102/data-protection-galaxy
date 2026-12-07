// data/guide-content/gdpr-vs-dpdpa-part5.ts
// Part 5: transfers in both directions, scenarios, a 90-day dual-compliance plan, myths.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49).
import { cite, table, steps } from "./html";

export const GVD_PART_5 = `
<h2 id="transfers-both">Transfers in both directions</h2>
${table(
  ["Direction", "Rules that apply", "Practical tools"],
  [
    ["EU to India", "GDPR Chapter V — India has no adequacy decision", "2021 Standard Contractual Clauses with a transfer impact assessment; binding corporate rules for groups"],
    ["India to the EU", "DPDPA section 16 — permitted unless the country is restricted; sector rules may require local storage", "Contract terms with the recipient; check sector localisation"],
    ["India to the EU and back (e.g. group shared services)", "Both regimes", "Map flows, apply SCCs for EU-origin data, monitor Indian notifications"],
    ["Remote access from India to EU-hosted data", "Treated as a transfer under the GDPR", "SCCs, access controls, encryption and logging"],
  ],
  "Transfers compared"
)}
<p class="lg-source-note">GDPR Chapter V, EU adequacy decisions and SCCs; DPDPA section 16.${cite(1, 3, 4, 8)} See <a href="/insight/cross-border-data-transfer">cross-border data transfer</a>.</p>

<h2 id="scenarios">Scenarios</h2>
${table(
  ["Business", "GDPR position", "DPDPA position", "Priority actions"],
  [
    ["Indian SaaS company with EU business customers", "Processor for customers' data; controller for its own marketing", "Data Processor for Indian clients; Fiduciary for its own data", "Article 28 terms and SCCs; DPDPA processor terms; dual breach process"],
    ["EU retailer selling to Indian consumers", "Controller", "Data Fiduciary for Indian customers", "DPDPA notices and consent; notify every breach to the Board and customers; verifiable parental consent if serving under-18s"],
    ["Indian D2C brand shipping to Europe", "Controller targeting EU users; EU representative likely", "Data Fiduciary", "Cookie consent for EU and India; legitimate interests mapping; EU representative"],
    ["Multinational with Indian GCC", "Group processing of EU data; transfers to India", "Fiduciary for Indian employees' and customers' data; s.17(1)(d) for foreign data under contract", "Intra-group SCCs; DPDPA programme for Indian data"],
  ],
  "Dual-compliance scenarios"
)}

<h2 id="plan-90">A 90-day dual-compliance plan</h2>
${steps([
  { title: "Days 1–15: inventory and tagging", body: "Build one record of processing tagged with the GDPR basis and the DPDPA ground for each activity, and the users' locations." },
  { title: "Days 16–35: grounds and consent", body: "Resolve the legitimate interests gap for Indian users; redesign consent journeys to the stricter standard with an Indian language option." },
  { title: "Days 36–50: notices and rights", body: "Publish layered notices; extend the rights portal to cover portability and objection for EU users and nomination and grievance for Indian users." },
  { title: "Days 51–70: breaches and vendors", body: "Adopt the stricter breach rule; combine Article 28 and DPDPA processor terms; put SCCs in place for EU-origin data." },
  { title: "Days 71–90: children, assessments and governance", body: "Treat under-18s as children for India; adopt one DPIA method; report readiness to management." },
])}
<p class="lg-source-note">Applying the GDPR, the DPDPA and the DPDP Rules.${cite(1, 2, 3)}</p>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"GDPR compliance means DPDPA compliance.\"", "Grounds, children, breach notification and notices differ."],
    ["\"The DPDPA copied the GDPR.\"", "It borrows concepts but is shorter and structured differently, with consent managers, nomination and duties on individuals."],
    ["\"Health data needs explicit consent in India.\"", "There is no special category; the ordinary consent or legitimate use rules apply."],
    ["\"India restricts transfers like the EU.\"", "India allows transfers unless a country is restricted; the EU restricts transfers without safeguards."],
    ["\"Fines in India are a percentage of turnover.\"", "They are fixed maximums by type of breach."],
    ["\"Indians can claim compensation under the DPDPA.\"", "The Act provides penalties, not compensation."],
  ],
  "GDPR vs DPDPA myths"
)}
<p class="lg-source-note">From the GDPR and the DPDPA.${cite(1, 3)}</p>
`;
