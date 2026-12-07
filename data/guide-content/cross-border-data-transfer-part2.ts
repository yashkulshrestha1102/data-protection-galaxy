// data/guide-content/cross-border-data-transfer-part2.ts
// Part 2: the transfer route finder — direction, roles, which rulebook applies, scenario table, section 17(1)(d) test.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 RBI payment data · 4 GDPR · 5 EU adequacy · 6 EU SCCs ·
// 7 PIB · 8 IT Act · 9 Interception Rules 2024 · 10 CERT-In · 11 RBI IT outsourcing 2023 · 12 RBI outsourcing 2025 ·
// 13 UK Addendum · 14 UK DUAA · 15 EDPB supplementary measures · 16 US DSP 202.302 · 17 status review 2026).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_2 = `
<h2 id="route-finder">The transfer route finder: which rulebook applies?</h2>
<p>Most cross-border confusion comes from applying the wrong law to a flow. Before drafting anything, answer three questions for each flow: <strong>which direction</strong> is the data moving, <strong>whose law</strong> governs the sender, and <strong>what role</strong> each party plays. The answers decide which contract you need and which regulator could ask about it.</p>
${table(
  ["Question", "Why it matters", "Where the answer leads"],
  [
    ["Is the data leaving India or arriving in India?", "Outbound flows are governed by Indian law; inbound flows are governed mainly by the sending country's law", "Outbound: DPDP Act section 16, Rule 15 and sector rules. Inbound: the exporter's transfer rules (GDPR Chapter V, UK GDPR, others)"],
    ["Whose personal data is it?", "Data of people in India attracts the full DPDP Act; data of people outside India processed under a foreign contract may fall in section 17(1)(d)", "Decides how much of the DPDP Act applies to the Indian party"],
    ["Who decides the purpose and means?", "The decider is the Data Fiduciary (India) or controller (EU/UK); the party acting on instructions is the processor", "Decides which contract module or template fits"],
    ["Is a regulated sector involved?", "Payment, banking, securities, insurance and telecom rules can override the open default", "May require India storage, regulator audit rights or approvals"],
    ["Could a foreign State reach the data?", "Rule 15 targets availability of data to foreign States; EU exporters assess Indian government access", "Drives encryption, key control and disclosure clauses"],
  ],
  "Five questions to ask about every flow"
)}
<p class="lg-source-note">DPDP Act sections 2, 3, 16 and 17; DPDP Rules, Rule 15; GDPR Chapter V.${cite(1, 2, 4)}</p>

<h3 id="roles-map">Matching Indian and foreign role labels</h3>
<p>Indian law uses "Data Fiduciary" and "Data Processor"; the GDPR and UK GDPR use "controller" and "processor". The concepts line up closely, which makes it possible to use one set of facts for both analyses. A Data Fiduciary is any person who alone or with others determines the purpose and means of processing; a Data Processor processes on behalf of a Data Fiduciary (section 2(i) and 2(k)).${cite(1)} The GDPR definitions in Article 4(7) and 4(8) follow the same logic.${cite(4)}</p>
${table(
  ["Indian label (DPDP Act)", "EU / UK label (GDPR)", "Typical example in a cross-border deal"],
  [
    ["Data Fiduciary", "Controller", "An Indian bank deciding to use a foreign CRM; an EU retailer sending customer data to Indian support staff"],
    ["Data Processor", "Processor", "An Indian BPO handling an EU client's customer tickets; a US cloud host storing an Indian app's data"],
    ["Joint Data Fiduciaries (“alone or in conjunction with other persons”)", "Joint controllers (Article 26)", "Two group companies running a shared loyalty programme"],
    ["Sub-processor (not a defined term; a processor engaged by a processor)", "Sub-processor", "The Indian BPO's own ticketing SaaS vendor in the US"],
  ],
  "Role labels across regimes"
)}
${callout("tip", "One fact sheet, two analyses", "<p>Write a single flow description — parties, data categories, people affected, purposes, systems, locations, retention, access — and reuse it for the DPDP assessment, the GDPR Annex I and any sector filing. Inconsistent descriptions across documents are a common audit finding.</p>")}

<h2 id="scenarios-routes">Twelve common flows and the route for each</h2>
<p>The table below shows the usual answer for flows that Indian businesses meet every week. It is a starting point, not a substitute for checking the facts of each deal.</p>
${table(
  ["Flow", "Direction and roles", "Main rules", "Usual paperwork"],
  [
    [`Indian D2C brand stores customer data with a US cloud provider`, `Outbound; Indian company is Data Fiduciary, cloud provider is Data Processor`, `DPDP Act sections 8 and 16; Rule 6 security; Rule 15 if an order is made${cite(1, 2)}`, `Cloud DPA with security, breach, deletion and location terms`],
    [`Indian NBFC uses a Singapore-hosted fraud analytics tool`, `Outbound; NBFC is Data Fiduciary; vendor is processor`, `DPDP Act plus RBI outsourcing directions; payment data rules if payment data is involved${cite(3, 11, 12)}`, `Outsourcing agreement meeting RBI contents; DPDP clauses; India-storage evidence where applicable`],
    [`Indian payment aggregator processes transactions abroad`, `Outbound; payment system data`, `RBI payment data storage directive — entire payment data stored only in India${cite(3)}`, `Architecture that keeps the data in India; deletion and repatriation evidence for any foreign processing`],
    [`EU retailer outsources customer support to an Indian BPO`, `Inbound; EU retailer is controller, Indian BPO is processor`, `GDPR Chapter V — no adequacy for India${cite(4, 5)}; DPDP section 17(1)(d) for the Indian side${cite(1)}`, `EU SCCs Module 2, Article 28 terms, transfer impact assessment support`],
    [`Indian BPO in that deal uses a US ticketing SaaS`, `Onward transfer from India to the US; BPO is processor, SaaS is sub-processor`, `SCC Clause 8.8 onward transfers and Clause 9 sub-processors${cite(6)}`, `Sub-processor approval; flow-down terms at least as protective as the SCCs`],
    [`UK insurer sends policy data to an Indian claims processor`, `Inbound from the UK`, `UK GDPR transfer rules as amended by the Data (Use and Access) Act 2025${cite(14)}`, `UK IDTA, or EU SCCs with the UK Addendum${cite(13)}`],
    [`US health provider sends patient records to an Indian medical coding firm`, `Inbound from the US`, `US sector law (for example health privacy rules) and contract`, `Business associate-style agreement and security schedule required by the client`],
    [`US data broker licenses a consumer dataset to an Indian analytics firm`, `Inbound from the US`, `US Data Security Program — onward-transfer clause required for data brokerage to non-covered foreign persons${cite(16)}`, `Contract banning onward brokerage to countries of concern or covered persons`],
    [`Indian subsidiary shares employee data with its EU parent's HR system`, `Outbound from India`, `DPDP Act — employment legitimate use under section 7(i) or consent; section 8 duties${cite(1)}`, `Intra-group data sharing agreement; notice to employees`],
    [`Indian GCC of a US group processes global customer data`, `Mostly inbound (foreign data), some outbound (Indian staff data)`, `Foreign transfer rules for customer data; section 17(1)(d) for foreign data; full DPDP Act for Indian staff data${cite(1)}`, `Intra-group agreement with separate schedules for each data set`],
    [`Indian start-up sends support chats to an overseas AI model API`, `Outbound; start-up is Data Fiduciary; API provider is processor if it acts on instructions`, `DPDP Act sections 4–8 and 16; check whether the provider uses inputs for its own purposes${cite(1)}`, `API terms with no training on customer data, retention limits, region choice`],
    [`Indian company receives a request from a foreign authority for Indian customer data`, `Potential outbound disclosure to a foreign State`, `Rule 15 requirements if specified; DPDP purpose limitation; contract and local law${cite(2)}`, `Government request procedure; legal review before any disclosure`],
  ],
  "Route finder for common flows"
)}

<h2 id="s17-test">Section 17(1)(d): a quick test for Indian service providers</h2>
<p>Section 17(1)(d) matters most for inbound work. It says that the provisions of Chapter II (except sections 8(1) and 8(5)), Chapter III and section 16 do not apply where personal data of Data Principals <strong>not within the territory of India</strong> is processed pursuant to any contract entered into with any person outside the territory of India by any person based in India.${cite(1)} Apply it element by element:</p>
${table(
  ["Element", "Question", "If the answer is no"],
  [
    ["Data Principals outside India", "Are all the people whose data is processed outside India?", "Data of people in India in the same system gets full DPDP treatment"],
    ["Contract with a person outside India", "Is the processing done under a contract with a foreign person?", "Processing under an Indian contract does not qualify"],
    ["Person based in India", "Is the processing entity based in India?", "The exemption is not available"],
    ["What still applies", "Section 8(1) responsibility and section 8(5) security safeguards, plus Chapters IV onwards", "—"],
  ],
  "Applying section 17(1)(d)"
)}
${callout("warn", "Mixed data sets", "<p>A global helpdesk or HR platform often mixes foreign and Indian individuals. Tag records by the person's location at the point of collection and apply the full DPDP Act to the Indian records. Do not assume the whole system is exempt because the main client is foreign.</p>")}
<p>The exemption does not remove CERT-In's directions, which apply to service providers, intermediaries, data centres and body corporates in India whatever the origin of the data.${cite(10)}</p>

<h2 id="who-signs">Who signs what: a document map</h2>
${checklist([
  "Outbound processor flow: a data processing agreement under section 8(2) with the Rule 6(1)(f) security provision",
  "Outbound flow in a regulated sector: the sector outsourcing agreement as well (for RBI entities, the directions' minimum contents and offshore terms)",
  "Inbound EU flow: the 2021 SCCs in the right module, with Annexes I–III completed",
  "Inbound UK flow: the IDTA, or the EU SCCs plus the UK Addendum",
  "Inbound US flow: the client's sector agreement, plus onward-transfer terms where the US Data Security Program applies",
  "Intra-group flows: one group agreement with schedules per data set and per direction",
  "Every flow: a short internal record of the route chosen, the date and the approver",
])}
<p class="lg-source-note">Rule 6(1)(f), DPDP Rules; RBI outsourcing directions; EU SCCs; UK Addendum; 28 CFR 202.302.${cite(2, 11, 12, 6, 13, 16)}</p>
`;
