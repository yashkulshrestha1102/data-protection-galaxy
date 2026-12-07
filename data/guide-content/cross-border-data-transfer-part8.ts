// data/guide-content/cross-border-data-transfer-part8.ts
// Part 8: three case files worked end to end, red flags that should stop a transfer, and an annual review routine.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_8 = `
<h2 id="case-files">Three case files, worked end to end</h2>
<p>The examples below are illustrative. They show how the route finder, the contract sets and the transfer file come together in real deals. Facts are simplified; real deals need legal review.</p>

<h3 id="case-eu-bank">Case file 1: an EU bank outsources card disputes to an Indian BPO</h3>
${table(
  ["Step", "Decision"],
  [
    ["Direction and roles", "Inbound. The EU bank is the controller; the Indian BPO is a processor"],
    ["Rulebook", `GDPR Chapter V — India has no adequacy decision, so the SCCs are needed${cite(5, 6)}. On the Indian side, the cardholders are outside India and the work is under a contract with a foreign person, so section 17(1)(d) applies; sections 8(1) and 8(5) still apply${cite(1)}`],
    ["Contract set", "Master services agreement; Article 28 terms; SCCs Module 2 with Annexes I–III; the bank's security schedule"],
    ["Clause 14 support", "The BPO provides its India law annex and its request register, which shows no requests for the bank's data"],
    ["Supplementary measures", "Agents need readable data, so encryption alone does not solve the scenario; the bank relies on its Clause 14 assessment plus access controls, virtual desktops without download, logging and the BPO's request policy"],
    ["Sub-processors", "The BPO's US ticketing tool is listed in Annex III; flow-down terms signed; the bank is notified 30 days before changes"],
    ["Indian duties that remain", `CERT-In incident reporting and log rules for the BPO's systems${cite(10)}; reasonable security safeguards under section 8(5)`],
  ],
  "Case file 1"
)}

<h3 id="case-nbfc">Case file 2: an Indian NBFC adopts a US loan origination SaaS</h3>
${table(
  ["Step", "Decision"],
  [
    ["Direction and roles", "Outbound. The NBFC is the Data Fiduciary; the SaaS provider is a Data Processor"],
    ["Rulebook", `DPDP Act sections 4–8 and 16, Rule 6 and Rule 15${cite(1, 2)}; RBI outsourcing directions for a material IT outsourcing${cite(12)}; RBI digital lending rules on India storage of lending data`],
    ["Architecture decision", "The vendor offers an India region. Primary storage and processing are set to India; the vendor's US support staff get just-in-time, logged access"],
    ["Contract set", "SaaS agreement with RBI minimum contents, RBI audit rights reaching subcontractors and a stated governing law; DPDP clauses for security, breach notice, erasure, location and government requests"],
    ["Due diligence", "Questionnaire scored acceptable with conditions: one-year log retention to be enabled; breach notice tightened from \"without undue delay\" to a fixed number of hours"],
    ["Exit", "Data export format and 90-day migration support agreed; tested in a sandbox before go-live"],
  ],
  "Case file 2"
)}

<h3 id="case-healthtech">Case file 3: an Indian health-tech app uses a Singapore analytics vendor</h3>
${table(
  ["Step", "Decision"],
  [
    ["Direction and roles", "Outbound. The app is the Data Fiduciary; the analytics vendor is a processor"],
    ["Rulebook", `DPDP Act — no sector localisation rule for health generally, so section 16 and Rule 15 govern the transfer itself${cite(1, 2)}`],
    ["Minimisation", "Only event data with pseudonymous identifiers is sent; health record contents stay in India"],
    ["Children", `Users under 18 are excluded from analytics; section 9 bars tracking, behavioural monitoring and targeted advertising directed at children${cite(1)}`],
    ["Contract set", "DPA with no use for the vendor's own purposes, deletion after 13 months, Singapore-only processing and notice of government requests"],
    ["Transfer file", "Route decision, questionnaire, DPA, event schema and review date recorded"],
  ],
  "Case file 3"
)}

<h2 id="red-flags">Red flags that should pause a transfer</h2>
${table(
  ["Red flag", "Why it matters", "What to do"],
  [
    ["The destination is restricted under a section 16 notification", "Transfers to that country are not allowed", `Stop the flow; use the exit plan${cite(1)}`],
    ["Payment system data would be stored abroad", "RBI requires the entire payment data to be stored only in India", `Redesign; foreign processing only with deletion and return within the RBI timeline${cite(3)}`],
    ["The vendor will not say where data is processed", "You cannot check section 16, Rule 15 or sector rules", "Do not proceed until a location schedule is agreed"],
    ["The vendor uses customer data to train its own models by default", "It may act as a Data Fiduciary, outside your notice and purposes", "Switch off, or exclude personal data contractually"],
    ["No breach notice commitment in hours", "You may miss the Board's 72-hour report", `Negotiate a fixed outer limit${cite(2)}`],
    ["A Significant Data Fiduciary sends data specified for localisation", "Rule 13(4) prohibits that transfer once specified", `Keep the data and its traffic data in India${cite(2)}`],
    ["An inbound client asks you to sign SCCs as a controller for a processing service", "You would take on controller duties", "Correct the module before signing"],
  ],
  "Stop and check"
)}
${callout("warn", "Restriction notifications are still pending", `<p>As of late 2026 no country had been restricted under section 16 and no Rule 15 order had been made public.${cite(17)} That can change by notification, which is why every outbound contract should include relocation and exit terms now.</p>`)}

<h2 id="annual-review">An annual review routine</h2>
<p>Transfers drift. Vendors add regions, teams add tools and laws change. A short annual review — and a trigger-based review when something changes — keeps the transfer file accurate.</p>
${checklist([
  "Re-run the route finder for every flow and compare with last year's decision",
  "Check for new section 16 notifications, Rule 15 orders and Rule 13(4) specifications",
  "Check sector circulars: RBI, SEBI, IRDAI and telecom licence changes",
  "Refresh the India law annex for clients and note any changes in Indian access laws",
  "Confirm sub-processor lists and processing locations with each vendor",
  "Test one exit plan and one breach notice chain end to end",
  "Review the government request log and update transparency statistics",
  "Report the results and open actions to senior management",
])}
<p class="lg-source-note">Review items reflect the DPDP Act and Rules, sector rules and SCC obligations described in this guide.${cite(1, 2, 3, 6)}</p>
`;
