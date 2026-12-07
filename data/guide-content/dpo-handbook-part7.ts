// data/guide-content/dpo-handbook-part7.ts
// Part 7: twelve questions DPOs are asked every month, answered with the provision that decides them.
// Source numbers follow the main file (see part 2 header).
import { cite, callout, table } from "./html";

export const DPO_PART_7 = `
<h2 id="decision-memos">Twelve questions a DPO answers every month</h2>
<p>Much of a DPO's week goes on the same questions from product, HR, sales and support teams. Short, reasoned answers that cite the provision save time and keep advice consistent. The memos below reflect the DPDP Act and Rules as they will apply from 13 May 2027; they are general guidance, not legal advice on a specific case.</p>

<h3 id="memo-1">1. "We are not a Significant Data Fiduciary. Do we still need a DPO?"</h3>
<p>No DPO is required, but every Data Fiduciary must publish the business contact information of a DPO, if applicable, or of a person able to answer Data Principals' questions about processing (section 8(9)). Rule 9 requires this to be prominently published on the website or app and mentioned in every response to a rights communication.${cite(1, 2)} Name a person, give them authority and time, and publish a working channel.</p>

<h3 id="memo-2">2. "Can our SDF's DPO sit in our Singapore office?"</h3>
<p>No. Section 10(2)(a)(ii) requires the DPO of a Significant Data Fiduciary to be based in India.${cite(1)} A regional privacy lead abroad can support the DPO, but cannot hold the statutory role.</p>

<h3 id="memo-3">3. "The breach only affected encrypted data. Must we notify?"</h3>
<p>Section 8(6) requires intimation to the Board and each affected Data Principal in the event of a personal data breach, and the Act has no risk threshold of the kind found in GDPR Article 33(1).${cite(1, 3)} Treat it as notifiable and explain in the intimation why the risk is low — for example, strong encryption with uncompromised keys. Record the reasoning carefully; the Board will see it.</p>

<h3 id="memo-4">4. "A customer withdrew consent and wants everything deleted. Can we keep invoices?"</h3>
<p>Yes, where another law requires retention. Section 8(7) requires erasure on withdrawal of consent or when the purpose is no longer served, unless retention is necessary for compliance with any law, and section 12(3) allows refusal of erasure where retention is necessary for the specified purpose or for legal compliance.${cite(1)} Keep only what the law requires — tax and accounting records, for example — and explain this in the response.</p>

<h3 id="memo-5">5. "Do we need consent to process employee data?"</h3>
<p>Usually not for core employment processing. Section 7(i) allows processing for the purposes of employment or those related to safeguarding the employer from loss or liability — such as prevention of corporate espionage, maintenance of confidentiality of trade secrets, intellectual property and classified information — or the provision of a service or benefit sought by an employee.${cite(1)} Processing beyond those purposes, such as using staff photos in marketing, needs consent.</p>

<h3 id="memo-6">6. "We collected this data years ago. Is it still usable?"</h3>
<p>If it was collected with consent before the Act commenced, section 5(2) requires the company to give a notice as soon as reasonably practicable, and processing may continue until the Data Principal withdraws consent.${cite(1)} Plan a legacy notice campaign before 13 May 2027 and handle withdrawals that follow.</p>

<h3 id="memo-7">7. "We scraped profiles from a public website. Does the Act apply?"</h3>
<p>Section 3(c)(ii) excludes personal data made publicly available by the Data Principal, or by another person under a legal obligation to make it public.${cite(1)} The exclusion depends on who made the data public and why. Data posted by a third party without such an obligation is not covered by it, and website terms, copyright and other laws still apply. Record the source analysis for each dataset.</p>

<h3 id="memo-8">8. "Our vendor wants to use our customer data to improve its AI models."</h3>
<p>A processor may process data only on the Data Fiduciary's behalf under a valid contract (section 8(2)).${cite(1)} Using the data for the vendor's own model training is a new purpose controlled by the vendor, which would make it a Data Fiduciary for that use with its own need for a lawful ground. The usual answer is to refuse, or to allow only aggregated data that is no longer personal data.</p>

<h3 id="memo-9">9. "Can we ask a parent for consent by email tick box?"</h3>
<p>Rule 10 requires the Data Fiduciary to adopt appropriate technical and organisational measures to ensure verifiable consent of the parent, including due diligence that the person identifying as the parent is an identifiable adult, using reliable identity and age details or a virtual token.${cite(2)} A tick box alone does not verify anything. Choose a method proportionate to the service and document why it is reliable.</p>

<h3 id="memo-10">10. "Can the Data Principal go straight to the Board?"</h3>
<p>No. Section 13(3) requires the Data Principal to exhaust the Data Fiduciary's grievance redressal before approaching the Board, and Rule 14 sets the response period at not more than 90 days.${cite(1, 2)} A fast, well-reasoned grievance response is therefore the company's best chance to resolve a complaint before it becomes a Board matter.</p>

<h3 id="memo-11">11. "The Board's inquiry has started. Can we settle?"</h3>
<p>The Board may accept a voluntary undertaking at any stage of proceedings under section 28 (section 32), and may direct mediation where it considers a complaint can be resolved that way (section 31).${cite(1)} An undertaking can include specific actions within a time and publicity; once accepted it bars proceedings on its contents, but breaching it is itself penalised under the Schedule. Offer only commitments the company can meet.</p>

<h3 id="memo-12">12. "Does the DPDP Act apply to our foreign clients' data?"</h3>
<p>For personal data of people outside India processed in India under a contract with a person outside India, section 17(1)(d) disapplies most of the Act — Chapter II except sections 8(1) and 8(5), Chapter III and section 16.${cite(1)} Security and responsibility still apply, along with CERT-In's directions.${cite(12)} Data of people in India in the same systems gets full treatment.</p>

${callout("tip", "Build a memo library", "<p>Store each answer with the date, the provision relied on, the business context and the author. When the law changes or the Board issues guidance, review the affected memos together.</p>")}

<h3 id="memo-index">Memo index</h3>
${table(
  ["Memo", "Provision"],
  [
    ["Contact person instead of DPO", "Section 8(9); Rule 9"],
    ["DPO location for SDFs", "Section 10(2)(a)(ii)"],
    ["Breach of encrypted data", "Section 8(6); Rule 7"],
    ["Retention after withdrawal", "Sections 8(7) and 12(3)"],
    ["Employee data", "Section 7(i)"],
    ["Legacy data", "Section 5(2)"],
    ["Publicly available data", "Section 3(c)(ii)"],
    ["Vendor AI training", "Section 8(2)"],
    ["Parental consent", "Section 9(1); Rule 10"],
    ["Direct complaint to the Board", "Section 13(3); Rule 14"],
    ["Settlement with the Board", "Sections 31 and 32"],
    ["Foreign client data", "Section 17(1)(d)"],
  ],
  "Where each answer comes from"
)}
`;
