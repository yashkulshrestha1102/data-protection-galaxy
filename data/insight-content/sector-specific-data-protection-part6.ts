// data/insight-content/sector-specific-data-protection-part6.ts
// Part 6: regulators and the Board, groups spanning sectors, breach notice wording by sector, board questions, myths.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, table, checklist } from "../guide-content/html";

export const SECTOR_PART_6 = `
<h2 id="regulators-board">Sector regulators and the Data Protection Board</h2>
${table(
  ["Point", "Sector regulator", "Data Protection Board"],
  [
    ["Scope", "Regulated entities in its sector, across conduct, prudential and operational matters", "All Data Fiduciaries, for personal data protection"],
    ["Triggers", "Supervision, inspections, incident reports", "Breach intimations, complaints, government references, court directions (section 27)"],
    ["Tools", "Directions, penalties, licence conditions, restrictions on business", "Directions, voluntary undertakings, penalties under the Schedule"],
    ["Appeals", "Under each sector's statute", "To the Appellate Tribunal within 60 days (section 29)"],
  ],
  "Two kinds of oversight"
)}
<p>The same incident can draw both: a regulator examining operational failure and the Board examining personal data protection. Keep consistent facts and timelines in every submission.${cite(1)}</p>

<h2 id="groups">Groups that span sectors</h2>
<p>Many Indian conglomerates have a bank, an insurer, a broker, a retail chain and a telecom or digital business under one roof. Each company is a separate Data Fiduciary with its own sector rules. Shared customer data across group companies needs its own lawful basis and notices, and group-wide policies must allow for the strictest rule in each entity. A group privacy office can set common standards; each entity still answers to its regulator and the Board.${cite(1)}</p>

<h2 id="notice-wording">Breach notice wording by sector</h2>
<p>Rule 7 requires notices to affected people to describe the breach, its likely consequences, mitigation, safety steps and a contact.${cite(2)} The safety steps differ by sector:</p>
${table(
  ["Sector", "Safety steps to suggest"],
  [
    ["Banking and payments", "Watch for unfamiliar transactions; never share OTPs; how to block cards; fraud helpline"],
    ["Lending", "Beware of fake recovery calls; how to verify a lender's representative"],
    ["Healthcare", "Be alert to calls claiming to know medical details; how to request records"],
    ["Telecom", "Watch for SIM swap attempts; how to lock services"],
    ["E-commerce", "Change passwords; beware of fake order or refund messages"],
    ["Education", "Guidance for parents on suspicious contact with children"],
  ],
  "Sector-specific safety steps"
)}

<h2 id="board-questions">Questions boards in regulated sectors should ask</h2>
${checklist([
  "Have we mapped every regulator's data rules alongside the DPDP Act?",
  "Can our incident process meet CERT-In's six hours, our regulator's timeline and the DPDP 72-hour report?",
  "Do our retention schedules separate legally required records from data we should delete?",
  "Are consent journeys compliant with the DPDP Act, sector rules and the dark patterns guidelines?",
  "Are we likely to be notified as a Significant Data Fiduciary?",
  "Do outsourcing contracts meet both sector and DPDP requirements?",
])}

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Our regulator's rules mean the DPDP Act doesn't apply.\"", "The DPDP Act applies in addition to sector rules (section 38(1))."],
    ["\"KYC data can be deleted on request.\"", "Retention required by law can be kept; section 12(3) allows refusal."],
    ["\"Health data has its own law.\"", "No health data statute has been enacted; the DPDP Act plus professional and sector rules apply."],
    ["\"CERT-In reporting satisfies DPDP breach duties.\"", "They are separate — the Board and affected people must also be told."],
    ["\"Media is exempt.\"", "The DPDP Act has no specific journalism exemption."],
    ["\"Only digital businesses are covered.\"", "Offline data that is digitised is covered — stores, hospitals, hotels and societies included."],
  ],
  "Sector myths"
)}
`;
