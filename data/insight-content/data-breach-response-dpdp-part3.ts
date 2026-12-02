// data/insight-content/data-breach-response-dpdp-part3.ts
// Part 3: CERT-In in detail, sector reporting overview, law enforcement, the response team, evidence and forensics,
// ransomware, communications.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 CERT-In · 4 GDPR · 5 DPB portal · 6 Sector cyber frameworks · 7 Cyber crime portal · 8 DPDP Rules explainer).
import { cite, callout, table, checklist } from "../guide-content/html";

export const BR_PART_3 = `
<h2 id="cert-in-detail">CERT-In directions in more detail</h2>
<p>CERT-In's directions of 28 April 2022 apply to service providers, intermediaries, data centres, body corporates and government organisations. They require reporting of specified cyber incidents within 6 hours of noticing them or being told of them. The listed incident types include data breaches, data leaks, unauthorised access to IT systems and data, and ransomware attacks, among others.${cite(3)}</p>
${table(
  ["Requirement", "Detail"],
  [
    ["Reporting window", "Within 6 hours of noticing or being notified of a reportable incident"],
    ["Point of contact", "Designate a point of contact to interface with CERT-In"],
    ["Logs", "Maintain ICT system logs for a rolling 180 days within Indian jurisdiction"],
    ["Time synchronisation", "Synchronise system clocks with the specified national time sources"],
    ["Information requests", "Provide information and assistance when CERT-In asks"],
  ],
  "Key CERT-In requirements"
)}
<p class="lg-source-note">From CERT-In's directions and FAQs.${cite(3)}</p>
<p>CERT-In and the DPDP Act differ in purpose. CERT-In collects incident information for national cyber security response; the DPDP Act protects the people whose data was affected. A CERT-In report does not satisfy Rule 7, and Rule 7 does not replace CERT-In. The DPDP Rules also require Data Fiduciaries to keep logs and associated personal data for at least one year for detecting and investigating unauthorised access, unless another law requires otherwise.${cite(2)}</p>

<h2 id="sector-reporting">Sector regulators</h2>
<p>Banks, NBFCs, payment operators, securities market intermediaries, insurers and telecom operators have their own incident reporting rules, often with timelines of a few hours.${cite(6)} The details by regulator are set out in our <a href="/insight/sector-specific-data-protection">sector-specific data protection guide</a>. The practical rule: keep one incident log, and generate each regulator's report from it so the facts and times are consistent.</p>

<h2 id="law-enforcement">Reporting crime</h2>
<p>Many breaches are crimes — hacking, data theft, extortion, insider misuse. Organisations can report cyber crime to the police, including through the National Cyber Crime Reporting Portal.${cite(7)} A police complaint does not replace DPDP, CERT-In or regulator notices, but it can support recovery of data, takedown of leaked material and later proceedings. Consider legal advice before filing so that the complaint is accurate and consistent with other reports.</p>

<h2 id="response-team">Who does what</h2>
${table(
  ["Role", "Responsibilities"],
  [
    ["Incident lead", "Runs the response, owns the timeline and makes escalation calls"],
    ["Security or IT lead", "Containment, evidence preservation, technical investigation"],
    ["Privacy lead or DPO", "Breach assessment, Rule 7 notices, Board liaison, affected-people communications"],
    ["Legal", "Regulatory reports, privilege strategy, law enforcement, contracts and liability"],
    ["Communications", "Notices, helpline scripts, media statements, internal messages"],
    ["Business owner", "Customer impact, service decisions, vendor management"],
    ["Executive sponsor", "Decisions on spend, external advisers and disclosure; briefs the board of directors"],
  ],
  "Response roles"
)}
${checklist([
  "Name a deputy for every role",
  "Keep an out-of-band contact list in case email or chat is compromised",
  "Pre-approve forensic, legal and communications firms",
  "Agree in advance who can authorise notices to the Board and affected people",
])}

<h2 id="forensics">Evidence and forensics</h2>
<p>Rule 7's detailed report asks for the events, circumstances and reasons behind the breach and any findings about the person who caused it.${cite(2)} That is impossible without evidence. Preserve system and access logs, disk and memory images of affected machines, emails and messages, cloud audit trails and vendor reports before systems are rebuilt. Record the chain of custody. Logs kept for a year under the DPDP Rules and 180 days under CERT-In are only useful if they are protected from the attacker and collected before they roll over.${cite(2, 3)}</p>

<h2 id="ransomware">Ransomware</h2>
<p>Ransomware is now the most disruptive breach type for Indian organisations. It typically involves two problems at once: loss of availability when systems are encrypted, and loss of confidentiality when attackers steal data first and threaten to publish it.</p>
${table(
  ["Question", "Why it matters"],
  [
    ["Was data stolen before encryption?", "Exfiltration changes the notice to affected people and the likely consequences"],
    ["Are backups intact and isolated?", "Determines recovery time and whether availability loss is prolonged"],
    ["Which personal data was on affected systems?", "Defines who must be notified"],
    ["Has the attacker published or offered the data?", "Affects safety advice and monitoring"],
    ["Are there legal constraints on any payment?", "Payment decisions need legal advice, including on sanctions and law enforcement engagement"],
  ],
  "Ransomware questions"
)}
${callout("info", "Paying does not cancel notification", "<p>Whatever decision is taken on a ransom demand, the breach has occurred. Rule 7 notices to the Board and affected people, and CERT-In reporting, still apply.</p>")}

<h2 id="communications">Communicating with people, staff and the media</h2>
${checklist([
  "Notify affected people directly before or at the same time as any public statement",
  "Use plain language and avoid minimising phrases such as \"a small number of users\" unless accurate",
  "Never ask people to click links in breach notices — attackers copy breach emails for phishing",
  "Give staff a short internal briefing so they do not speculate to customers or the press",
  "Prepare a helpline script with approved answers and an escalation route",
  "Keep every public statement consistent with what was told to the Board and CERT-In",
])}
`;
