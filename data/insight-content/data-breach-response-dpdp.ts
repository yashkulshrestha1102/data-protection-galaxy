// data/insight-content/data-breach-response-dpdp.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions (PIB) · 4 GDPR
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn, SRC.gdpr];

const faqs = [
  {
    q: "What is a personal data breach under the DPDP Act?",
    a: "Any unauthorised processing of personal data, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability (section 2(u)).",
  },
  {
    q: "Does every personal data breach have to be reported in India?",
    a: "Yes. Unlike the GDPR, the DPDP Act has no risk threshold. Section 8(6) requires the Data Fiduciary to intimate every personal data breach to the Data Protection Board and to each affected Data Principal, in the form and manner set by Rule 7.",
  },
  {
    q: "What is the 72-hour rule in the DPDP Rules?",
    a: "After an initial intimation to the Board without delay, the Data Fiduciary must send the Board a detailed report within 72 hours of becoming aware of the breach, or a longer period the Board allows on written request. It covers updated facts, causes, mitigation, findings about who caused the breach, measures to prevent recurrence and the intimations sent to affected people.",
  },
  {
    q: "Do breaches also have to be reported to CERT-In?",
    a: "Specified cyber incidents must be reported to CERT-In within 6 hours of noticing them under its directions of 28 April 2022. One incident can therefore require a CERT-In report, a DPDP intimation and, in regulated sectors, a regulator report.",
  },
  {
    q: "What is the penalty for not reporting a breach?",
    a: "Up to ₹200 crore for failing to intimate the Board or affected Data Principals, and up to ₹250 crore for failing to take reasonable security safeguards to prevent the breach in the first place.",
  },
];

const body = `
<p class="lg-lead">No security programme stops every incident. What regulators judge is how quickly you detect it, how honestly you report it, and how well you protect the people affected. India's Digital Personal Data Protection Act, 2023 (DPDP Act) and Rule 7 of the DPDP Rules, 2025 set one of the strictest breach-notification regimes in the world: <strong>every</strong> personal data breach must be reported, to both the regulator and the individuals. This article explains exactly what the law requires and gives a response playbook you can adopt.</p>

<h2 id="what-is-a-breach">What counts as a personal data breach</h2>
<p>The Act defines a personal data breach as any unauthorised processing of personal data, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability (section 2(u)).${cite(1)} That covers far more than hacking:</p>
<ul>
  <li>a ransomware attack that locks a customer database (loss of access and availability);</li>
  <li>an email with a spreadsheet of customer data sent to the wrong recipient (disclosure);</li>
  <li>a misconfigured cloud bucket left open to the internet;</li>
  <li>an employee downloading customer records without authorisation;</li>
  <li>a lost unencrypted laptop with personal data.</li>
</ul>

<h2 id="two-notifications">Rule 7: two notifications, two audiences</h2>
<p>Section 8(6) requires the Data Fiduciary to intimate every breach to the Data Protection Board and each affected Data Principal.${cite(1)} Rule 7 sets the content and timing:${cite(2)}</p>
${table(
  ["To", "When", "What it must contain"],
  [
    ["Each affected Data Principal", "Without delay, in a concise, clear and plain manner, through their user account or registered contact method", "A description of the breach (nature, extent, timing and location); its likely consequences for them; mitigation measures taken or being taken; safety measures they can take; and contact details of a person who can answer questions"],
    ["Data Protection Board — initial intimation", "Without delay", "A description of the breach, including its nature, extent, timing, location and likely impact"],
    ["Data Protection Board — detailed report", "Within 72 hours of becoming aware, or a longer period the Board allows on written request", "Updated and detailed information; the events, circumstances and reasons leading to the breach; mitigation measures; findings about the person who caused it; measures to prevent recurrence; and a report on the intimations sent to affected people"],
  ],
  "Breach intimation under Rule 7 of the DPDP Rules"
)}
${callout(
  "warn",
  "No risk threshold",
  `<p>The GDPR lets organisations skip regulator notification when a breach is unlikely to result in a risk, and tell individuals only when the risk is high.${cite(4)} The DPDP Act has no such filter. If you copy a GDPR runbook that screens out 'low-risk' breaches, you will under-report in India.</p>`
)}

<h2 id="other-clocks">Other clocks that may run at the same time</h2>
<ul>
  <li><strong>CERT-In:</strong> specified cyber incidents must be reported within 6 hours of noticing them, and ICT logs kept for 180 days in India (directions of 28 April 2022).${cite(3)}</li>
  <li><strong>Sector regulators:</strong> banks, payment operators, insurers and securities firms have their own incident-reporting rules.</li>
  <li><strong>Foreign laws:</strong> a breach affecting EU residents may need notification to an EU authority within 72 hours where feasible (GDPR Article 33).${cite(4)}</li>
  <li><strong>Contracts:</strong> enterprise clients often require notice within 24–48 hours.</li>
</ul>

<h2 id="playbook">A breach response playbook</h2>
${steps([
  { title: "Detect and escalate", body: "Make it easy for staff and vendors to report suspected incidents. Start the clock log the moment someone becomes aware." },
  { title: "Contain", body: "Isolate affected systems, revoke compromised credentials, close exposed storage and preserve evidence (logs, images, emails)." },
  { title: "Assess", body: "Work out what data, which people, how many, since when, and the likely harm. Decide whether CERT-In and sector reports are also needed." },
  { title: "Intimate the Board without delay", body: "Send the initial description as soon as you have the basic facts. Do not wait for the investigation to finish." },
  { title: "Tell affected people", body: "Explain in plain language what happened, what it means for them, what you are doing and what they should do — for example, change passwords or watch for phishing." },
  { title: "Send the 72-hour report", body: "Give the Board the detailed report with causes, mitigation, findings, prevention measures and the intimations sent. If you need more time, ask the Board in writing." },
  { title: "Fix and learn", body: "Close the root cause, update controls and vendor terms, record lessons learned and brief the board of directors." },
])}

<h2 id="processors">When the breach happens at a vendor</h2>
<p>The Data Fiduciary remains responsible for breaches at its Data Processors (section 8(1)) and must have a valid contract with them (section 8(2)).${cite(1)} Your processing agreements should require the vendor to tell you within hours, not days, share forensic findings, and cooperate with notifications — otherwise you cannot meet the 72-hour report.</p>

<h2 id="readiness">Breach readiness checklist</h2>
${checklist([
  "A written incident response plan covering DPDP, CERT-In and sector reporting",
  "A named incident lead, legal adviser and communications owner, with deputies",
  "Templates for the Board intimation, the 72-hour report and the notice to individuals",
  "Contact details for affected people kept current, so intimation is possible",
  "Logs kept for at least one year (DPDP Rules) and 180 days in India (CERT-In)",
  "Vendor contracts with short breach-notice deadlines",
  "A breach register that records every incident and the decisions taken",
  "A tabletop exercise at least once a year",
])}

<h2 id="penalties">What is at stake</h2>
${table(
  ["Failure", "Maximum penalty"],
  [
    ["Not taking reasonable security safeguards to prevent a personal data breach", "₹250 crore"],
    ["Not intimating the Board or affected Data Principals of a breach", "₹200 crore"],
  ]
)}
<p class="lg-source-note">Schedule to the DPDP Act.${cite(1)} Rule 7 applies from around May 2027, 18 months after the DPDP Rules were notified.${cite(2)}</p>
<p>See an illustrative walkthrough in our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a>, learn where reports go on the <a href="/board">Data Protection Board</a> page, and check the full <a href="/penalties">penalty schedule</a>.</p>
`;

const content = body + faqSection(faqs) + sourcesSection(sources);

export const breachResponse: InsightUpdate = {
  excerpt:
    "Breach notification under the DPDP Act and Rule 7: what counts as a breach, what to tell affected people and the Data Protection Board, the 72-hour report, CERT-In's 6-hour rule, vendor breaches and a response playbook.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
