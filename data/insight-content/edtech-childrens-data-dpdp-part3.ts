// data/insight-content/edtech-childrens-data-dpdp-part3.ts
// Part 3: Fourth Schedule, schools as Data Fiduciaries, APAAR, sales and counselling, coaching rules, dark patterns, financing.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RoD Order · 4 Dark patterns · 5 Coaching ads · 6 Coaching centres · 7 APAAR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const EDTECH_PART_3 = `
<h2 id="exemptions">What the Fourth Schedule allows</h2>
<p>Rule 12 switches off section 9(1) (parental consent) and section 9(3) (the tracking, monitoring and targeted advertising ban) for the classes of Data Fiduciaries in Part A of the Fourth Schedule and the purposes in Part B, subject to the conditions stated there.${cite(2)}</p>
${table(
  ["Fourth Schedule", "Exempt class or purpose", "Limit"],
  [
    ["Part A", "Clinical and mental health establishments, healthcare and allied healthcare professionals", "Only to provide health services, to the extent needed to protect the child's health"],
    ["Part A", "Educational institutions", "Only tracking and behavioural monitoring for educational activities or in the child's safety interest"],
    ["Part A", "Crèches and child day-care centres", "Only tracking and monitoring for the child's safety"],
    ["Part A", "Transport providers engaged by schools or crèches", "Only location tracking for safety during travel"],
    ["Part B", "Exercising a legal power, or providing a subsidy or benefit, in the child's interest", "Only to the extent necessary"],
    ["Part B", "Creating a user account limited to email communication", "Only for that communication"],
    ["Part B", "Determining a child's real-time location for safety", "Only that purpose"],
    ["Part B", "Ensuring harmful information, services or advertisements are not accessible to the child", "Only that purpose"],
    ["Part B", "Confirming that a user is not a child, and Rule 10 due diligence", "Only that purpose"],
  ],
  "Fourth Schedule to the DPDP Rules (summary)"
)}
<p>Three consequences for EdTech:</p>
<ul>
  <li><strong>The exemption follows the school, not the software.</strong> An EdTech company acting as a school's processor benefits from the school's exemption only within the school's instructions. Direct-to-consumer services do not get it.</li>
  <li><strong>Only the named activities are exempt.</strong> Tracking for educational activities is covered; marketing, product analytics for growth and sale of data are not.</li>
  <li><strong>Everything else still applies.</strong> Notice, security, breach reporting, erasure, rights and the section 9(2) well-being duty continue.</li>
</ul>

<h2 id="schools">Schools as Data Fiduciaries</h2>
<p>Schools, colleges and coaching institutes are Data Fiduciaries for the student, parent and staff data they process digitally. Their typical systems — admissions portals, ERP, fee collection, learning management, attendance apps, CCTV, transport tracking — all fall under the Act.${cite(1)}</p>
${table(
  ["School activity", "Exemption available?", "What still applies"],
  [
    ["Attendance, timetables, homework and assessment through an LMS", "Yes — educational activities", "Notice to parents, security, retention limits"],
    ["Monitoring students' use of school devices for safety", "Yes — child's safety interest", "Proportionality; tell parents; no use beyond safety"],
    ["Bus location tracking during school travel", "Yes — for the transport provider engaged by the school", "Only during travel; delete location history promptly"],
    ["CCTV on campus", "Yes, where it is for the child's safety", "Signage, access control, short retention"],
    ["Sharing student data with EdTech partners for their own products", "No", "Parental consent and section 9(3) ban apply"],
    ["Marketing the school's other programmes to students", "No", "Targeted ads to children banned; market to parents with consent"],
    ["Publishing toppers' names and photos", "No", "Parental consent; consider the student's wishes"],
    ["Alumni database after students turn 18", "Not relevant — adults", "The alumnus's own consent"],
  ],
  "School processing and the Fourth Schedule"
)}
${callout("warn", "Free tools are rarely free", "<p>Schools often adopt free apps that monetise through data or advertising. Section 8(1) makes the school responsible for processing done on its behalf, and section 9(3) bans targeted ads to its students. Check the terms before teachers sign up whole classes.</p>")}

<h2 id="apaar">APAAR IDs and government education data</h2>
<p>The Automated Permanent Academic Account Registry (APAAR) is the Ministry of Education's scheme to give each student a lifelong academic ID. Schools collect parental consent to generate it. On 20 July 2026, in <em>Abishek Baxi v. Union of India</em>, the Supreme Court directed that an Odisha High Court ruling requiring an opt-out or refusal option in the model consent form be implemented across India, and that any collection, processing, storage, sharing or use of personal information under the scheme comply with the DPDP Act, without disclosure to private entities except as the law allows.${cite(7)}</p>
<p>For schools, this means APAAR consent forms must let parents refuse, and APAAR-related data handling must meet DPDP standards. For EdTech companies, APAAR and similar government records are not a source of student data for their own use.</p>

<h2 id="sales">Sales, counselling and lead generation</h2>
<p>EdTech growth has relied on lead forms, free trial classes, counselling calls and aggressive follow-up. Under the DPDP Act, a lead form filled in by a 15-year-old is a child's personal data, and processing it needs verifiable parental consent.${cite(1)}</p>
${checklist([
  "Ask the learner's age or class before collecting contact details; if under 18, collect the parent's details and consent instead",
  "Address counselling calls and messages to parents, not to students",
  "Keep marketing consent separate from the trial-class booking, per channel — see the <a href=\"/insight/marketing-consent-dpdp-act\">marketing consent guide</a>",
  "Do not buy student databases or school lists",
  "Do not use behavioural data from a child's trial class to target follow-up offers",
  "Stop contacting families who say no, and record the refusal",
])}

<h2 id="coaching">Coaching centres: two sets of 2024 guidelines</h2>
<p>Coaching and test-prep businesses face rules beyond the DPDP Act that affect how they collect and use student information.</p>
${table(
  ["Rule", "Key points relevant to data"],
  [
    ["Ministry of Education Guidelines for Registration and Regulation of Coaching Centres, January 2024", `Coaching centres should not enrol students below 16; no misleading promises or guarantees of ranks or marks; registration with the state government; implementation is through state laws and orders${cite(6)}`],
    ["CCPA Guidelines for Prevention of Misleading Advertisement in Coaching Sector, 2024", `Names, photos and testimonials of successful students may be used only with their written consent obtained after their success, not at enrolment; ads must disclose the student's rank, course and whether they paid for it; false claims of selection rates and guaranteed results are prohibited${cite(5)}`],
  ],
  "Coaching rules that touch student data"
)}
<p>The CCPA guidelines and the DPDP Act point the same way: a student's success is their personal data, and using it in marketing needs their agreement after the fact. For students under 18, the DPDP Act adds verifiable parental consent from May 2027.${cite(1, 5)}</p>

<h2 id="dark-patterns">Dark patterns in EdTech sales</h2>
<p>The CCPA's 2023 dark patterns guidelines list 13 specified practices.${cite(4)} Several are common in EdTech funnels:</p>
${table(
  ["Dark pattern", "EdTech example"],
  [
    ["False urgency", "\"Only 3 seats left in this batch\" when seats are not limited"],
    ["Confirm shaming", "\"No, I don't care about my child's future\" as the decline option"],
    ["Subscription trap", "Free trial that silently converts to an annual plan, with a cancellation process that needs a phone call"],
    ["Drip pricing", "Course fee shown without mandatory material or exam fees revealed at checkout"],
    ["Forced action", "Making a parent share contacts or download another app to access a free class"],
    ["Nagging", "Repeated calls after a parent has declined"],
  ],
  "Dark patterns in EdTech"
)}
<p>A consent obtained through these tactics is unlikely to be free or unambiguous under section 6(1), so the same design can fail both laws.${cite(1, 4)}</p>

<h2 id="financing">Financing partners and course loans</h2>
<p>Many EdTech companies sell courses on EMI through lending partners. Sharing a family's details with a lender is a new purpose that needs the adult borrower's own consent, given clearly and separately from course enrolment. Children's learning data — scores, engagement, progress — has no place in credit decisions and should never be shared with lenders. Lending partners regulated by the RBI have their own digital lending requirements on data collection and consent, which run alongside the DPDP Act.</p>
`;
