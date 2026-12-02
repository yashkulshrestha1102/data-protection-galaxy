// data/insight-content/dpdp-act-director-liability-part2.ts
// Part 2: the DPDP Act's design, IT Act provisions that survive, employees and individuals, SDFs and the board.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, callout, table, checklist } from "../guide-content/html";

export const DL_PART_2 = `
<h2 id="design">How the DPDP Act is designed</h2>
<p>The DPDP Act is built as a civil regulatory scheme. Its key features explain why it does not reach directors directly:${cite(1)}</p>
${table(
  ["Feature", "Provision", "Effect on directors"],
  [
    ["Duties placed on the Data Fiduciary", "Sections 4–10", "Obligations attach to the entity that determines purpose and means"],
    ["Civil penalties by an adjudicatory board", "Sections 27–28 and 33", "No prosecution; no imprisonment"],
    ["No 'offences by companies' clause", "—", "No deemed liability for officers in charge"],
    ["Penalty factors focused on the breach", "Section 33(2)", "Mitigation and governance quality affect the company's penalty"],
    ["Voluntary undertakings", "Section 32", "The company can commit to remedial steps, often requiring board approval"],
    ["Blocking after repeated penalties", "Section 37", "The Government may, on the Board's reference, block public access to a Data Fiduciary's platform after penalties in two or more instances"],
    ["Bar on civil courts", "Section 39", "Matters the Board is empowered to decide are not heard by civil courts"],
  ],
  "Design features and directors"
)}
<p>Section 37 deserves attention in the boardroom. A blocking order affecting a digital business's platform could be more damaging than any fine, and it follows repeated penalties — which is a direct consequence of governance failures not being fixed after the first one.${cite(1)}</p>

<h2 id="it-act">IT Act provisions that survive</h2>
<p>The DPDP Act omitted section 43A of the IT Act — the provision under which body corporates paid compensation for negligently failing to protect sensitive personal data — and the related rule-making power.${cite(1, 3)} Other IT Act provisions remain in force:</p>
${table(
  ["IT Act provision", "Relevance"],
  [
    ["Section 72A — disclosure of information in breach of lawful contract", "A person who, while providing services under a contract, discloses personal information without consent or in breach of the contract, with intent or knowledge of wrongful loss or gain, commits an offence"],
    ["Section 66 and related computer offences", "Hacking and other offences by insiders or attackers"],
    ["Section 85 — offences by companies", "Where a company commits an IT Act offence, every person in charge of and responsible to the company for its business is deemed guilty unless they prove the offence was committed without their knowledge or that they exercised all due diligence; directors and officers whose consent, connivance or neglect is proved are also liable"],
    ["Section 70B and CERT-In directions", "Incident reporting duties for organisations; non-compliance has its own consequences under the IT Act"],
  ],
  "IT Act provisions that survive"
)}
<p class="lg-source-note">IT Act, 2000 as amended; CERT-In directions.${cite(3, 9)}</p>
<p>The practical lesson: a data incident involving deliberate misuse may engage IT Act offences, and section 85 then focuses on who was in charge and whether due diligence was exercised. The same evidence of diligent governance helps under both the DPDP Act's penalty factors and section 85's defence.</p>

<h2 id="individuals">Employees and individuals</h2>
<p>Because "person" includes individuals, the DPDP Act can in principle apply to an individual who acts as a Data Fiduciary — someone who determines the purpose and means of processing personal data in a non-personal capacity.${cite(1)} An employee processing data on the company's instructions is acting for the company. An employee who copies customer data to sell it is no longer acting for the company; the company still faces questions about its safeguards, while the employee may face IT Act and criminal law consequences.${cite(1, 3)}</p>
${callout("info", "Data Principals have duties too", "<p>Section 15 places duties on Data Principals — for example not to impersonate another person or register false or frivolous complaints — with a penalty of up to ₹10,000. This is the only individual-facing penalty category in the Schedule.</p>")}

<h2 id="sdf-board">Significant Data Fiduciaries: the board in the statute</h2>
<p>The DPDP Act names the board of directors expressly in one place. A Significant Data Fiduciary must appoint a Data Protection Officer who represents it under the Act, is based in India, and is an individual responsible to the board of directors or similar governing body (section 10(2)(a)).${cite(1)} SDFs must also appoint an independent data auditor and carry out periodic Data Protection Impact Assessments and audits (section 10(2)(b)–(c)); Rule 13 requires these annually, with a report of significant observations furnished to the Data Protection Board, due diligence on algorithmic software, and compliance with any localisation measures specified for particular data.${cite(1, 2)}</p>
${checklist([
  "The DPO's reporting line runs to the board or a board committee, not only to management",
  "The board receives the annual DPIA and audit findings and tracks remediation",
  "The board understands which data the Government may require to stay in India",
  "The board approves the resources the DPO needs to function independently",
])}
<p>No entity has yet been notified as an SDF, and MeitY's February 2026 proposals on SDFs remained proposals at the last review of this guide.${cite(10)} Large data businesses should nonetheless prepare. See <a href="/insight/significant-data-fiduciary-readiness">SDF readiness</a>.</p>
`;
