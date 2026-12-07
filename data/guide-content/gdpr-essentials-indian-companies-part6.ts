// data/guide-content/gdpr-essentials-indian-companies-part6.ts
// Part 6: casebook — regulator decisions on advertising and breach handling (LinkedIn, Meta €251m) and what they teach
// product and engineering teams in India.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table, checklist } from "./html";

export const GDPRE_PART_6 = `
<h2 id="regulator-decisions">Regulator decisions every product team should know</h2>
<p>Court rulings set the principles; regulator decisions show how they are applied to real products. Two recent Irish decisions are especially useful for Indian engineering and product teams, because they turn on design and documentation choices that are made in code and tickets, not only in legal documents.</p>

<h3 id="case-linkedin">LinkedIn — €310 million (Irish DPC, 24 October 2024)</h3>
<p>The inquiry examined LinkedIn's processing of members' personal data for behavioural analysis and targeted advertising, following a complaint first made to the French authority. The decision concerned the lawfulness, fairness and transparency of that processing and included a reprimand, an order to bring processing into compliance and fines totalling €310 million.${cite(19)} The DPC found problems with each lawful basis relied on, including invalid consent for processing third-party data of members for behavioural analysis and targeted advertising, as well as failures of transparency.</p>
${table(
  ["Finding area", "Product lesson"],
  [
    ["Consent not valid for the advertising processing", "Consent flows must be specific to the purpose and freely given; bundled acceptance of terms is not consent"],
    ["Legitimate interests did not outweigh users' rights", "A balancing test that ignores how intrusive profiling is will fail"],
    ["Contract necessity not available", "Advertising profiles are rarely necessary to deliver a professional network service"],
    ["Transparency", "Users must be told clearly which data feeds which inferences and ads"],
  ],
  "Lessons from the LinkedIn decision"
)}

<h3 id="case-meta-251">Meta — €251 million for a 2018 breach (Irish DPC, 17 December 2024)</h3>
<p>The DPC concluded two inquiries into a personal data breach Meta reported in September 2018. Unauthorised third parties exploited user tokens on the Facebook platform; about 29 million accounts were affected globally, around 3 million of them in the EU/EEA. The vulnerability arose from a video upload function deployed in July 2017. The decisions included reprimands and fines totalling €251 million.${cite(20)}</p>
${table(
  ["GDPR provision", "Issue found", "Engineering lesson"],
  [
    [`Article 33(3)`, `The breach notification did not include all the information required${cite(20)}`, `Build a notification template that captures every Article 33(3) field from the first hours`],
    [`Article 33(5)`, `Failure to document the facts of each breach, its effects and the remedial steps in a way that allows the authority to verify compliance${cite(20)}`, `Keep a breach register with timeline, scope, decisions and fixes — not just chat threads`],
    [`Article 25(1)–(2)`, `Data protection by design and by default: the design and default settings of the feature exposed profile information${cite(20)}`, `Threat-model new features for data exposure; default to the minimum data necessary`],
  ],
  "Lessons from the Meta breach decision"
)}
${callout("warn", "A breach fine can arrive years later", "<p>The Meta breach was reported in 2018 and fined in 2024. Records made in the first days of an incident are the records the regulator reads years afterwards. Indian teams handling incidents for EU products should write them with that reader in mind.</p>")}

<h2 id="by-design">Data protection by design in Indian engineering teams</h2>
<p>Article 25 requires controllers to implement appropriate technical and organisational measures, both when deciding the means of processing and at the time of processing, and to ensure that by default only personal data necessary for each specific purpose is processed.${cite(1)} The Meta decision shows that regulators will examine feature design itself. For Indian product and engineering teams building for EU users, this turns into concrete practices:</p>
${checklist([
  "A privacy review step in the definition of done for features that touch personal data",
  "Threat modelling that includes data exposure through APIs, tokens and sharing features",
  "Default settings that minimise visibility and data collection, with opt-in for more",
  "Separate data stores or fields for special category data, with stricter access",
  "Logging that records access to personal data without logging the data itself",
  "Deletion and retention built into data models, not added later",
  "Release notes that record privacy-relevant design decisions for later evidence",
])}

<h2 id="dpdpa-parallels">Parallels in India's DPDP Act</h2>
<p>Several of these lessons carry over directly to Indian law, which applies its main obligations from 13 May 2027. The DPDP Act requires every personal data breach to be intimated to the Data Protection Board and affected Data Principals, requires reasonable security safeguards, and bars tracking, behavioural monitoring and targeted advertising directed at children.${cite(5)}</p>
${table(
  ["EU lesson", "Indian counterpart"],
  [
    ["Breach notifications must be complete and documented (Meta €251m)", "Section 8(6) and Rule 7: intimation without delay and a detailed report to the Board within 72 hours"],
    ["Advertising profiles need a sound lawful basis (LinkedIn)", "Sections 4–7: consent or a listed legitimate use; no general legitimate interests ground"],
    ["Design and defaults matter (Meta)", "Section 8(4)–(5): technical and organisational measures and reasonable security safeguards"],
    ["Children's data needs special care", "Section 9: verifiable parental consent and no tracking, behavioural monitoring or targeted advertising directed at children"],
  ],
  "EU decisions and the DPDP Act"
)}
<p class="lg-source-note">DPDP Act sections 4–9.${cite(5)} For a full comparison see <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a>.</p>
`;
