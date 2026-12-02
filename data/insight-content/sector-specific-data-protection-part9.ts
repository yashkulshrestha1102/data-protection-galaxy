// data/insight-content/sector-specific-data-protection-part9.ts
// Part 9: IT services and BPO for foreign clients, gig platforms, government contractors, language of notices,
// a worked example, and what changes in May 2027 by sector.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 RBI payment · 4 RBI lending · 5 CERT-In · 6 Dark patterns · 7 Cyber 2026 · 8 Localisation · 9 E-com Rules · 10 IT Rules · 11 TRAI · 12 Labour · 13 Retention).
import { cite, callout, table, checklist } from "../guide-content/html";

export const SECTOR_PART_9 = `
<h2 id="it-services">IT services, BPO and GCCs serving foreign clients</h2>
<p>India's technology and business process sector processes huge volumes of personal data about people who are not in India — a US insurer's policyholders, a European bank's customers, a UK retailer's shoppers. Section 17(1)(d) of the DPDP Act deals with this directly. Where a person based in India processes personal data of Data Principals who are not within India, under a contract with a person outside India, most of the Act does not apply. Chapter II is disapplied except section 8(1) (responsibility for compliance, including processing by processors) and section 8(5) (reasonable security safeguards to prevent a personal data breach); Chapter III on Data Principals' rights and section 16 on transfers also do not apply.${cite(1)}</p>
<p>In practice this means three things for an Indian service provider:</p>
${checklist([
  "Security is never exempt — the reasonable security safeguards duty in section 8(5) applies to every foreign-client engagement, and failing it can still attract a penalty",
  "The client's own law usually applies through the contract — GDPR Article 28 terms, US state privacy laws, sector rules such as HIPAA business associate agreements",
  "The exemption covers only the foreign Data Principals' data under that contract — the firm's own employees, Indian customers and Indian vendors' staff are fully covered",
])}
<p>Global capability centres (GCCs) of multinational groups need care. If the Indian entity processes Indian employees' data or Indian customers' data for the group, that processing is fully within the Act. Only processing of non-Indian Data Principals' data under a contract with a foreign group entity fits section 17(1)(d). Intra-group agreements should therefore say which data flows rely on the exemption and which do not. See <a href="/insight/cross-border-data-transfer">cross-border data transfer</a>.</p>

<h2 id="gig-platforms">Gig and platform work</h2>
<p>Food delivery, quick commerce, ride-hailing and home services platforms process data about two groups: customers and the gig workers who serve them. Worker data is extensive — identity and bank details, location traces, ratings, acceptance rates and performance scores that decide earnings and deactivation.</p>
<p>With the Labour Codes in force from 21 November 2025, the Code on Social Security, 2020 brings gig and platform workers into the social security framework and places duties on aggregators, including sharing worker details for registration under government schemes.${cite(12)} That sharing is a legal obligation. Other uses of worker data are not automatically covered and should be mapped against the DPDP Act's grounds.${cite(1)}</p>
${table(
  ["Worker data use", "Points to check"],
  [
    ["Onboarding and verification", "Collect only what verification and law require; secure ID and bank details"],
    ["Live location during tasks", "Limit tracking to active tasks; set short retention for detailed traces"],
    ["Ratings and performance scores", "Accuracy duty under section 8(3) where scores decide earnings or deactivation; a route to correct errors"],
    ["Deactivation decisions", "Clear explanation and a grievance route; human review of automated flags"],
    ["Sharing with government schemes", "Legal obligation under the Code on Social Security"],
  ],
  "Gig worker data"
)}
<p class="lg-source-note">Applying sections 7 and 8 of the DPDP Act and the Code on Social Security, 2020.${cite(1, 12)}</p>

<h2 id="gov-contractors">Government contractors and e-governance vendors</h2>
<p>Many private companies run systems for government departments — citizen service portals, health scheme platforms, scholarship systems, smart city projects. The department is usually the Data Fiduciary; the contractor is a Data Processor acting under contract. The State can process data for subsidies, benefits, services, certificates, licences and permits under section 7(b) and for its functions under law under section 7(c), and notified instrumentalities may be exempted under section 17(2)(a).${cite(1)} Those provisions protect the government's processing; they do not give the contractor any right to reuse citizen data for its own purposes.</p>
${checklist([
  "Read the work order and contract for data handling, location and security clauses",
  "Treat citizen data as the department's — no reuse for analytics, product development or marketing",
  "Follow CERT-In directions and any departmental security policies",
  "Return or delete data at the end of the contract as instructed",
  "Keep records showing that every action was on the department's instructions",
])}

<h2 id="notice-language">Language of notices across sectors</h2>
<p>Section 5(3) gives Data Principals the option to read a notice in English or in any language specified in the Eighth Schedule to the Constitution.${cite(1)} For sectors serving the mass market — banking, insurance, telecom, healthcare, government services and agriculture — this matters a great deal. A notice that customers cannot read will not support informed consent. Prioritise the languages your customers actually use, keep the translated notices consistent with the English version, and test that the language option works on mobile screens and in assisted channels such as branches and call centres.</p>

<h2 id="example-it-firm">Worked example: an IT services firm with Indian and foreign clients</h2>
<p>A Pune-based IT services company with 3,000 staff runs claims processing for a US health insurer, customer support for a UK retailer, and an HR platform for Indian companies. Its mapping exercise produces three different answers:</p>
${table(
  ["Work stream", "DPDP position", "Main actions"],
  [
    ["US insurer's claims", "Foreign Data Principals under a contract with a foreign client — section 17(1)(d)", "Security safeguards; client contract terms including US health privacy requirements; incident process"],
    ["UK retailer's support", "Same exemption; GDPR applies through the client", "GDPR processor terms; security; access controls in delivery centres"],
    ["HR platform for Indian clients", "Fully covered — the firm is a Data Processor for each Indian client", "DPAs with each client; Rule 6 safeguards; breach notice to clients; deletion on contract end"],
    ["Own employees", "Fully covered — the firm is a Data Fiduciary", "Employee notices; HR vendor contracts; Labour Code retention"],
  ],
  "One company, four positions"
)}
<p class="lg-source-note">Applying sections 8 and 17(1)(d) of the DPDP Act and Rule 6.${cite(1, 2)}</p>
${callout("info", "Security is the common thread", "<p>Every work stream in the example needs the same baseline security. Building one control set — encryption, access control, logging, incident response — and applying it across all clients is cheaper than separate programmes, and it supports both the Indian exemption and the foreign clients' contract terms.</p>")}

<h2 id="may-2027">What changes in May 2027, by sector</h2>
<p>Most DPDP duties take effect eighteen months after the Rules were notified on 13 November 2025.${cite(2)} Sector rules already in force continue unchanged; the DPDP layer is added on top.</p>
${table(
  ["Sector", "Already required before May 2027", "Added from May 2027"],
  [
    ["Banking and payments", "RBI data storage, KYC, cyber and outsourcing rules; CERT-In reporting", "DPDP notices and consent, rights, breach notice to the Board and customers, erasure of data no longer needed"],
    ["Digital lending", "Explicit consent, app permission limits, storage in India under RBI directions", "DPDP rights and grievance timelines; breach notice to the Board"],
    ["Healthcare", "Clinical confidentiality, records rules", "Full DPDP notice, consent, rights and breach duties"],
    ["Telecom", "Licence conditions, telecom cyber security rules, TRAI commercial communication rules", "DPDP consent, rights and breach duties alongside sector rules"],
    ["E-commerce", "E-Commerce Rules, dark patterns guidelines", "Consent and notice standards; Rule 8 erasure for large platforms"],
    ["Employers", "Labour Codes' records and registers", "Employee notices and DPDP security and breach duties"],
  ],
  "Before and after May 2027"
)}
<p class="lg-source-note">Commencement under the DPDP Rules; sector rules as summarised in this guide.${cite(2, 3, 4, 9, 11, 12)}</p>
`;
