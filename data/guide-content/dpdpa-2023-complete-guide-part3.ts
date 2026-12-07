// data/guide-content/dpdpa-2023-complete-guide-part3.ts
// Flagship guide, part 3: the Rules rule by rule, the Schedules to the Rules, the penalty Schedule, commencement in detail,
// the Removal of Difficulties Order, the Board's status, interaction with other laws, myths.
import { table, callout, checklist } from "./html";

export const FLAGSHIP_PART_3 = `
<h2 id="rules-map">The DPDP Rules, 2025 rule by rule</h2>
<p>The <a href="https://www.meity.gov.in/documents/act-and-policies/digital-personal-data-protection-rules-2025-gDOxUjMtQWa?pageTitle=Digital-Personal-Data-Protection-Rules-2025" target="_blank" rel="noopener noreferrer">DPDP Rules, 2025</a> were notified on 13 November 2025 and commence in three phases.</p>
${table(
  ["Rule", "Subject", "In force from"],
  [
    ["1–2", "Title, commencement and definitions", "13 November 2025"],
    ["3", "Notice to Data Principals — clear, plain, standalone, itemised", "13 May 2027"],
    ["4", "Registration and obligations of Consent Managers (First Schedule)", "13 November 2026"],
    ["5", "Processing by the State for subsidies, benefits, services, certificates, licences and permits (Second Schedule standards)", "13 May 2027"],
    ["6", "Reasonable security safeguards", "13 May 2027"],
    ["7", "Intimation of personal data breach to Data Principals and the Board", "13 May 2027"],
    ["8", "Erasure timelines for specified classes (Third Schedule) and retention of logs", "13 May 2027"],
    ["9", "Publishing business contact information of a DPO or responsible person", "13 May 2027"],
    ["10", "Verifiable consent for processing children's data", "13 May 2027"],
    ["11", "Verification of lawful guardians of persons with disabilities", "13 May 2027"],
    ["12", "Exemptions from children's provisions for specified classes and purposes (Fourth Schedule)", "13 May 2027"],
    ["13", "Additional obligations of Significant Data Fiduciaries", "13 May 2027"],
    ["14", "Rights of Data Principals, including response periods and nomination", "13 May 2027"],
    ["15", "Transfer of personal data outside India", "13 May 2027"],
    ["16", "Exemption for research, archiving and statistics (Second Schedule standards)", "13 May 2027"],
    ["17–21", "Appointment, salary and service conditions of Board members, Board procedure, digital office, terms of officers and employees", "13 November 2025"],
    ["22", "Appeals to the Appellate Tribunal", "13 May 2027"],
    ["23", "Calling for information (Seventh Schedule)", "13 May 2027"],
  ],
  "Rules and their commencement"
)}

<h2 id="rules-schedules">The Schedules to the Rules</h2>
${table(
  ["Schedule", "Content"],
  [
    ["First", "Conditions of registration and obligations of Consent Managers, including Indian incorporation and net worth of at least ₹2 crore"],
    ["Second", "Standards for processing by the State under section 7(b) and for research, archiving and statistics under section 17(2)(b)"],
    ["Third", "Erasure timelines for large e-commerce entities (2 crore or more registered users in India), online gaming intermediaries (50 lakh or more) and social media intermediaries (2 crore or more): erase after three years of inactivity, with 48 hours' notice"],
    ["Fourth", "Classes of Data Fiduciaries and purposes exempted from parts of the children's provisions, such as clinical establishments, educational institutions and child care centres"],
    ["Fifth", "Salary and service conditions of the Board's Chairperson and Members"],
    ["Seventh", "Purposes for which the Government may call for information from Data Fiduciaries and intermediaries"],
  ],
  "Schedules to the Rules (selected)"
)}

<h2 id="penalty-schedule">The penalty Schedule</h2>
${table(
  ["Breach", "Maximum penalty"],
  [
    ["Failure to take reasonable security safeguards to prevent a personal data breach (section 8(5))", "₹250 crore"],
    ["Failure to notify the Board or affected Data Principals of a breach (section 8(6))", "₹200 crore"],
    ["Breach of additional obligations for children (section 9)", "₹200 crore"],
    ["Breach of additional obligations of Significant Data Fiduciaries (section 10)", "₹150 crore"],
    ["Breach of duties of Data Principals (section 15)", "₹10,000"],
    ["Breach of a voluntary undertaking accepted by the Board (section 32)", "Up to the amount applicable to the original breach"],
    ["Breach of any other provision of the Act or Rules", "₹50 crore"],
  ],
  "Schedule to the DPDP Act"
)}
<p>The Board decides the amount after considering the factors in section 33(2), including the nature, gravity and duration of the breach, the type of data, repetition, gains or losses avoided, mitigation and proportionality. Penalties go to the Consolidated Fund of India, not to affected individuals. See the <a href="/penalties">penalties page</a>.</p>

<h2 id="commencement-detail">Commencement in detail</h2>
${table(
  ["Phase", "Date", "What took effect"],
  [
    ["1", "13 November 2025", "Definitions, the Board provisions (sections 18–26), miscellaneous provisions including section 43, amendments to other Acts in part, and Rules 1, 2 and 17–21"],
    ["2", "13 November 2026", "Consent Manager registration — section 6(9), section 27(1)(d) and Rule 4"],
    ["3", "13 May 2027", "The remaining provisions, including notice, consent, legitimate uses, general obligations, children, SDFs, rights, transfers, most Board functions and penalties, with Rules 3, 5–16, 22 and 23"],
  ],
  "Phased commencement"
)}
${callout("info", "Two developments in 2026", `<p>The Government issued the DPDP (Removal of Difficulties) Order, 2026 (S.O. 5458(E)) in October 2026, correcting the wording of sections 9(1) and 10(2)(c)(ii) without creating new obligations — see <a href="/insight/dpdp-removal-of-difficulties-order-2026">our analysis</a>. The Board's portal went live on 13 November 2026 for Consent Manager registration, but its Chairperson and Members had not been appointed as of late November 2026 — see <a href="/insight/data-protection-board-portal-launch-2026">the portal guide</a>. Neither changes the 13 May 2027 date.</p>`)}

<h2 id="other-laws">How the DPDPA fits with other laws</h2>
${table(
  ["Provision", "Effect"],
  [
    ["Section 38(1)", "The Act is in addition to, and not in derogation of, any other law in force"],
    ["Section 38(2)", "Where a provision of the Act conflicts with another law, the DPDPA prevails to the extent of the conflict"],
    ["Section 44(2)", "Section 43A of the IT Act — compensation for failing to protect sensitive personal data — and the related rule-making power are omitted, with the SPDI Rules falling away; this applies with the main provisions"],
    ["Section 44(3)", "Section 8(1)(j) of the Right to Information Act is amended so that information relating to personal information is exempt from disclosure; in force since 13 November 2025"],
  ],
  "Interaction with other laws"
)}
<p>Sector rules — RBI, SEBI, IRDAI, telecom, health and others — continue to apply alongside the Act. See <a href="/insight/sector-specific-data-protection">sector-specific data protection</a> and <a href="/insight/it-act-spdi-rules-to-dpdp-act">from the SPDI Rules to the DPDP Act</a>.</p>

<h2 id="dpdpa-myths">Myths about the DPDPA</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"The DPDPA covers all personal data, including paper files.\"", "It covers digital personal data, including offline data once digitised."],
    ["\"Companies can rely on legitimate interests.\"", "There is no such ground; section 7 lists the only non-consent uses."],
    ["\"Penalties are per violation, up to ₹250 crore each.\"", "The Schedule sets maximum amounts by type of breach; the Board decides the amount."],
    ["\"Only breaches that cause harm must be reported.\"", "Every personal data breach must be intimated to the Board and affected people."],
    ["\"Cross-border transfers need approval.\"", "Transfers are allowed except to countries the Government restricts; none had been restricted at the time of writing."],
    ["\"Small businesses are exempt.\"", "There is no general size exemption; the Government may exempt notified classes, including startups, from specific provisions."],
    ["\"The law is already being enforced against businesses.\"", "Most obligations and penalties apply from 13 May 2027."],
  ],
  "Common misconceptions"
)}
${checklist([
  "Read the Act and Rules together — many duties are only complete with the Rules",
  "Check commencement dates before treating any provision as enforceable",
  "Track Government notifications on SDFs, transfer restrictions and exemptions",
])}
`;
