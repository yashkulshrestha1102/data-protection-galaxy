// data/insight-content/click-wrap-agreements-consent-part2.ts
// Part 2: Indian contract law in depth — formation online, incorporation by hyperlink, capacity and minors,
// standard-form and unfair terms, consumer protection, e-commerce rules, evidence, foreign case law.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 Planet49 · 4 Dark patterns · 5 GDPR · 6 Oravel v Bhalla · 7 Clickwrap cases · 8 E-Commerce Rules · 9 Consumer Protection Act · 10 IT Act · 11 BSA section 63 · 12 Consent Manager portal · 13 IT Rules amendment).
import { cite, callout, table, checklist } from "../guide-content/html";

export const CW_PART_2 = `
<h2 id="formation">How a click forms a contract under Indian law</h2>
<p>The Indian Contract Act, 1872 does not require writing or signatures for most contracts. An online agreement is formed the same way as any other: an offer, an acceptance communicated to the offeror, lawful consideration, free consent and parties competent to contract. Section 10A of the Information Technology Act, 2000 confirms that where the communication of proposals, acceptance and revocation is expressed in electronic form, the contract is not unenforceable solely because electronic means were used.${cite(10)}</p>
${table(
  ["Element", "How it appears in a click-wrap flow", "Where it goes wrong"],
  [
    ["Offer", "The service and its terms presented to the user", "Terms not shown or not reachable before acceptance"],
    ["Acceptance", "Clicking \"I agree\", ticking a box or pressing a clearly labelled button", "Acceptance inferred from scrolling or mere use"],
    ["Notice of terms", "Terms displayed or linked conspicuously next to the button", "Link hidden in a footer or in faint text"],
    ["Consideration", "Payment, or access to a free service in exchange for agreeing to the terms", "Rarely an issue in practice"],
    ["Free consent", "No coercion, undue influence, fraud or misrepresentation", "Misleading descriptions of what the user is agreeing to"],
    ["Capacity", "Adult users of sound mind", "Minors signing up without a parent"],
  ],
  "Contract formation online"
)}
<p>Indian courts have accepted contracts concluded through emails without signatures, and commentators note that Indian case law specifically on click-wrap is still developing.${cite(7)} In <em>Oravel Stays Pvt Ltd v Nikhil Bhalla</em> (2024), the Delhi High Court held that an arbitration clause in a company's website terms was incorporated into a digitally signed agreement that expressly referred and hyperlinked to those terms, satisfying the Arbitration and Conciliation Act's rule on incorporation by reference.${cite(6)} The case shows that hyperlinked terms can bind — where the agreement clearly points to them.</p>

<h2 id="capacity">Minors and capacity</h2>
<p>Under Indian contract law a person under 18 is not competent to contract, and an agreement with a minor is void. Many apps and games nonetheless let teenagers click through sign-up flows. That creates two separate problems. As a matter of contract, the terms may not bind the minor at all. As a matter of data protection, the DPDP Act treats everyone under 18 as a child and requires verifiable consent of a parent or lawful guardian before processing their personal data (section 9(1)), with Rule 10 setting out how age and parental identity are to be checked.${cite(1, 2)}</p>
${callout("warn", "A tick box is not age verification", "<p>\"I confirm I am over 18\" on a sign-up screen neither creates a binding contract with a minor who ticks it nor meets the DPDP Act's verifiable parental consent requirement. Services likely to be used by children need a proper age and parental consent flow. See <a href=\"/insight/edtech-childrens-data-dpdp\">children's data</a>.</p>")}

<h2 id="standard-form">Standard-form terms and unfairness</h2>
<p>Click-wrap terms are standard-form contracts: one side drafts, the other accepts or walks away. Indian courts have long been willing to strike down unconscionable terms in such contracts where there is gross inequality of bargaining power — the Supreme Court's decisions in <em>Central Inland Water Transport Corporation v Brojo Nath Ganguly</em> and <em>LIC of India v Consumer Education and Research Centre</em> are the leading examples cited in this context.${cite(7)}</p>
<p>The Consumer Protection Act, 2019 adds a statutory route. It defines an "unfair contract" between a business and a consumer as one with terms that cause a significant change in the consumer's rights, including manifestly excessive security deposits, wholly disproportionate penalties, refusal of early repayment, unilateral termination without reasonable cause, assignment to the consumer's detriment without consent, and unreasonable charges or conditions (section 2(46)). State Commissions and the National Commission can declare such terms null and void (sections 49(2) and 59(2)).${cite(9)}</p>
${table(
  ["Clause commonly found in online terms", "Risk"],
  [
    ["\"We may change these terms at any time without notice\"", "Unilateral changes without notice may be unenforceable and, for consumers, challengeable as unfair"],
    ["\"We may terminate your account for any reason\"", "Unilateral termination without reasonable cause is listed as unfair in consumer contracts"],
    ["\"You waive all claims against us\"", "Likely unenforceable; under the DPDP Act, any part of a consent that infringes the law is invalid to that extent (section 6(2))"],
    ["\"By using this service you consent to all processing in our privacy policy\"", "Not valid DPDP consent — not specific, informed or given by a clear affirmative action"],
    ["\"Disputes go to arbitration in a distant city\"", "May be enforceable between businesses; scrutinised more closely in consumer settings"],
  ],
  "Risky clauses"
)}
<p class="lg-source-note">Consumer Protection Act, 2019 and DPDP Act.${cite(1, 9)}</p>

<h2 id="ecommerce-rules">E-commerce rules on recording consent</h2>
<p>The Consumer Protection (E-Commerce) Rules, 2020 already prohibit e-commerce entities from recording a consumer's consent to a purchase unless it is expressed through an explicit and affirmative action, and forbid recording consent automatically — including through pre-ticked checkboxes.${cite(8)} They also require clear disclosure of terms, return and refund policies and grievance details. The DPDP Act's consent standard sits on top of these rules for any personal data processing.</p>

<h2 id="evidence">Proving acceptance in court</h2>
<p>A contract is only as good as the evidence that it was formed. Since 1 July 2024, the Bharatiya Sakshya Adhiniyam, 2023 has replaced the Indian Evidence Act. Section 63 governs electronic records and introduces a prescribed certificate in two parts — one by the party producing the record, including details of the device and a hash value, and one to be filled by an expert.${cite(11)} For click-wrap, that means acceptance logs should be designed with litigation in mind.</p>
${checklist([
  "Log the user or account identifier, timestamp, IP address or device information where lawful, and the exact version of the terms shown",
  "Keep archived copies of every version of the terms and the screens on which they were presented",
  "Record the button text and layout used for acceptance",
  "Protect logs against alteration, and be ready to produce hash values and a section 63 certificate",
  "Keep DPDP consent logs separately, linked to the notice version (section 6(10) places the burden of proof on the Data Fiduciary)",
])}

<h2 id="foreign-cases">What foreign courts have said</h2>
${table(
  ["Case", "Holding"],
  [
    ["Specht v Netscape Communications (US)", "Clicking \"Download\" did not show assent to terms that were not conspicuously presented; users were not bound by the arbitration clause"],
    ["Feldman v Google (US)", "A business user who had reasonable notice of online advertising terms was bound by them, including the forum selection clause"],
    ["Bragg v Linden Research (US)", "An arbitration clause in take-it-or-leave-it online terms was unenforceable as procedurally unconscionable on the facts"],
    ["Planet49 (CJEU, 2019)", "A pre-ticked checkbox does not give valid consent to cookies"],
  ],
  "Lessons from abroad"
)}
<p class="lg-source-note">From analysis of the US cases and the CJEU judgment.${cite(3, 7)}</p>
<p>The common thread: courts look at whether the user had a fair chance to see the terms and took a clear, deliberate step to accept them. The DPDP Act takes the same idea further for personal data.</p>
`;
