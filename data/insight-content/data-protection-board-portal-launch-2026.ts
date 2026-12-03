// data/insight-content/data-protection-board-portal-launch-2026.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { DPB_PART_2 } from "./data-protection-board-portal-launch-2026-part2";
import { DPB_PART_3 } from "./data-protection-board-portal-launch-2026-part3";
import { DPB_PART_4 } from "./data-protection-board-portal-launch-2026-part4";
import { DPB_PART_5 } from "./data-protection-board-portal-launch-2026-part5";
import { DPB_PART_6 } from "./data-protection-board-portal-launch-2026-part6";
import { DPB_PART_7 } from "./data-protection-board-portal-launch-2026-part7";
import { DPB_PART_8 } from "./data-protection-board-portal-launch-2026-part8";
import { DPB_PART_9 } from "./data-protection-board-portal-launch-2026-part9";
import { DPB_PART_10 } from "./data-protection-board-portal-launch-2026-part10";

// Sources: 1 DPBI portal · 2 PIB Consent Manager release · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 commencement
// 6 First Schedule · 7 KS&K portal note · 8 Privacy Labs timeline · 9 PPC Land Board status · 10 India Data Law Board status
// 11 India Data Law weekly updates · 12 Digital India Corporation digital office · 13 Selection committee report · 14 PIB Rules explainer
const sources = [SRC.dpbiPortal, SRC.cmPortalPib, SRC.dpdpAct, SRC.dpdpRules, SRC.dpdpRulesR1, SRC.dpdpRulesSch1, SRC.ksandkPortal, SRC.privacyLabsNov2026, SRC.ppcBoard, SRC.indiaDataLawBoard, SRC.indiaDataLawNews, SRC.dicDigitalOffice, SRC.dpbSelection, SRC.dpdpRulesPib];

const faqs = [
  {
    q: "When did the Data Protection Board portal go live?",
    a: "The portal at dpbi.gov.in was launched by MeitY Secretary S. Krishnan as the Consent Manager registration framework took effect on 13 November 2026. PIB published the announcement on 14 November 2026.",
  },
  {
    q: "What can be done on the portal today?",
    a: "Eligible companies can apply for registration as Consent Managers. The Board is to publish a list of registered Consent Managers on its website. Complaints by individuals and other Board functions start on 13 May 2027.",
  },
  {
    q: "Can individuals file DPDP complaints on the portal now?",
    a: "Not for ordinary DPDP complaints. The Board's complaint and inquiry functions in respect of Data Fiduciaries apply from 13 May 2027. Individuals should first use the Data Fiduciary's grievance process, which the Act requires before approaching the Board.",
  },
  {
    q: "Has the Board's Chairperson been appointed?",
    a: "Not as of late November 2026, according to trackers that monitor the Gazette and official announcements. Applications were invited in May and June 2026. Check the portal and the Gazette for any later appointment.",
  },
  {
    q: "Do ordinary businesses need to register on the portal?",
    a: "No. Registration on the portal is for companies applying to become Consent Managers. Data Fiduciaries do not register with the Board under the DPDP Act.",
  },
  {
    q: "What is the official address of the portal?",
    a: "dpbi.gov.in. Use only the official .gov.in domain and be wary of look-alike websites or emails claiming to offer registration or compliance certificates from the Board.",
  },
  {
    q: "Who decides Consent Manager applications?",
    a: "The Data Protection Board. Because its Chairperson and Members had not been appointed as of late November 2026, applications can be filed but decisions depend on appointments being made.",
  },
  {
    q: "What are the main eligibility conditions for a Consent Manager?",
    a: "A company incorporated in India with sufficient technical, operational and financial capacity, sound management, net worth of at least ₹2 crore, directors and managers of good reputation, constitutional documents addressing conflicts of interest, and independent certification of its interoperable platform.",
  },
  {
    q: "How long must a Consent Manager keep consent records?",
    a: "At least seven years, or longer if agreed with the Data Principal or required by law, under Part B of the First Schedule. The records must be available to the Data Principal, including in machine-readable form on request.",
  },
  {
    q: "Is using a Consent Manager mandatory?",
    a: "No. Data Principals may give, manage, review and withdraw consent through a Consent Manager, but they can also deal with Data Fiduciaries directly.",
  },
  {
    q: "Who sits on the Board?",
    a: "The Act provides for a Chairperson and Members notified by the Government; four Members were notified in November 2025. Members must have relevant expertise, at least one must be a legal expert, and each serves a two-year term with eligibility for re-appointment.",
  },
  {
    q: "How are the Chairperson and Members selected?",
    a: "Under Rule 17, a search-cum-selection committee chaired by the Cabinet Secretary recommends the Chairperson, and a committee chaired by the MeitY Secretary recommends Members; both include the Legal Affairs Secretary and two experts.",
  },
  {
    q: "What did the Kerala High Court say about the Board?",
    a: "In C.R. Neelakandan v Union of India on 7 October 2026, government counsel said the Board was constituted but not yet functional, and the petition was disposed of on the expectation that it would be made functional within eight weeks. Commentators note this was not a binding direction.",
  },
  {
    q: "Is the DPDP Act under challenge in the Supreme Court?",
    a: "Yes. The Supreme Court issued notice on 27 October 2026 on challenges to the Act and Rules, including provisions setting up the Board. No provision has been stayed, and the matter is next listed on 9 December 2026.",
  },
  {
    q: "Will the Board hold hearings in person?",
    a: "The Act requires the Board to function as a digital office as far as practicable, and Rule 20 allows proceedings without the physical presence of any individual. Expect online filing, hearings and orders.",
  },
  {
    q: "Where do appeals against the Board go?",
    a: "To the Appellate Tribunal (TDSAT), within 60 days of the Board's order, under section 29.",
  },
  {
    q: "Can the Board award compensation to individuals?",
    a: "No. Penalties under the DPDP Act are paid to the Government. Individuals seeking compensation must look to other laws where they apply.",
  },
  {
    q: "What should our privacy notice say about the Board?",
    a: "Rule 3 requires notices to describe how to complain to the Board. Explain that the person should first use your grievance process and, if not satisfied, may complain to the Data Protection Board through its official website.",
  },
  {
    q: "How will breach intimations be filed?",
    a: "Rule 7 applies from 13 May 2027 and requires intimation to the Board without delay and a detailed report within 72 hours. The Board's digital systems are the expected channel, but the procedure had not been published at the time of writing.",
  },
  {
    q: "Could the May 2027 date change?",
    a: "Only by an amendment to the DPDP Rules. MeitY floated shortening the timeline in January 2026, but no amendment had been made as of the latest reports, and the Board's own FAQ gives 13 May 2027.",
  },
  {
    q: "Why does grievance handling matter for the Board?",
    a: "Section 13(3) requires a Data Principal to exhaust the business's grievance route before complaining to the Board, and Rule 14 requires responses within a published period of no more than 90 days. A good grievance process resolves most issues before they reach the Board.",
  },
  {
    q: "What company law steps does a Consent Manager applicant need?",
    a: "Typically a board resolution approving the application, a special resolution altering the memorandum and articles to include the First Schedule conflict-of-interest provisions, filing that resolution with the Registrar in Form MGT-14 within 30 days, a chartered accountant's net worth certificate, and a review of directors' interests.",
  },
  {
    q: "What should we do if we receive a notice from the Board?",
    a: "Verify it came through official channels, log deadlines, assemble the response team, preserve evidence, establish the facts, consider remedial options such as a voluntary undertaking, and file an accurate response through the prescribed digital channel.",
  },
  {
    q: "Can the Board seize our equipment during an inquiry?",
    a: "The Act states that the Board shall not prevent access to premises or take equipment into custody in a way that may adversely affect a person's day-to-day functioning. It does have civil court powers to summon persons and require documents.",
  },
  {
    q: "How can we check that a Consent Manager is genuine?",
    a: "Look it up on the Board's published list at dpbi.gov.in, match its corporate details, read its published ownership and conflict-of-interest disclosures, and recheck periodically because registration can be suspended or cancelled.",
  },
  {
    q: "Is the portal the same as the Board's digital office?",
    a: "The portal is the Board's public website and currently handles Consent Manager applications. The Act requires the Board to function as a digital office, and Digital India Corporation describes a DPDP Digital Office complaint management system; how the two will fit together for complaints from May 2027 is still to be seen.",
  },
  {
    q: "Are there concerns about the Board's independence?",
    a: "The Board's design has been publicly debated, and provisions setting it up are among those challenged before the Supreme Court. The Act requires the Board to function as an independent body; the Government establishes it, notifies the number of Members and selects them through committees under Rule 17.",
  },
  {
    q: "What happens to Consent Manager applications filed before appointments?",
    a: "They can be filed through the portal, but the Board needs its Chairperson and Members to assess and decide them. Applicants should expect decisions only after appointments are notified.",
  },
  {
    q: "Does the portal launch change anything for small businesses today?",
    a: "Not directly. Small businesses do not register with the Board. They should use the time before 13 May 2027 to set up notices, a grievance process with a log, breach response basics and a published contact point.",
  },
  {
    q: "How often should we check the portal?",
    a: "At least monthly until May 2027, and immediately after major announcements, to catch appointments, published standards, complaint and breach intimation procedures, and the list of registered Consent Managers.",
  },
  {
    q: "If the Board is appointed after May 2027, can it look at earlier conduct?",
    a: "Obligations apply from 13 May 2027 regardless of appointments. Once functioning, the Board can inquire into breaches of those obligations, including conduct after that date but before it was fully constituted.",
  },
  {
    q: "Who should own Board-related readiness inside an organisation?",
    a: "The DPO or data protection lead, working with legal, the company secretary for governance and Consent Manager matters, the security team for breach intimation, and customer service for grievance handling.",
  },
  {
    q: "Where is the Data Protection Board based?",
    a: "The notification of 13 November 2025 that established the Board placed its head office in the National Capital Region. Because the Board is designed as a digital office, most interactions are expected to be online rather than in person.",
  },
  {
    q: "Is the Board the same as CERT-In?",
    a: "No. CERT-In is the national agency for cyber security incident response under the IT Act, with its own six-hour reporting rule. The Data Protection Board adjudicates compliance with the DPDP Act. A cyber incident involving personal data may need reports to both from 13 May 2027.",
  },
  {
    q: "What is a Consent Manager's net worth requirement?",
    a: "At least ₹2 crore, under Part A of the First Schedule to the DPDP Rules. Trackers report that the portal application asks for a chartered accountant's certificate confirming it, among 17 mandatory documents.",
  },
  {
    q: "Can a foreign company register as a Consent Manager?",
    a: "Not directly. The First Schedule requires the applicant to be a company incorporated in India. A foreign group would need an Indian company that meets all the conditions, including net worth, management and conflict-of-interest requirements, and that can run the platform itself without sub-contracting its core obligations.",
  },
];

const PART_1 = `
<p class="lg-lead">On 13 November 2026, India's Data Protection Board got a public front door: the official portal at dpbi.gov.in, launched as the Consent Manager registration framework under the Digital Personal Data Protection Act, 2023 took effect. The launch is a real milestone, but it is easy to read too much into it. The Board has been established in law since November 2025, yet its Chairperson and Members had not been appointed as of late November 2026, and its complaint and penalty functions for ordinary businesses start only on 13 May 2027. This guide sets out what the portal does now, what it does not yet do, how the Board is built in law, the status of appointments and litigation, how Consent Manager registration works, and how organisations should prepare.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> the launch at a glance · what the portal does now · what it does not yet do · timeline · the Board in law · composition and qualifications · selection and service conditions · functions and when they start · digital office · appeals and mediation · appointment status · court proceedings · what the gap means · Consent Manager registration · eligibility · obligations · documents · after registration · complaints against Consent Managers · the complaint journey from May 2027 · breach intimation · preparing for digital proceedings · readiness checklist · scenarios · fake portal warning · myths · a guide for individuals · other remedies · Board and sector regulators · notice wording · management briefing · responding to a Board notice · documents the Board may ask for · limits on inquiry powers · company law steps for applicants · verifying Consent Managers · grievance handling as the gateway · readiness by size · Board-facing plan to May 2027 · using a Consent Manager · the debate over the Board's design · what changes on 13 May 2027 · a note on accuracy · questions for Consent Managers · interoperability standards · the consent ecosystem · integration planning · key takeaways · FAQs</nav>

<h2 id="at-a-glance">The launch at a glance</h2>
${table(
  ["Point", "Detail"],
  [
    ["Portal", "dpbi.gov.in — the official website of the Data Protection Board of India"],
    ["Launched", "13 November 2026, by MeitY Secretary S. Krishnan; announced by PIB on 14 November 2026"],
    ["What took effect", "Consent Manager registration — Rule 4, section 6(9) and section 27(1)(d)"],
    ["Main function now", "Applications from eligible Indian companies for registration as Consent Managers"],
    ["What starts later", "Complaints, breach intimations and inquiries concerning Data Fiduciaries — from 13 May 2027"],
    ["Board leadership", "No Chairperson or Members appointed as of late November 2026"],
    ["Queries", "secretary@dpbi.gov.in, as listed by PIB"],
  ],
  "Key facts"
)}
<p class="lg-source-note">PIB, the portal and trackers of the Board's status.${cite(1, 2, 8, 10, 11)}</p>

<h2 id="does-now">What the portal does now</h2>
<p>PIB's announcement describes a single live function: companies incorporated in India with adequate technical, operational and financial capacity and a net worth of at least ₹2 crore can apply to the Board through the portal for registration as Consent Managers. The Board will assess applications and may register qualifying companies, and will publish the list of registered Consent Managers on its website.${cite(2)} Trackers report that the application lists 17 mandatory documents, including a chartered accountant's certificate of net worth.${cite(11)}</p>

<h2 id="does-not-yet">What it does not yet do</h2>
${table(
  ["Function", "Position"],
  [
    ["Complaints by individuals against Data Fiduciaries", "From 13 May 2027, after the person has used the Data Fiduciary's grievance process"],
    ["Breach intimations by Data Fiduciaries", "Rule 7 applies from 13 May 2027"],
    ["Inquiries and penalties against Data Fiduciaries", "Sections 27, 28 and 33 functions concerning Data Fiduciaries apply from 13 May 2027"],
    ["Decisions on Consent Manager applications", "Depend on the Board's Chairperson and Members being appointed"],
  ],
  "Not yet available"
)}
<p class="lg-source-note">Commencement under Rule 1 and reports on the portal's functions.${cite(5, 7, 8, 10)}</p>
${callout("warn", "A portal is not yet a functioning regulator", "<p>The portal can receive Consent Manager applications, but the Board needs its Chairperson and Members to decide them. Treat the launch as infrastructure arriving ahead of the institution, not as the start of enforcement.</p>")}

<h2 id="timeline">Timeline</h2>
${table(
  ["Date", "Event"],
  [
    ["11 August 2023", "DPDP Act receives assent"],
    ["13 November 2025", "DPDP Rules notified; Board established under section 18 with its head office in the National Capital Region; Rules 1, 2 and 17–21 in force"],
    ["6 May 2026", "MeitY invites applications for the Chairperson and Members"],
    ["6 June 2026", "Recruitment advertisement for a Chairperson and four Members"],
    ["7 October 2026", "Government tells the Kerala High Court the Board is constituted but not yet functional"],
    ["27 October 2026", "Supreme Court issues notice on challenges to the DPDP Act and Rules; no provision stayed"],
    ["13 November 2026", "Consent Manager registration takes effect; portal launched"],
    ["9 December 2026", "Next listing of the Supreme Court challenges"],
    ["13 May 2027", "Remaining provisions, including complaints, breach intimations and penalties, take effect"],
  ],
  "From establishment to full operation"
)}
<p class="lg-source-note">Rule 1, PIB and trackers of the Board's status and litigation.${cite(2, 5, 9, 10, 11)}</p>
`;

const body = PART_1 + DPB_PART_2 + DPB_PART_3 + DPB_PART_4 + DPB_PART_5 + DPB_PART_6 + DPB_PART_8 + DPB_PART_9 + DPB_PART_10 + DPB_PART_7;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const dpbPortal2026: InsightUpdate = {
  excerpt:
    "The Data Protection Board portal (dpbi.gov.in) went live on 13 November 2026 for Consent Manager registration. What it does now, what starts on 13 May 2027, the Board's law and appointment status, court cases, and how to prepare.",
  content,
  readTime: readTimeOf(content),
  updated: "3 Dec 2026",
  faqs,
  sources,
};
