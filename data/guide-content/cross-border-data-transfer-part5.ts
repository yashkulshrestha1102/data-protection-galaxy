// data/guide-content/cross-border-data-transfer-part5.ts
// Part 5: inbound flows from the UK (IDTA, Addendum, DUAA data protection test) and the US (sector agreements, Data Security
// Program onward-transfer terms), plus how to handle other exporters' templates.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const XBG_PART_5 = `
<h2 id="uk-inbound">Data from the United Kingdom</h2>
<p>The UK left the EU's transfer system but kept a similar one. India has no UK adequacy regulations, so UK exporters need an appropriate safeguard. Two standard documents issued by the Information Commissioner under section 119A of the Data Protection Act 2018 came into force on 21 March 2022: the <strong>International Data Transfer Agreement (IDTA)</strong> and the <strong>International Data Transfer Addendum</strong> to the EU SCCs.${cite(13)} Contracts using the old EU clauses with UK adjustments had to be replaced by 21 March 2024.</p>
${table(
  ["Option", "When it suits an Indian importer", "Practical note"],
  [
    ["IDTA (standalone)", "The client only transfers UK data and prefers a UK-only document", "A single agreement with tables describing the parties, data and security; covers controller and processor scenarios"],
    ["EU SCCs plus the UK Addendum", "The client sends both EU and UK data", "One set of SCCs covers both; the Addendum's Part 1 tables identify the parties, the SCC modules and clauses used, and the appendix information, and Part 2 contains mandatory clauses"],
  ],
  "UK transfer documents"
)}
<p class="lg-source-note">ICO, International Data Transfer Addendum, version B1.0.${cite(13)}</p>
<h3 id="uk-duaa">The UK data protection test after 5 February 2026</h3>
<p>The Data (Use and Access) Act 2025 changed the UK standard. Its transfer provisions, commenced on 5 February 2026, replace the "essentially equivalent" approach with a statutory <strong>data protection test</strong>: the standard of protection after the transfer must not be <strong>materially lower</strong> than under UK law.${cite(14)} The IDTA and the Addendum continue to be used, and UK exporters still assess whether the test is met for a transfer made under them. For an Indian importer the practical requests are similar to EU ones — a description of Indian law, security measures and request handling — but expect UK clients to accept a lighter, risk-based assessment.</p>
${callout("tip", "One India briefing, two audiences", "<p>Maintain one India law annex (see the transfer impact assessment section above) and add a short UK cover note. Keep both dated and reviewed at least annually, or sooner when Indian law changes — for example when Rule 15 orders or section 16 notifications are issued.</p>")}

<h2 id="us-inbound">Data from the United States</h2>
<p>The US has no general federal rule that restricts sending personal data abroad. Inbound US work is shaped instead by sector laws, state laws and contracts, and since 2025 by a national security rule.</p>
${table(
  ["Source of the requirement", "What the Indian recipient usually signs or does"],
  [
    ["Health privacy rules for covered entities and their vendors", "A business associate-style agreement with security, breach notice and subcontractor terms set by the client"],
    ["Financial privacy rules", "Service provider terms restricting use and disclosure, plus the client's information security schedule"],
    ["California and other state privacy laws", "Service provider or contractor terms limiting use to the business purpose — see the <a href=\"/resources/guides/ccpa-cpra-overview\">CCPA/CPRA guide</a>"],
    ["US Data Security Program (28 CFR Part 202), effective 8 April 2025", "Where a US person engages in data brokerage of covered data with a foreign person that is not a covered person, a contract term requiring the foreign recipient not to engage in onward data brokerage of the same data with a country of concern or covered person"],
  ],
  "US inbound requirements"
)}
<p>Under 28 CFR 202.302 the US person must contractually require the foreign person to refrain from such onward data brokerage and must report known or suspected violations of that requirement.${cite(16)} Indian analytics, data enrichment and marketing firms that license US datasets should expect these clauses and should not resell or share the data with companies in or controlled from a country of concern. India is not a country of concern under the rule, so ordinary vendor work for US clients is not prohibited by it — but the contracts and diligence questions will still arrive.</p>
${checklist([
  "Identify any US dataset obtained by licence or purchase, rather than as a service provider",
  "Add a prohibition on onward brokerage to countries of concern and covered persons to downstream contracts",
  "Screen your own investors, group companies and data customers against the covered person definitions where US data is involved",
  "Keep evidence of the screening for client audits",
])}

<h2 id="other-exporters">Other exporters' templates</h2>
<p>Clients in other countries send their own templates. The common pattern is the same: a description of the transfer, security terms, onward transfer limits, breach notice, deletion, cooperation with the regulator and sometimes local-law warranties. The <a href="/insight/global-data-protection-laws">global data protection laws overview</a> summarises the transfer tools in each major law.</p>
${table(
  ["What the template asks", "Typical Indian response"],
  [
    ["Process only on instructions and for the stated purpose", "Accept; align with your statement of work"],
    ["Security equal to the exporter's law", "Accept with an Annex of specific measures you already run; resist open-ended obligations to follow any future policy"],
    ["Breach notice in a fixed number of hours", "Agree a realistic number that your monitoring supports"],
    ["Onward transfer only with consent", "Accept; maintain a sub-processor list and notice mechanism"],
    ["Cooperate with the exporter's regulator", "Accept within limits of Indian law"],
    ["Local-law warranties", "Give factual statements about Indian law, supported by your India law annex"],
    ["Data localisation in the exporter's country", "Check feasibility before signing; it may rule out Indian processing altogether"],
  ],
  "Responding to foreign templates"
)}
${callout("warn", "Check that the template matches your role", "<p>Some exporters send controller-to-controller templates for what is really a processor service, or vice versa. A mismatch can leave your company with controller duties — such as its own transparency obligations — that it never planned for.</p>")}
`;
