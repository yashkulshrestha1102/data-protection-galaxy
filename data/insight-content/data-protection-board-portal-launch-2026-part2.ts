// data/insight-content/data-protection-board-portal-launch-2026-part2.ts
// Part 2: the Board in law — establishment, composition, qualifications, selection, service conditions, functions and
// their commencement, digital office, appeals and mediation.
// Citation numbers follow the main file (1 Portal · 2 PIB · 3 DPDP Act · 4 DPDP Rules · 5 Rule 1 · 6 First Schedule · 7 KS&K · 8 Privacy Labs · 9 PPC Land · 10 India Data Law status · 11 India Data Law updates · 12 DIC digital office · 13 Selection committee · 14 PIB explainer).
import { cite, callout, table } from "../guide-content/html";

export const DPB_PART_2 = `
<h2 id="board-in-law">The Board in law</h2>
<p>Section 18 of the DPDP Act provides for the Central Government to establish the Data Protection Board of India as a body corporate. The Government did so by notification on 13 November 2025, with the Board's head office in the National Capital Region, and notified that the Board would have four Members.${cite(3, 9)}</p>

<h3>Composition and qualifications</h3>
${table(
  ["Point", "Provision"],
  [
    ["Composition", "A Chairperson and such number of other Members as the Central Government may notify (section 19(1)); four Members notified"],
    ["Qualifications", "Persons of ability, integrity and standing with special knowledge or practical experience in fields such as data governance, administration or implementation of laws relating to social or consumer protection, dispute resolution, information and communication technology, digital economy, law, regulation or techno-regulation (section 19(2))"],
    ["Legal expertise", "At least one of them must be an expert in the field of law (section 19(3))"],
    ["Term", "Two years, with eligibility for re-appointment (section 20)"],
  ],
  "Composition of the Board"
)}
<p class="lg-source-note">DPDP Act sections 18–20 and the November 2025 notifications.${cite(3, 9)}</p>

<h3>Selection and service conditions</h3>
<p>Rule 17 sets up search-cum-selection committees. For the Chairperson, the committee is chaired by the Cabinet Secretary and includes the Secretaries of the Department of Legal Affairs and MeitY and two experts; for the Members, it is chaired by the MeitY Secretary and includes the Secretary of the Department of Legal Affairs and two experts. The Fifth Schedule sets a consolidated salary of ₹4.5 lakh a month for the Chairperson and ₹4 lakh a month for Members, without a house or car.${cite(13)} These Rules have been in force since 13 November 2025.${cite(5)}</p>

<h2 id="functions">The Board's functions and when they start</h2>
${table(
  ["Function", "Provision", "In force from"],
  [
    ["Inquire into breaches of a Consent Manager's conditions of registration and impose penalties", "Section 27(1)(d)", "13 November 2026"],
    ["Direct urgent remedial measures and inquire on intimation of a personal data breach", "Section 27(1)(a)", "13 May 2027"],
    ["Inquire into complaints by Data Principals, government references and court directions about Data Fiduciaries", "Section 27(1)(b)", "13 May 2027"],
    ["Inquire into complaints about Consent Managers' breaches of their obligations", "Section 27(1)(c)", "13 May 2027"],
    ["Impose penalties under the Schedule", "Section 33", "13 May 2027"],
    ["Accept voluntary undertakings", "Section 32", "13 May 2027"],
    ["Refer cases for blocking after repeated penalties", "Section 37", "13 May 2027"],
  ],
  "Board functions"
)}
<p class="lg-source-note">DPDP Act sections 27–37 and the phased commencement.${cite(3, 5, 8)}</p>

<h2 id="digital-office">A digital office by design</h2>
<p>Section 28(1) requires the Board to function as an independent body and, as far as practicable, as a digital office, with the receipt of complaints and the allocation, hearing and pronouncement of decisions being digital by design, and to adopt techno-legal measures as prescribed.${cite(3)} Rule 20 allows the Board to conduct proceedings without requiring the physical presence of any individual and to authenticate orders digitally.${cite(4, 13)} PIB's explainer on the Rules describes a fully digital Board where citizens can file complaints online and track cases through a portal and mobile app.${cite(14)} Digital India Corporation describes a "DPDP Digital Office" — an end-to-end digital complaint management system for the Board.${cite(12)}</p>
${callout("info", "What digital-by-design means for businesses", "<p>Expect notices, hearings, submissions and orders to be handled electronically. Organisations should be ready to receive Board communications, file responses and attend virtual hearings through authorised representatives.</p>")}

<h2 id="appeals">Appeals, mediation and the courts</h2>
${table(
  ["Route", "Provision"],
  [
    ["Appeal against a Board order", "To the Appellate Tribunal (TDSAT) within 60 days (section 29)"],
    ["Mediation", "The Board may direct parties to attempt resolution through mediation (section 31)"],
    ["Civil courts", "No civil court may entertain matters the Board is empowered to decide (section 39)"],
    ["Further appeal", "Orders of the Appellate Tribunal can be challenged as provided in the law governing it"],
  ],
  "Routes beyond the Board"
)}
<p class="lg-source-note">DPDP Act sections 29, 31 and 39; PIB explainer.${cite(3, 14)}</p>
`;
