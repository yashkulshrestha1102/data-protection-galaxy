// data/insight-content/it-act-spdi-rules-to-dpdp-act-part3.ts
// Part 3: what survives in the IT Act, CERT-In, intermediaries, compensation and remedies, RTI amendment,
// who is newly covered, outsourcing.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 CERT-In · 4 SPDI Rules · 5 2011 clarification · 6 IT Rules 2022).
import { cite, callout, table, checklist } from "../guide-content/html";

export const ITACT_PART_3 = `
<h2 id="stays">What survives in the IT Act</h2>
<p>Section 44(2) removes only section 43A, clause (ob) of section 87(2) and part of the section 81 position. The rest of the IT Act — including its cyber offences, CERT-In's powers and the intermediary framework — continues.${cite(1)}</p>
${table(
  ["IT Act provision", "What it covers", "After May 2027"],
  [
    ["Section 43", "Penalty and compensation for unauthorised access, downloading, introducing viruses, damage and similar acts", "Continues"],
    ["Section 43A", "Compensation for negligent security of sensitive personal data", "Omitted"],
    ["Section 66", "Offences for dishonest or fraudulent acts under section 43", "Continues"],
    ["Section 66C", "Identity theft — fraudulent use of passwords, electronic signatures or unique identification features", "Continues"],
    ["Section 66E", "Capturing, publishing or transmitting images of a private area without consent", "Continues"],
    ["Section 69", "Interception, monitoring and decryption by government on specified grounds", "Continues"],
    ["Section 70B", "CERT-In as national agency for incident response; its directions", "Continues"],
    ["Section 72", "Breach of confidentiality by persons with powers under the Act", "Continues"],
    ["Section 72A", "Disclosure of personal information in breach of lawful contract", "Continues"],
    ["Section 79", "Safe harbour for intermediaries following due diligence", "Continues"],
  ],
  "Data-related IT Act provisions after May 2027"
)}

<h3 id="72a">Section 72A in more detail</h3>
<p>Section 72A punishes any person, including an intermediary, who while providing services under a lawful contract has secured access to material containing personal information about another person and, with intent to cause or knowing that he is likely to cause wrongful loss or wrongful gain, discloses it without consent or in breach of the contract. The punishment is imprisonment of up to three years, a fine of up to ₹5 lakh, or both. It continues to sit alongside the DPDP Act and matters most for employees and vendors who leak customer data.</p>

<h2 id="cert-in">CERT-In's directions</h2>
<p>CERT-In's directions of 28 April 2022 under section 70B continue unaffected.${cite(3)} They require service providers, intermediaries, data centres, body corporates and government organisations to:</p>
${checklist([
  "Report specified cyber incidents to CERT-In within 6 hours of noticing them",
  "Maintain logs of ICT systems for a rolling 180 days within Indian jurisdiction",
  "Connect to specified time sources for clock synchronisation",
  "Designate a point of contact to interface with CERT-In",
  "Comply with additional record-keeping duties for specified providers such as VPN providers, data centres and cloud service providers",
])}
<p>DPDP breach intimation is separate: it goes to the Data Protection Board and to each affected Data Principal, under Rule 7, with a detailed report to the Board within 72 hours.${cite(2)} One incident can trigger both duties, on different clocks.</p>
${table(
  ["Point", "CERT-In directions", "DPDP Rule 7"],
  [
    ["What triggers it", "Specified types of cyber incidents, whether or not personal data is involved", "Any personal data breach, cyber or not"],
    ["Who is told", "CERT-In", "The Board and every affected Data Principal"],
    ["Timeline", "Within 6 hours of noticing", "Without delay; detailed report to the Board within 72 hours"],
    ["Logs", "180 days, within India", "At least one year (Rule 6)"],
  ],
  "Two incident reporting regimes"
)}
<p>See our <a href="/insight/data-breach-response-dpdp">breach response guide</a> for a combined runbook.</p>

<h2 id="intermediaries">Intermediaries</h2>
<p>The IT (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended in 2022 and later, continue to govern intermediaries — social media, marketplaces, messaging services and others. They require a grievance officer, acknowledgement of complaints within 24 hours and resolution within 15 days, with shorter timelines for certain content, and an appeal to a Grievance Appellate Committee within 30 days.${cite(6)} An intermediary that is also a Data Fiduciary must run both regimes: content and user complaints under the Intermediary Rules, personal data rights and grievances under the DPDP Act.</p>

<h2 id="remedies">Compensation and other remedies</h2>
<p>Section 43A gave affected persons a route to compensation through adjudicating officers under section 46 (for claims up to ₹5 crore) and civil courts beyond that. The DPDP Act takes a different approach: the Board imposes penalties, which are credited to the Consolidated Fund of India under section 34, and the Act does not provide for compensation to individuals.${cite(1)}</p>
${table(
  ["Route", "Available after May 2027?", "Notes"],
  [
    ["Compensation under section 43A", "No — provision omitted", "Claims about earlier events: take legal advice on the effect of the omission"],
    ["Complaint to the Data Protection Board", "Yes", "Leads to directions and penalties, not compensation"],
    ["Compensation under section 43 of the IT Act", "Yes", "For unauthorised access and similar acts, not negligent security as such"],
    ["Civil suit for damages", "Yes", "General law of tort and contract"],
    ["Consumer complaint", "Yes", "Deficiency in service under the Consumer Protection Act, 2019"],
    ["Criminal complaint under section 72A or other offences", "Yes", "For disclosure in breach of contract and other offences"],
  ],
  "Remedies before and after the switch"
)}
${callout("info", "Contracts matter more", "<p>With section 43A gone, a business that suffers loss because its vendor mishandled data will rely on its contract to recover. Indemnity and liability terms in data processing agreements matter more than before — see the <a href=\"/insight/data-processing-agreement-dpdp\">DPA guide</a>.</p>")}

<h2 id="rti">The RTI amendment</h2>
<p>Section 8(1)(j) of the Right to Information Act, 2005 used to exempt personal information that had no relationship to public activity or interest, or would cause an unwarranted invasion of privacy, unless the larger public interest justified disclosure. Section 44(3) of the DPDP Act replaced it with a simple exemption for "information which relates to personal information", in force from 13 November 2025.${cite(1)} Public authorities, which are Data Fiduciaries under the DPDP Act, now handle requests for personal information under the amended exemption, which has been criticised by transparency advocates and is likely to be tested in litigation.</p>

<h2 id="newly-covered">Who is newly covered</h2>
${table(
  ["Entity or data", "Under SPDI regime", "Under DPDP Act"],
  [
    ["Companies", "Covered as bodies corporate", "Covered"],
    ["Partnerships, LLPs, sole proprietors", "Covered when engaged in commercial or professional activities — section 43A defined body corporate to include a firm, sole proprietorship or other association of individuals", "Covered as \"persons\""],
    ["Trusts, societies, NGOs not engaged in commercial or professional activities", "Generally outside", "Covered"],
    ["Government departments", "Outside section 43A", "Covered, subject to exemptions under section 17"],
    ["Names, phone numbers, emails, addresses", "Personal information, but most duties only for SPDI", "Fully covered"],
    ["Paper records", "Outside unless in a computer resource", "Covered once digitised"],
    ["Individuals for personal or domestic purposes", "Outside", "Outside (section 3(c)(i))"],
  ],
  "Coverage compared"
)}

<h2 id="outsourcing">Outsourcing and services for foreign clients</h2>
<p>The 2011 press note took Indian outsourcing providers serving legal entities under contract out of the SPDI collection and disclosure rules.${cite(5)} The DPDP Act's equivalent is section 17(1)(d): most of the Act — including Chapter II except section 8(1) and 8(5), and Chapters III and section 16 — does not apply to personal data of Data Principals not within India that is processed under a contract with a person outside India by a person based in India.${cite(1)} Two duties remain — overall accountability under section 8(1) and reasonable security safeguards under section 8(5) — and the foreign client's own law usually drives the contract. See <a href="/insight/saas-data-fiduciary-or-processor">SaaS roles</a> for how this works for technology companies.</p>
`;
