// data/guide-content/ccpa-cpra-overview-part9.ts
// Part 9: training by team, questions for management, a CCPA glossary.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, table, checklist } from "./html";

export const CCPA_PART_9 = `
<h2 id="training">Training by team</h2>
${table(
  ["Team", "What they need to know"],
  [
    ["Marketing and growth", "Which pixels and SDKs count as sharing; GPC; symmetrical consent banners; financial incentive rules"],
    ["Engineering", "Suppressing trackers on opt-out; applying opt-outs to accounts; deletion across systems and vendors"],
    ["Customer support", "Recognising requests in any form; no verification for opt-outs; timelines; escalation"],
    ["HR and recruitment", "Notices to applicants and employees; handling staff requests"],
    ["Procurement and legal", "Service provider, contractor and third-party terms; vendor oversight"],
    ["Management", "Enforcement trends, penalty exposure and the 2026 rules"],
  ],
  "Training needs"
)}
<p class="lg-source-note">Drawn from the CCPA, its regulations and enforcement record.${cite(1, 4, 8, 9, 10)}</p>

<h2 id="management-questions">Questions management should ask</h2>
${checklist([
  "Have we tested the CCPA thresholds this year, using group revenue?",
  "Do we know every pixel, SDK and partner that receives Californians' data?",
  "Does our website honour GPC, including for logged-in users?",
  "Are opt-out and accept choices equally easy on every banner?",
  "Do all vendors and partners have CCPA contract terms?",
  "Are we a data broker anywhere, and are we registered?",
  "Which risk assessments, audits and ADMT duties apply, and when?",
])}

<h2 id="ccpa-glossary">CCPA glossary</h2>
${table(
  ["Term", "Meaning"],
  [
    ["Business", "A for-profit entity that determines purposes and means of processing, does business in California and meets a threshold"],
    ["Consumer", "A natural person who is a California resident, including employees and B2B contacts"],
    ["Service provider", "A vendor processing on the business's behalf under a contract with mandatory terms"],
    ["Contractor", "A person given personal information for a business purpose under a contract with mandatory terms and a certification"],
    ["Third party", "A recipient that is neither a service provider nor a contractor"],
    ["Sell", "Disclose for money or other valuable consideration"],
    ["Share", "Disclose for cross-context behavioural advertising"],
    ["Opt-out preference signal", "A browser or device signal, such as Global Privacy Control, that communicates an opt-out"],
    ["ADMT", "Automated decision-making technology, subject to rules from 1 January 2027 for significant decisions"],
    ["CalPrivacy", "The name now also used by the California Privacy Protection Agency"],
  ],
  "Glossary"
)}
<p class="lg-source-note">CCPA definitions, regulations and agency materials.${cite(1, 3, 4, 12)}</p>
`;
