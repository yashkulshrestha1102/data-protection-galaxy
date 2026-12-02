// data/insight-content/gdpr-compliance-guide-part7.ts
// Part 7: privacy by design, automated decisions, children, how fines are set, a breach scenario,
// a DPIA walkthrough, negotiating Article 28 terms.
// Citation numbers follow the main file (1 GDPR · 2 EDPB scope · 3 adequacy · 4 SCCs · 5 TikTok · 6 DPDP · 7 Planet49 · 8 DPIA · 9 DPO · 10 UK DPA · 11 AI Act · 12 Meta · 13 Uber).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const GDPR_PART_7 = `
<h2 id="by-design">Data protection by design and by default</h2>
<p>Article 25 requires controllers to implement appropriate measures, such as pseudonymisation and minimisation, both when designing processing and during it, and to ensure that by default only the personal data necessary for each purpose is processed.${cite(1)} For Indian product teams building for EU markets, that means privacy reviews in the design process, minimal default settings, short default retention and opt-in for non-essential features.</p>

<h2 id="automated">Profiling and automated decisions</h2>
<p>Article 22 gives people the right not to be subject to a decision based solely on automated processing, including profiling, that produces legal or similarly significant effects, subject to exceptions for contracts, law and explicit consent — with safeguards including human intervention and the right to contest.${cite(1)} Indian fintech, HR tech and insurtech firms selling into Europe should:</p>
${checklist([
  "Identify decisions with legal or similarly significant effects — credit, hiring, insurance pricing",
  "Check which Article 22 exception applies, if any",
  "Provide human review, a way to express a view and to contest the decision",
  "Explain the logic involved in notices",
  "Run a DPIA and check the EU AI Act classification of the system",
])}

<h2 id="children-eu">Children's services for EU users</h2>
<p>Where consent is the basis for an information society service offered directly to a child, Article 8 requires parental consent below 16, or the lower age a member state has set (not below 13), with reasonable efforts to verify it.${cite(1)} Indian EdTech and gaming companies serving both markets often design for India's stricter under-18 rule and adjust for each EU country's age.${cite(6)}</p>

<h2 id="fines">How fines are set</h2>
<p>Article 83(2) lists factors supervisory authorities consider: the nature, gravity and duration of the infringement; intent or negligence; mitigation; the degree of responsibility given technical and organisational measures; previous infringements; cooperation; the categories of data; how the authority learned of the infringement; compliance with earlier orders; adherence to codes or certification; and other aggravating or mitigating factors.${cite(1)} The EDPB has issued guidelines on calculating fines to make the approach more consistent. Good records, quick notification, cooperation and remediation all reduce exposure.</p>

<h2 id="breach-scenario">A breach scenario: an Indian support centre</h2>
${table(
  ["Time", "Event", "Action"],
  [
    ["Hour 0", "An agent's credentials are phished; an attacker views EU customer tickets", "Disable account; preserve logs; start the incident record"],
    ["Hour 0–24", "Scope: 4,000 EU customers' contact details and order histories", "Notify the EU client (controller) without undue delay and within the contract deadline"],
    ["Hour 6", "Indian systems involved", "Assess CERT-In reporting within 6 hours"],
    ["Hour 24–72", "Client assesses risk", "Client notifies its supervisory authority within 72 hours where required; vendor supplies facts and logs"],
    ["Following days", "Client decides whether high risk requires telling customers", "Vendor supports notices and call handling"],
    ["After", "Root cause: no phishing-resistant MFA", "Deploy stronger MFA; retrain; update DPA evidence"],
  ],
  "Processor breach timeline"
)}
<p class="lg-source-note">GDPR Articles 33–34 for the controller; processor notice under Article 33(2).${cite(1)}</p>

<h2 id="dpia-walkthrough">A DPIA walkthrough: an AI support assistant</h2>
<p>An Indian SaaS vendor wants to add an AI assistant that summarises EU customers' support tickets for its EU clients.</p>
${steps([
  { title: "Screen", body: "New technology, possible large scale and evaluation of content — two or more EDPB criteria, so a DPIA is prudent; the controller (the EU client) owns it, with the vendor's help." },
  { title: "Describe", body: "Ticket text, customer identifiers, the AI model provider as sub-processor, processing in the EU region, outputs shown to client agents." },
  { title: "Assess necessity", body: "Summaries need ticket text but not payment details; mask those fields." },
  { title: "Identify risks", body: "Inaccurate summaries affecting customers; model provider retaining prompts; access from India for support; transfer to the model provider's country." },
  { title: "Mitigate", body: "Human review of summaries; zero-retention terms with the model provider; EU processing; SCCs where data leaves the EU; access controls for Indian support staff." },
  { title: "Decide and record", body: "Residual risk accepted by the client with the DPO's advice; reviewed after three months." },
])}
<p class="lg-source-note">DPIA criteria from the EDPB-endorsed guidelines.${cite(8)}</p>

<h2 id="negotiating">Negotiating Article 28 terms as an Indian vendor</h2>
${table(
  ["Client ask", "Reasonable vendor position"],
  [
    ["Breach notice within 24 hours", "Accept if your incident team can meet it; offer initial notice plus updates"],
    ["Prior approval of each sub-processor", "General authorisation with notice and a right to object"],
    ["Unlimited on-site audits", "Reports and certifications by default; audits on reasonable notice"],
    ["Unlimited liability for data breaches", "A separate data protection cap backed by insurance"],
    ["All processing in the EU", "EU hosting with disclosed, controlled access from India — or a premium EU-only service"],
    ["Deletion within days of termination", "A defined period, with backups on their cycle"],
  ],
  "Vendor-side positions"
)}
${callout("tip", "Consistency beats concessions", "<p>Each promise becomes an operational commitment. Offer a standard DPA you can actually deliver across clients, and negotiate exceptions only where the risk justifies it.</p>")}
`;
