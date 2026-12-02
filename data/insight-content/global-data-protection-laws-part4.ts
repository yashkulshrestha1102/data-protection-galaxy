// data/insight-content/global-data-protection-laws-part4.ts
// Part 4: Saudi Arabia, Nigeria, South Africa and Brazil in depth.
// Citation numbers follow the main file (1 GDPR · 2 UK DPA · 3 DPDP Act · 4 CCPA · 5 CPPA CPI · 6 LGPD · 7 PIPL · 8 POPIA · 9 EU Digital Omnibus · 10 UK DUAA · 11 US states 2026 · 12 CPPA regulations 2025 · 13 China transfers 2024 · 14 Vietnam PDPL · 15 Korea PIPA 2026 · 16 Japan breach · 17 Australia 2024 · 18 Saudi PDPL · 19 Saudi enforcement · 20 Nigeria NDPA · 21 EU adequacy · 22 EU SCCs · 23 DPDP Rules · 24 EDPB territorial scope).
import { cite, callout, table, checklist } from "../guide-content/html";

export const GLOBAL_PART_4 = `
<h2 id="saudi">Saudi Arabia: the PDPL is now enforced</h2>
<p>Saudi Arabia's Personal Data Protection Law took effect on 14 September 2023 with a one-year grace period, and became fully enforceable on 14 September 2024. The regulator is the Saudi Data and Artificial Intelligence Authority (SDAIA).${cite(19)} For Indian IT, healthcare and e-commerce businesses with Gulf clients, it is now one of the most relevant laws outside Europe.</p>
${table(
  ["Point", "Position"],
  [
    ["Registration", "Public entities, controllers whose main activity is processing personal data, and controllers processing high-risk sensitive data must register on SDAIA's national register"],
    ["DPO", "Required where core activities involve regular monitoring or sensitive data, and for public entities processing at large scale"],
    ["Breach notification", "Where notice is required, to SDAIA within 72 hours of becoming aware; to affected people without undue delay"],
    ["Transfers", "To countries with adequate protection, or with appropriate safeguards — standard contractual clauses, binding corporate rules or certification — plus a risk assessment in specified cases; some sectors need regulator approval"],
    ["Penalties", "Warnings or fines up to SAR 5 million, which a court may double for repeat violations; disclosing sensitive data to harm someone or for personal benefit can lead to up to two years' imprisonment and/or a fine up to SAR 3 million"],
  ],
  "Saudi Arabia's PDPL"
)}
<p class="lg-source-note">From summaries of the PDPL and its regulations.${cite(18, 19)}</p>
<p>Indian service providers processing Saudi data from India should expect clients to use SDAIA's standard contractual clauses and to ask for evidence of the risk assessment. Sector rules — for example banking approvals from the central bank — can add further conditions.${cite(18)}</p>

<h2 id="nigeria">Nigeria: the NDPA and the 2025 Directive</h2>
<p>Nigeria's Data Protection Act received assent on 13 June 2023 and is enforced by the Nigeria Data Protection Commission. The General Application and Implementation Directive (GAID), issued on 20 March 2025, replaced the earlier regulation and its implementation framework.${cite(20)}</p>
${table(
  ["Point", "Position"],
  [
    ["Controllers of major importance", "Must register with the Commission, pay an annual fee by tier, and — at the higher tiers — file annual compliance audit returns"],
    ["DPO", "Required for controllers of major importance; may be an employee or an external provider"],
    ["Breach notification", "To the Commission within 72 hours where the breach is likely to risk individuals' rights; to individuals without delay where the risk is high"],
    ["Penalties", "For controllers of major importance, the greater of NGN 10 million or 2% of annual gross revenue; for others, the greater of NGN 2 million or 2%"],
  ],
  "Nigeria's NDPA"
)}
<p class="lg-source-note">From a summary of the NDPA and GAID.${cite(20)} See <a href="/country/nigeria">Nigeria</a>.</p>

<h2 id="south-africa">South Africa: POPIA in practice</h2>
<p>POPIA protects personal information of both individuals and, unusually, existing juristic persons such as companies. Every responsible party has an information officer — by default the head of the organisation — who must be registered with the Information Regulator. Security compromises must be notified to the Regulator and affected people as soon as reasonably possible. A child is anyone under 18, and processing children's information generally needs a competent person's consent. Transfers abroad are allowed where the recipient is bound by a law, binding corporate rules or an agreement giving adequate protection, or on other listed grounds such as consent or contract necessity.${cite(8)}</p>
${checklist([
  "Register your information officer with the Information Regulator where POPIA applies",
  "Remember that data about South African companies, not just people, is protected",
  "Put transfer agreements in place for data sent from South Africa to India",
  "Treat under-18s as children, as under the DPDP Act",
])}

<h2 id="brazil">Brazil: the LGPD and the ANPD</h2>
<p>The LGPD offers ten legal bases for processing — including consent, legal obligation, contract performance, credit protection and legitimate interests — and applies to processing in Brazil, to offers of goods or services to people in Brazil, and to data collected in Brazil.${cite(6)} Controllers must appoint a data protection officer (encarregado), though the ANPD has relaxed this for small processing agents. Children's data must be processed in their best interests, with specific parental consent for children under 12.${cite(6)} Security incidents that may cause relevant risk or damage must be communicated to the ANPD and affected people; the ANPD's 2024 incident regulation set a deadline of three working days. Fines reach 2% of revenue in Brazil, capped at R$50 million per infraction.${cite(6)}</p>
${table(
  ["Point", "LGPD", "DPDP Act"],
  [
    ["Legal bases", "Ten, including legitimate interests and credit protection", "Consent and section 7 legitimate uses"],
    ["Children", "Under 12 need specific parental consent; adolescents protected by best interests", "Under 18; verifiable parental consent"],
    ["Officer", "Encarregado for most controllers", "DPO only for Significant Data Fiduciaries"],
    ["Breach clock", "Three working days under the ANPD regulation", "Without delay; detailed report within 72 hours"],
    ["Transfers", "Adequacy, standard clauses and other mechanisms", "Allowed unless a country is restricted"],
  ],
  "LGPD and DPDP Act"
)}
${callout("tip", "Same principles, different machinery", "<p>Saudi Arabia, Nigeria, South Africa and Brazil all borrow GDPR concepts — DPOs, transfer safeguards, breach notification — but each adds local registration, regulator portals or sector approvals. A GDPR programme is a strong starting point, not a finished one.</p>")}
`;
