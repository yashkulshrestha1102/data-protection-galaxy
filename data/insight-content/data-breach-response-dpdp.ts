// data/insight-content/data-breach-response-dpdp.ts
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, checklist, steps, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { BR_PART_2 } from "./data-breach-response-dpdp-part2";
import { BR_PART_3 } from "./data-breach-response-dpdp-part3";
import { BR_PART_4 } from "./data-breach-response-dpdp-part4";
import { BR_PART_5 } from "./data-breach-response-dpdp-part5";
import { BR_PART_6 } from "./data-breach-response-dpdp-part6";
import { BR_PART_7 } from "./data-breach-response-dpdp-part7";
import { BR_PART_8 } from "./data-breach-response-dpdp-part8";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 CERT-In directions (PIB) · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks
// 7 Cyber crime portal · 8 DPDP Rules explainer (PIB)
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.certIn, SRC.gdpr, SRC.dpbiPortal, SRC.cyberIndia2026, SRC.cybercrimePortal, SRC.dpdpRulesPib];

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
  {
    q: "When does the 72-hour clock start?",
    a: "From when the Data Fiduciary becomes aware of the breach. The Rules do not define awareness, so a cautious approach treats it as the point at which the organisation is reasonably certain a breach involving personal data has occurred, and records that time.",
  },
  {
    q: "Is a misdirected email a personal data breach?",
    a: "Usually yes. Sending personal data to the wrong person is an accidental disclosure that compromises confidentiality, so it must be intimated to the Board and the affected people, even if the recipient deletes it.",
  },
  {
    q: "Can we ask the Board for more than 72 hours?",
    a: "Yes. Rule 7 allows a longer period for the detailed report if the Board allows it on a written request. The initial intimation is still due without delay.",
  },
  {
    q: "What must the notice to affected people contain?",
    a: "A description of the breach (nature, extent, timing and location), its likely consequences for them, mitigation measures taken or being taken, safety measures they can take, and contact details of a person who can answer questions. It must be concise, clear and plain and sent through their account or registered contact.",
  },
  {
    q: "Who notifies when the breach happens at our vendor?",
    a: "The Data Fiduciary. The processor should notify the Fiduciary quickly under the contract and support it, but the Rule 7 duty to notify the Board and affected people rests with the Fiduciary.",
  },
  {
    q: "Does a ransomware attack always need DPDP notification?",
    a: "If personal data was encrypted, stolen or made unavailable, yes. Loss of access compromises availability even if backups restore the data quickly, and data theft before encryption adds a confidentiality breach.",
  },
  {
    q: "Can a voluntary undertaking help after a breach?",
    a: "Yes. Under section 32 the Board may accept a voluntary undertaking — for example to complete specified remedial steps by a date — and doing so bars proceedings on its contents unless the undertaking is not honoured.",
  },
  {
    q: "What does the Board consider when setting a penalty?",
    a: "Section 33(2) lists the nature, gravity and duration of the breach, the type of personal data, repetition, gains made or losses avoided, mitigation action and its timeliness and effectiveness, proportionality and the likely impact on the person.",
  },
  {
    q: "Do affected individuals get compensation under the DPDP Act?",
    a: "The Act provides for penalties paid to the Government rather than compensation to individuals. The earlier compensation provision in section 43A of the IT Act was omitted by the DPDP Act.",
  },
  {
    q: "How long must logs be kept for breach investigation?",
    a: "The DPDP Rules require logs and associated personal data to be kept for at least one year for detecting and investigating unauthorised access, unless another law requires otherwise. CERT-In separately requires ICT logs for 180 days within India.",
  },
  {
    q: "Are paper records covered by the breach rules?",
    a: "The DPDP Act covers digital personal data, including data collected offline and later digitised. Paper files that were never digitised fall outside its breach regime, but where the same data also exists digitally, treat the incident carefully and record the assessment.",
  },
  {
    q: "What if we discover an old breach years later?",
    a: "The Rule 7 duties run from when the organisation becomes aware, so the Board intimation, notices to affected people and the 72-hour report are still due. Explain the delay in discovery and the improvements made to detection.",
  },
  {
    q: "Should breach severity decide whether we notify?",
    a: "No. Severity levels are useful for deciding how many people and resources to mobilise, but under the DPDP Act every personal data breach must be intimated to the Board and affected people.",
  },
  {
    q: "What safety advice should a breach notice give?",
    a: "Advice matched to the data: change passwords and enable two-step verification where credentials leaked; watch for phishing and fake calls where contact details leaked; contact the bank where financial details leaked; be alert to misuse of identity documents where ID copies leaked.",
  },
  {
    q: "Do small businesses have lighter breach duties?",
    a: "No. Rule 7 applies to every Data Fiduciary regardless of size. A short, rehearsed playbook covering containment, CERT-In, the Board, affected people and the 72-hour report is enough for most small businesses.",
  },
  {
    q: "Does a processor have to tell its clients about a breach?",
    a: "Yes, under its contract, and in time for the client to meet Rule 7. Clients usually set a fixed number of hours for processor notice and require cooperation with investigations and notices.",
  },
  {
    q: "What should the 72-hour report look like?",
    a: "A factual document covering the six items in Rule 7(2)(b): updated details, the events and reasons behind the breach, mitigation measures, findings about who caused it, remedial measures to prevent recurrence, and a report on notices sent to affected people. Where facts are unknown, say so and give a date for an update.",
  },
  {
    q: "Should the board of directors be told about a breach?",
    a: "For serious breaches, yes, and early. Directors need to know what happened, who is affected, which regulators have been told, what decisions need their input and when they will be updated. Penalties fall on the Data Fiduciary, and boards are increasingly asked how they oversaw data protection.",
  },
  {
    q: "Should we report a breach to the police?",
    a: "Where the breach involves a crime such as hacking, extortion or insider theft, a police complaint — including through the National Cyber Crime Reporting Portal — can help recovery and later proceedings. It does not replace Rule 7, CERT-In or regulator notices, and legal advice before filing helps keep all reports consistent.",
  },
  {
    q: "Can a press release replace individual breach notices?",
    a: "No. Rule 7 requires notice to each affected Data Principal through their user account or registered contact method. A public statement can supplement direct notices but cannot replace them, and should be consistent with what the Board and CERT-In were told.",
  },
  {
    q: "Is a stolen encrypted laptop a breach?",
    a: "It depends on whether confidentiality was compromised. If the device used strong full-disk encryption and the key was not exposed, there may be no compromise; if the device was unlocked or the key was stored with it, treat it as a breach. Record the evidence and reasoning either way.",
  },
];

const body = `
<p class="lg-lead">No security programme stops every incident. What regulators judge is how quickly you detect it, how honestly you report it, and how well you protect the people affected. India's Digital Personal Data Protection Act, 2023 (DPDP Act) and Rule 7 of the DPDP Rules, 2025 set one of the strictest breach-notification regimes in the world: <strong>every</strong> personal data breach must be reported, to both the regulator and the individuals. This article explains exactly what the law requires and gives a response playbook you can adopt.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> what counts as a breach · Rule 7 notifications · other clocks · response playbook · vendor breaches · readiness checklist · penalties · grey zones · when the clock starts · Rule 7 element by element · the first 72 hours · CERT-In in detail · sector regulators · reporting crime · response roles · evidence and forensics · ransomware · communications · processor clauses · notice templates · breach register · inquiry, undertakings and penalty factors · Rule 6 prevention · children · cross-border incidents · SDFs · tabletop scenarios · worked examples · board metrics · cyber insurance · myths · incident response plan · severity levels · safety advice by data type · detection sources · GDPR comparison · client notices · post-incident review · 90-day readiness plan · breach types · paper records · late discovery · acquisitions · repeat incidents · small business playbook · sample 72-hour report · questions from the Board · briefing directors · readiness before May 2027 · FAQs</nav>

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
  <li><strong>Sector regulators:</strong> banks, payment operators, insurers and securities firms have their own incident-reporting rules.${cite(6)}</li>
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
<p class="lg-source-note">Schedule to the DPDP Act.${cite(1)} Rule 7 applies from around May 2027, 18 months after the DPDP Rules were notified.${cite(2, 8)}</p>
<p>See an illustrative walkthrough in our <a href="/resources/case-studies/data-breach-healthcare">healthcare breach case study</a>, learn where reports go on the <a href="/board">Data Protection Board</a> page, and check the full <a href="/penalties">penalty schedule</a>.</p>
`;

const content = body + BR_PART_2 + BR_PART_3 + BR_PART_4 + BR_PART_5 + BR_PART_6 + BR_PART_7 + BR_PART_8 + faqSection(faqs) + sourcesSection(sources);

export const breachResponse: InsightUpdate = {
  excerpt:
    "Breach notification under the DPDP Act and Rule 7: what counts as a breach, what to tell affected people and the Data Protection Board, the 72-hour report, CERT-In's 6-hour rule, vendor breaches and a response playbook.",
  content,
  readTime: readTimeOf(content),
  updated: "2 Dec 2026",
  faqs,
  sources,
};
