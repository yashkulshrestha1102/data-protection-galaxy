// data/guide-content/cross-border-data-transfer-part4.ts
// Part 4: SCC Clauses 14 and 15, an India law annex for transfer impact assessments, supplementary measures by use case,
// and a government request procedure.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist, steps } from "./html";

export const XBG_PART_4 = `
<h2 id="clause-14-15">Clauses 14 and 15: local law and government access</h2>
<p>Clause 14 is where India itself is assessed. Both parties warrant that they have no reason to believe that the laws and practices of the destination country prevent the importer from fulfilling its obligations under the Clauses. In giving that warranty they must take into account the specific circumstances of the transfer, the destination's laws and practices — including those requiring disclosure to public authorities — and any safeguards applied. The assessment must be documented and made available to the competent supervisory authority on request, and the importer must tell the exporter promptly if it has reason to believe it has become subject to laws or practices that conflict with the Clauses.${cite(6)}</p>
<p>Clause 15 then sets the importer's conduct when an authority actually asks. The importer must notify the exporter and, where possible, the data subject promptly if it receives a legally binding request for disclosure of transferred data, or becomes aware of direct access by public authorities. If the importer is prohibited from notifying, it must use its best efforts to obtain a waiver. It must review the legality of the request, challenge it where there are reasonable grounds to consider it unlawful, and provide the minimum information permissible when responding.${cite(6)}</p>

<h2 id="india-law-annex">An India law annex for transfer impact assessments</h2>
<p>EU clients usually ask the Indian importer to describe the Indian legal framework. A good annex is factual, cites the provisions, and separates what the law allows from what has actually happened to the importer. The table below lists the provisions most often discussed.</p>
${table(
  ["Law and provision", "What it allows", "Safeguards and procedure"],
  [
    [`Information Technology Act, 2000 — section 69`, `Directions for interception, monitoring or decryption of information through a computer resource on specified grounds, including sovereignty and integrity, security of the State, public order and investigation of offences${cite(8)}`, `Orders by a competent authority with reasons recorded in writing, under procedural rules made under the section; intermediaries must assist when directed${cite(8)}`],
    [`IT Act — section 69B`, `Authorisation to monitor and collect traffic data or information for cyber security purposes${cite(8)}`, `Authorisation by an agency notified by the Central Government; procedure set by rules${cite(8)}`],
    [`IT Act — section 70B and CERT-In directions of 28 April 2022`, `CERT-In can call for information and give directions; covered entities must report specified incidents within 6 hours and keep ICT logs for a rolling 180 days within Indian jurisdiction${cite(8, 10)}`, `Directions apply to service providers, intermediaries, data centres, body corporates and government organisations${cite(10)}`],
    [`Telecommunications Act, 2023 — section 20(2) and the 2024 Interception Rules`, `Interception of messages on specified grounds by authorised agencies${cite(9)}`, `Rules notified on 6 December 2024 replaced rules 419 and 419A of the Indian Telegraph Rules, 1951; orders go to a review committee within seven working days; the Central review committee is chaired by the Cabinet Secretary${cite(9)}`],
    [`Bharatiya Nagarik Suraksha Sanhita, 2023 — section 94`, `A court or officer in charge of a police station can summon production of a document, electronic communication or device needed for an investigation, inquiry or trial`, `Targeted to specific proceedings; challengeable before courts`],
    [`DPDP Act, 2023 — section 36`, `The Central Government may require the Data Protection Board, a Data Fiduciary or an intermediary to furnish information for the purposes of the Act${cite(1)}`, `Limited to the purposes of the Act; procedure in Rule 23 and the Seventh Schedule of the DPDP Rules${cite(2)}`],
    [`Constitution of India — Article 21 as read in K.S. Puttaswamy v. Union of India (2017)`, `Privacy is a fundamental right; any intrusion must satisfy legality, a legitimate aim and proportionality`, `Courts can strike down or read down disproportionate measures`],
  ],
  "Indian provisions to cover in a transfer impact assessment annex"
)}
<p class="lg-source-note">Primary texts: IT Act 2000; Telecommunications Interception Rules 2024; CERT-In directions; DPDP Act and Rules.${cite(8, 9, 10, 1, 2)} Section 17(1)(d) of the DPDP Act exempts most of the Act for foreign-contract processing of non-residents' data but does not affect these access powers.${cite(1)}</p>
${callout("warn", "Describe, do not reassure", "<p>Avoid statements such as \"Indian authorities would never access this data\". An EU exporter needs an honest description so it can decide on supplementary measures. Record the facts you can vouch for: the number and type of requests your company has received for the client's data (often none), your challenge policy, and the technical measures that limit what could be produced.</p>")}

<h3 id="practice-evidence">Evidence of practice</h3>
<p>The EDPB's recommendations say exporters may look at practical experience and other relevant, objective, reliable, verifiable and publicly available information when assessing a third country, alongside the law.${cite(15)} The importer's own records are therefore valuable:</p>
${checklist([
  "A register of government and law enforcement requests received, by country and type, including where none were received",
  "Whether any request concerned data transferred under the Clauses",
  "How each request was reviewed, challenged or narrowed",
  "Whether the client was notified, and if not, why not",
  "A transparency statement the importer is willing to share with clients",
])}

<h2 id="supp-measures">Supplementary measures by use case</h2>
<p>The EDPB's Recommendations 01/2020 (version 2.0, adopted on 18 June 2021) describe scenarios where technical measures can make a transfer effective even if local access powers are a concern, and scenarios where no effective measure was found.${cite(15)} Mapping Indian services to these use cases helps both sides move quickly.</p>
${table(
  ["EDPB scenario", "EDPB view", "Indian service examples"],
  [
    ["Data storage for backup and other purposes that do not require access to data in the clear", "Effective if strong encryption is used and keys are retained solely by the exporter or a trusted entity in the EEA or an adequate country", "Indian-hosted disaster recovery copies, cold storage, archive services"],
    ["Transfer of pseudonymised data", "Effective if the importer cannot re-identify people, including by combining with other data, and the additional information is held by the exporter", "Analytics or model testing on pseudonymised data sets"],
    ["Encrypted data merely transiting a third country", "Effective with state-of-the-art transport encryption and trusted key management", "Network routing through Indian points of presence"],
    ["Protected recipient", "Possible where the recipient is protected by law from disclosure, such as certain professional secrecy, within the scope of that protection", "Rarely available for commercial Indian vendors"],
    ["Split or multi-party processing", "Effective if no single party can reconstruct meaningful data", "Secure multi-party computation; specialised designs"],
    ["Transfer to cloud service providers or other processors that require access to data in the clear", "No effective technical measure found where the power to access goes beyond what is necessary and proportionate", "Indian processors doing support, coding, claims processing or other work on readable data"],
    ["Remote access to data for business purposes", "No effective technical measure found in the same circumstances", "Follow-the-sun support desks, GCC staff accessing EU systems"],
  ],
  "EDPB use cases and how Indian services fit"
)}
<p class="lg-source-note">Summary of EDPB Recommendations 01/2020, Annex 2 use cases.${cite(15)} Whether a measure is needed in the last two scenarios depends on the exporter's assessment of the destination's law and practice.</p>
${callout("info", "Most Indian service work involves data in the clear", "<p>Support, operations and engineering services need readable data, so encryption alone rarely settles the analysis. The exporter's decision will turn on the Clause 14 assessment of Indian law and practice, plus contractual and organisational measures such as access controls, request handling policies and transparency.</p>")}

<h2 id="request-procedure">A government request procedure for Indian importers</h2>
${steps([
  { title: "Receive and log", body: "Route every request from any authority — Indian or foreign — to a named legal owner. Log the date, authority, legal basis cited, data requested and deadline." },
  { title: "Identify the data", body: "Check whether the request touches data received under the SCCs, the UK IDTA or Addendum, or other client contracts with notice duties." },
  { title: "Check legality and scope", body: "Confirm the authority and procedure. For IT Act interception directions or Telecommunications Act orders, check that the order follows the applicable rules. Narrow overbroad requests." },
  { title: "Notify where allowed", body: "Notify the exporter, and where possible the data subject, as Clause 15 requires. If notice is prohibited, record the prohibition and seek a waiver where possible." },
  { title: "Challenge where justified", body: "Challenge requests where there are reasonable grounds to consider them unlawful, and pursue available remedies." },
  { title: "Disclose the minimum", body: "Provide only what is legally required, through a secure channel, and record exactly what was produced." },
  { title: "Report", body: "Keep aggregate statistics for clients' assessments and, where allowed, publish a transparency report." },
])}
<p class="lg-source-note">Steps reflect SCC Clause 15 and the Indian provisions above.${cite(6, 8, 9)}</p>
`;
