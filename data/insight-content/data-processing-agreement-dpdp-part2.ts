// data/insight-content/data-processing-agreement-dpdp-part2.ts
// Part 2: sample clauses with drafting notes.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 GDPR · 4 CERT-In).
import { cite, callout } from "../guide-content/html";

export const DPA_PART_2 = `
<h2 id="sample-clauses">Sample clauses with drafting notes</h2>
<p>The wording below is illustrative. Adapt it to your contract structure, the service and the risk, and have it reviewed by your lawyer. "Customer" is the Data Fiduciary and "Provider" the Data Processor.</p>

<h3 id="cl-definitions">1. Definitions</h3>
<blockquote><p>"Act" means the Digital Personal Data Protection Act, 2023 and the rules made under it, as amended. "Customer Personal Data" means personal data processed by Provider on behalf of Customer under this Agreement. "Personal Data Breach", "Data Principal", "Data Fiduciary" and "Data Processor" have the meanings given in the Act.</p></blockquote>
<p><strong>Note:</strong> tie definitions to the Act so that the contract keeps pace with amendments, and define the data covered by reference to the processing annex.</p>

<h3 id="cl-instructions">2. Scope and instructions</h3>
<blockquote><p>Provider shall process Customer Personal Data only for the purposes and in the manner described in Annex 1, and only on Customer's documented instructions, including with regard to transfers. If Provider believes an instruction infringes the Act, it shall promptly inform Customer. Provider shall not process Customer Personal Data for its own purposes, including product improvement, benchmarking, advertising or training of machine-learning models, unless Customer agrees in writing.</p></blockquote>
<p><strong>Note:</strong> the "own purposes" sentence is what keeps the vendor a processor. If you agree to any own-purpose use, the vendor becomes a Data Fiduciary for it and needs its own lawful basis.${cite(1)}</p>

<h3 id="cl-confidentiality">3. Confidentiality and personnel</h3>
<blockquote><p>Provider shall ensure that persons authorised to process Customer Personal Data are bound by confidentiality obligations, receive appropriate training, and have access only to the extent necessary for the services.</p></blockquote>

<h3 id="cl-security">4. Security safeguards</h3>
<blockquote><p>Provider shall implement and maintain reasonable security safeguards to protect Customer Personal Data, including at least the measures in Annex 2, which reflect Rule 6 of the Digital Personal Data Protection Rules, 2025: encryption, obfuscation, masking or virtual tokens; appropriate access control; visibility of access through logs, monitoring and review; measures for continued processing after a compromise, including backups; and retention of logs and personal data needed to detect and investigate unauthorised access for at least one year, unless the law requires otherwise. Provider shall not materially reduce the overall security of the services during the term.</p></blockquote>
<p><strong>Note:</strong> Rule 6(1)(f) requires security provisions in processor contracts; listing the Rule 6 measures in an annex makes compliance checkable.${cite(2)}</p>

<h3 id="cl-breach">5. Personal data breach</h3>
<blockquote><p>Provider shall notify Customer of any Personal Data Breach affecting Customer Personal Data without undue delay and in any event within [12/24] hours of becoming aware of it. The notice shall include, to the extent known: the nature, extent, timing and location of the breach; the categories and approximate number of Data Principals and records affected; the likely consequences; measures taken or proposed to mitigate risk; and a contact person. Provider shall provide updates as information becomes available, preserve relevant evidence and logs, and cooperate with Customer's investigation and notifications to the Data Protection Board, Data Principals and other authorities. Provider shall not notify Data Principals or authorities about the breach on Customer's behalf without Customer's prior approval, except where the law requires Provider to do so.</p></blockquote>
<p><strong>Note:</strong> the fields match what the Data Fiduciary must tell the Board and affected people under Rule 7, which requires intimation without delay and a detailed report to the Board within 72 hours.${cite(2)} The exception for legal duties covers the processor's own reporting obligations, such as to CERT-In.${cite(4)}</p>

<h3 id="cl-subprocessors">6. Sub-processors</h3>
<blockquote><p>Provider shall not engage another processor to process Customer Personal Data without Customer's prior written authorisation. Where general authorisation is given, Provider shall maintain a list of sub-processors in Annex 3, give Customer at least [30] days' notice of any addition or replacement, and allow Customer to object on reasonable grounds. Provider shall impose on each sub-processor obligations no less protective than this Agreement and remains fully liable to Customer for each sub-processor's performance.</p></blockquote>

<h3 id="cl-rights">7. Assistance with Data Principal rights</h3>
<blockquote><p>Provider shall promptly, and within [5] business days, forward to Customer any request or complaint it receives from a Data Principal relating to Customer Personal Data, and shall not respond except on Customer's instructions. Provider shall provide the assistance Customer reasonably needs to respond to requests for access, correction, completion, updating or erasure, to grievances and to nominations, within the timelines Customer has published.</p></blockquote>
<p><strong>Note:</strong> Rule 14 requires the Data Fiduciary to publish how requests are made and to respond to grievances within a period not exceeding 90 days; your processor's timelines must fit inside yours.${cite(2)}</p>

<h3 id="cl-withdrawal">8. Withdrawal of consent and accuracy</h3>
<blockquote><p>On receiving notice from Customer that a Data Principal has withdrawn consent for a purpose, Provider shall cease processing that Data Principal's personal data for that purpose within [24 hours / the period in Annex 1] and confirm when it has done so. Provider shall correct, complete or update Customer Personal Data on Customer's instruction.</p></blockquote>
<p><strong>Note:</strong> section 6(6) requires the Data Fiduciary to cause its processors to stop processing after withdrawal; section 8(3) covers accuracy where data is used for decisions or disclosed.${cite(1)}</p>

<h3 id="cl-erasure">9. Erasure and return</h3>
<blockquote><p>On Customer's instruction, and in any event within [30] days of the end of the services, Provider shall, at Customer's choice, return Customer Personal Data in a commonly used format or erase it, including copies held by sub-processors, and shall certify erasure in writing. Data in backups shall be erased in the ordinary backup cycle and protected under this Agreement until then. Provider may retain data only where the law requires, and only for as long and to the extent required, informing Customer of the legal basis.</p></blockquote>
<p><strong>Note:</strong> section 8(7)(b) requires the Data Fiduciary to cause its processor to erase data when erasure is due — on withdrawal, on the purpose ending, or on a Data Principal's request.${cite(1)}</p>

<h3 id="cl-location">10. Location and transfers</h3>
<blockquote><p>Provider shall store and process Customer Personal Data only in the locations listed in Annex 1 and shall not transfer it to, or allow access from, any other country without Customer's prior written approval. Provider shall comply with any restriction notified by the Central Government under section 16 of the Act and with any requirement under Rule 15. If Provider receives a request from a government or authority, in India or abroad, for access to Customer Personal Data, it shall, unless legally prohibited, notify Customer promptly and give Customer the opportunity to respond.</p></blockquote>

<h3 id="cl-audit">11. Information and audit</h3>
<blockquote><p>Provider shall make available to Customer the information reasonably necessary to demonstrate compliance with this Agreement, including current independent certifications or audit reports, and shall allow and contribute to audits and inspections by Customer or an auditor it appoints, on reasonable notice and no more than once a year unless a Personal Data Breach or regulatory inquiry requires otherwise. Provider shall cooperate with any inquiry by the Data Protection Board relating to Customer Personal Data.</p></blockquote>

<h3 id="cl-liability">12. Liability and indemnity</h3>
<blockquote><p>Provider shall indemnify Customer against losses, including penalties, costs of notification and remediation, and reasonable legal costs, arising from Provider's or its sub-processors' breach of this Agreement or of applicable law in processing Customer Personal Data. [The limitation of liability in the Master Agreement does not apply to this indemnity / Provider's aggregate liability under this clause shall not exceed [amount]].</p></blockquote>
<p><strong>Note:</strong> whether penalties can be recovered by indemnity depends on the circumstances and on general contract law; take legal advice. The cap is usually the hardest-negotiated term.</p>

<h3 id="cl-term">13. Term, termination and precedence</h3>
<blockquote><p>This Agreement applies for as long as Provider processes Customer Personal Data. Customer may terminate the services if Provider materially breaches this Agreement and fails to cure the breach within [15] days of notice. In case of conflict between this Agreement and the Master Agreement regarding personal data, this Agreement prevails.</p></blockquote>

${callout("info", "Not legal advice", "<p>These sample clauses are a starting point for discussion with your lawyers. Contract terms depend on the service, the data, sector rules and negotiation. They do not replace review by a qualified advocate.</p>")}
`;
