// data/insight-content/gdpr-compliance-guide-part8.ts
// Part 8: processor records template, BCRs, Switzerland, governing law, annual calendar.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, table } from "../guide-content/html";

export const GDPR_PART_8 = `
<h2 id="processor-records">Records of processing for an Indian processor</h2>
<p>Article 30(2) requires processors to keep their own records.${cite(1)}</p>
${table(
  ["Field", "Example"],
  [
    ["Processor and representative details", "Indian company name and address; EU representative if appointed; DPO if any"],
    ["Controllers on whose behalf you process", "Each EU client, with contact details"],
    ["Categories of processing for each controller", "Customer support, payroll processing, software development and testing"],
    ["Transfers to third countries", "India (remote access and storage), with SCCs Module 2 and supplementary measures"],
    ["Security measures", "Reference to the Article 32 security schedule"],
  ],
  "Article 30(2) record"
)}
<p>Keep one record per client relationship, linked to the DPA and SCCs, so you can answer client and regulator questions quickly. Update it whenever a client, service, sub-processor or delivery location changes, and review the whole set at least once a year alongside your DPDP inventory so that both stay accurate and consistent.</p>

<h2 id="bcrs">Binding Corporate Rules for groups</h2>
<p>Groups with operations in both the EU and India can use Binding Corporate Rules under Article 47 for intra-group transfers. BCRs must be approved by a supervisory authority through the consistency mechanism and require substantial effort, so they suit large groups with many intra-group flows; most companies use SCCs instead.${cite(1)}</p>

<h2 id="switzerland">Switzerland</h2>
<p>Switzerland's revised Federal Act on Data Protection came into force on 1 September 2023. It is close to the GDPR in many respects and has its own rules on transfers abroad, including recognition of the EU SCCs with Swiss adjustments. Indian companies with Swiss clients should check Swiss-specific terms in DPAs and transfer mechanisms alongside the GDPR.</p>

<h2 id="governing-law">Governing law and jurisdiction</h2>
<p>The SCCs are governed by the law of an EU member state and include their own jurisdiction clauses; they cannot be overridden by a main agreement governed by Indian law.${cite(4)} Indian vendors should accept that the SCCs and data protection terms follow EU law even when the commercial contract is governed by Indian law, and make sure the documents are consistent.</p>

<h2 id="annual-calendar">An annual GDPR calendar</h2>
${table(
  ["When", "Activity"],
  [
    ["Monthly", "Data subject requests and incidents review; new client and vendor contracts checked"],
    ["Quarterly", "Access reviews for EU data; sub-processor changes notified to clients; leadership report"],
    ["Twice a year", "Breach tabletop including a processor scenario; notice and cookie review"],
    ["Annually", "Scope memo and records refreshed; TIAs reviewed; DPIAs revisited; training; internal audit"],
    ["On change", "New country, new sub-processor, new AI feature, new EU client — review before go-live"],
  ],
  "GDPR calendar"
)}
<h2 id="readiness-questions">Ten questions to test your GDPR readiness</h2>
<ol>
  <li>Can we show a written scope decision explaining why and how the GDPR applies to us?</li>
  <li>Do we know every place EU personal data is stored and every team that can access it, including from India?</li>
  <li>Is there a lawful basis recorded for every purpose, with legitimate-interests assessments where used?</li>
  <li>Do EU users see compliant notices and a cookie banner without pre-ticked choices?</li>
  <li>Can we answer an access or erasure request within one month?</li>
  <li>Have we signed Article 28 terms and the right SCC module for every transfer?</li>
  <li>Could we support a client's transfer impact assessment with a written briefing on Indian law?</li>
  <li>Would we notify a client of a breach within the contractual deadline, with the facts they need?</li>
  <li>Have we decided, in writing, whether we need a DPO and an EU or UK representative?</li>
  <li>Is GDPR work joined up with our DPDP programme, or are we running two disconnected efforts?</li>
</ol>
<p>Every "no" is a task for the roadmap. Revisit the list each year and whenever the business enters a new market or launches a significant new product.${cite(1)}</p>
`;
