// data/guide-content/dpdpa-2023-complete-guide-part2.ts
// Flagship guide, part 2: the Act chapter by chapter, key definitions, legitimate uses in full, exemptions.
// The flagship renders its own references section, so this part uses plain links rather than numbered citations.
import { table, callout } from "./html";

export const FLAGSHIP_PART_2 = `
<h2 id="act-structure">The Act chapter by chapter</h2>
<p>The DPDP Act has 44 sections in nine chapters and a Schedule of penalties. Knowing where each rule sits makes the rest of the law easier to navigate.</p>
${table(
  ["Chapter", "Sections", "What it covers"],
  [
    ["I — Preliminary", "1–3", "Short title and commencement, definitions, and the Act's application and exclusions"],
    ["II — Obligations of Data Fiduciary", "4–10", "Grounds for processing, notice, consent, legitimate uses, general obligations, children's data, Significant Data Fiduciaries"],
    ["III — Rights and duties of Data Principal", "11–15", "Right to information, correction and erasure, grievance redressal, nomination, and duties of Data Principals"],
    ["IV — Special provisions", "16–17", "Transfers outside India and exemptions"],
    ["V — Data Protection Board of India", "18–26", "Establishment, composition, terms, powers and staff of the Board"],
    ["VI — Powers, functions and procedure of the Board", "27–28", "What the Board can do and how it inquires"],
    ["VII — Appeal and alternate dispute resolution", "29–32", "Appeals to the Appellate Tribunal, orders as decrees, mediation, voluntary undertakings"],
    ["VIII — Penalties and adjudication", "33–34", "Penalties under the Schedule and crediting to the Consolidated Fund"],
    ["IX — Miscellaneous", "35–44", "Protection of good-faith action, calling for information, blocking, consistency with other laws, bar on civil courts, rules, laying, amending the Schedule, removal of difficulties, amendments to other Acts"],
  ],
  "Structure of the DPDP Act"
)}

<h2 id="definitions-table">Definitions you need</h2>
<p>Section 2 defines the terms used throughout the Act. The table summarises those that matter most in practice.</p>
${table(
  ["Term", "Meaning in summary"],
  [
    ["Child", "An individual who has not completed eighteen years of age"],
    ["Consent Manager", "A person registered with the Board who acts as a single point of contact for a Data Principal to give, manage, review and withdraw consent through an accessible, transparent and interoperable platform"],
    ["Data Fiduciary", "Any person who alone or with others determines the purpose and means of processing personal data"],
    ["Data Principal", "The individual to whom the personal data relates; for a child it includes the parents or lawful guardian, and for a person with disability it includes a lawful guardian acting on their behalf"],
    ["Data Processor", "Any person who processes personal data on behalf of a Data Fiduciary"],
    ["Digital personal data", "Personal data in digital form"],
    ["Person", "Includes an individual, a Hindu undivided family, a company, a firm, an association of persons or body of individuals, the State and every artificial juristic person"],
    ["Personal data", "Any data about an individual who is identifiable by or in relation to such data"],
    ["Personal data breach", "Any unauthorised processing or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data that compromises its confidentiality, integrity or availability"],
    ["Processing", "A wholly or partly automated operation or set of operations on digital personal data, such as collection, recording, organisation, structuring, storage, adaptation, retrieval, use, alignment or combination, indexing, sharing, disclosure, restriction, erasure or destruction"],
    ["Significant Data Fiduciary", "A Data Fiduciary or class notified by the Central Government under section 10"],
    ["Specified purpose", "The purpose mentioned in the notice given by the Data Fiduciary to the Data Principal"],
  ],
  "Key definitions in section 2"
)}
<p>The full text is in the <a href="https://www.meity.gov.in/writereaddata/files/Digital%20Personal%20Data%20Protection%20Act%202023.pdf" target="_blank" rel="noopener noreferrer">DPDP Act, 2023</a>.</p>

<h2 id="what-is-excluded">What the Act does not cover</h2>
<p>Section 3 sets the Act's reach and its exclusions. It applies to digital personal data processed in India — whether collected digitally or collected offline and later digitised — and to processing outside India in connection with offering goods or services to Data Principals in India. It does not apply to:</p>
${table(
  ["Exclusion", "Example"],
  [
    ["Personal data processed by an individual for a personal or domestic purpose", "A personal phone contact list"],
    ["Personal data made publicly available by the Data Principal", "A blogger's own public posts"],
    ["Personal data made publicly available by another person under a legal obligation", "Information published as required by law"],
  ],
  "Section 3 exclusions"
)}
${callout("info", "Paper records", "<p>Data that has never been digitised falls outside the Act. Data collected on paper and later entered into a system is covered once it is digitised.</p>")}

<h2 id="legitimate-uses-full">The legitimate uses in full</h2>
<p>Section 7 lists the only situations in which personal data may be processed without consent. There is no general "legitimate interests" ground.</p>
${table(
  ["Clause", "Legitimate use"],
  [
    ["7(a)", "For the specified purpose for which the Data Principal has voluntarily provided her personal data, where she has not indicated that she does not consent to its use"],
    ["7(b)", "For the State and its instrumentalities to provide subsidies, benefits, services, certificates, licences or permits, subject to conditions in the Rules"],
    ["7(c)", "For the State and its instrumentalities to perform any function under law or in the interest of sovereignty, integrity or security of India"],
    ["7(d)", "To fulfil a legal obligation to disclose information to the State or its instrumentalities"],
    ["7(e)", "To comply with a judgment, decree or order under law in India, or a contractual or civil claim under foreign law"],
    ["7(f)", "To respond to a medical emergency involving a threat to life or immediate threat to health"],
    ["7(g)", "To provide medical treatment or health services during an epidemic, outbreak or other threat to public health"],
    ["7(h)", "To ensure safety of, or provide assistance or services to, any individual during a disaster or breakdown of public order"],
    ["7(i)", "For purposes of employment, or to safeguard the employer from loss or liability, such as preventing corporate espionage, maintaining confidentiality of trade secrets or providing a service or benefit sought by an employee"],
  ],
  "Section 7 legitimate uses"
)}

<h2 id="exemptions">Exemptions</h2>
${table(
  ["Provision", "Exemption"],
  [
    ["17(1)(a)–(c)", "Most of Chapter II, Chapter III and section 16 do not apply to processing necessary to enforce legal rights or claims, by courts and tribunals and similar bodies, or for preventing, detecting, investigating or prosecuting offences"],
    ["17(1)(d)", "Processing in India of personal data of people outside India under a contract with a person outside India — subject to the duties in section 8(1) and 8(5)"],
    ["17(1)(e)–(f)", "Processing necessary for approved schemes of arrangement such as mergers and demergers, and for ascertaining the financial position of a defaulter"],
    ["17(2)(a)", "Notified instrumentalities of the State, in the interests of sovereignty, security, public order and related grounds"],
    ["17(2)(b)", "Processing for research, archiving or statistical purposes, where the data is not used for decisions specific to a Data Principal and the standards in the Rules are followed"],
    ["17(3)", "The Government may notify Data Fiduciaries or classes, including startups, to which sections 5, 8(3), 8(7), 10 and 11 do not apply"],
    ["17(5)", "Within five years of commencement, the Government may declare that any provision shall not apply to specified Data Fiduciaries for a period"],
  ],
  "Section 17 exemptions"
)}
<p>Exemptions are narrow and fact-specific. Record the exact clause relied on and why it applies. See <a href="/insight/dpdp-compliance-startups-smes">DPDP compliance for startups and SMEs</a> on the startup provision.</p>
`;
