// data/insight-content/dpdp-act-director-liability-part9.ts
// Part 9: a sample board paper on DPDP readiness, vendor questions, children's data businesses, other laws touching
// directors and data.
// Citation numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 IT Act · 4 KS&K · 5 ICSI · 6 s149(12) analysis · 7 LODR Reg 21 · 8 RBI IT governance · 9 CERT-In · 10 SDF proposal · 11 Sector cyber frameworks · 12 Rules explainer · 13 Korea PIPA · 14 GDPR).
import { cite, table, checklist } from "../guide-content/html";

export const DL_PART_9 = `
<h2 id="board-paper">A sample board paper on DPDP readiness</h2>
<p>A good board paper is short, specific and decision-oriented. The outline below works for a first readiness report.</p>
${table(
  ["Section", "Content"],
  [
    ["Purpose", "To report DPDP readiness and seek approval of the plan and budget"],
    ["Background", "Key duties under the DPDP Act and Rules; the May 2027 date for most duties; penalties up to ₹250 crore"],
    ["Our data", "Main categories of personal data, number of people, key systems and vendors, any children's data"],
    ["Gap assessment", "Status by area — notices, consent, rights, security, breach response, vendors, retention — rated red, amber or green"],
    ["Top risks", "The three to five gaps with the highest impact, with owners"],
    ["Plan and budget", "Milestones to May 2027, resources, external support"],
    ["Decisions sought", "Approve the plan, budget, policy and committee oversight"],
    ["Next report", "Date and what will be covered"],
  ],
  "Board paper outline"
)}
<p class="lg-source-note">Built on the DPDP Act, Rules and published guidance on board oversight.${cite(1, 2, 4, 5)}</p>

<h2 id="vendor-questions">Questions directors should ask about vendors</h2>
${checklist([
  "Which vendors hold or access the largest volumes of customer or employee data?",
  "Do all of them have contracts with DPDP processor terms, including breach notice within a set number of hours?",
  "How are vendors assessed before onboarding and reviewed afterwards?",
  "What happens to our data when a vendor contract ends?",
  "Have any vendors had incidents affecting our data, and how were they handled?",
])}
<p>The Data Fiduciary remains responsible for processing by its processors (section 8(1)), so vendor failures are the company's failures in the eyes of the Act.${cite(1)} See <a href="/insight/data-processing-agreement-dpdp">data processing agreements</a>.</p>

<h2 id="children-businesses">Boards of businesses that serve children</h2>
<p>EdTech, gaming, social media and other services used by under-18s carry some of the Act's heaviest obligations: verifiable parental consent, no processing likely to harm a child's well-being, and no tracking, behavioural monitoring or targeted advertising directed at children, with penalties of up to ₹200 crore.${cite(1, 2)} Boards of such companies should see specific reporting on age assurance, parental consent and advertising practices. See <a href="/insight/edtech-childrens-data-dpdp">EdTech and children's data</a>.</p>

<h2 id="other-laws">Other laws that touch directors and data</h2>
${table(
  ["Law", "Relevance to directors"],
  [
    ["Companies Act, 2013", "Duties of care and diligence; responsibility statements; risk management disclosures; independent director protection under section 149(12)"],
    ["IT Act, 2000", "Section 85 liability of persons in charge for the company's IT Act offences, including section 72A disclosure in breach of contract"],
    ["Sector laws", "Regulators such as the RBI and SEBI can take action under their own statutes, including governance-related directions"],
    ["DPDP Act, 2023", "Penalties on the Data Fiduciary; directors may be summoned as witnesses in Board inquiries"],
  ],
  "Laws touching directors and data"
)}
<p class="lg-source-note">Summary of the laws discussed in this guide.${cite(1, 3, 6, 7, 8)}</p>
<h2 id="board-mistakes">Common board mistakes</h2>
${table(
  ["Mistake", "Better approach"],
  [
    ["Treating the DPDP Act as an IT project", "Treat it as a compliance and governance programme with business owners"],
    ["Receiving updates only after incidents", "Schedule regular reporting with a dashboard"],
    ["Accepting \"we are compliant\" without evidence", "Ask for gap assessments, audit results and testing"],
    ["Assuming group or GDPR policies are enough", "Check that they have been adapted to the DPDP Act"],
    ["Leaving vendor risk to procurement alone", "Review the largest data-handling vendors at committee level"],
    ["Noting risks without follow-up", "Track actions to closure in the minutes"],
  ],
  "Mistakes and fixes"
)}

<h2 id="takeaways">Key takeaways</h2>
${checklist([
  "The DPDP Act places penalties on the Data Fiduciary and has no automatic director liability or criminal offences",
  "Directors' exposure comes through Companies Act duties, responsibility statements, sector governance rules and the IT Act",
  "Independent directors are protected by section 149(12) only where they acted diligently on what board processes told them",
  "Penalties of up to ₹250 crore, repeated-penalty blocking under section 37 and Board inquiries make data protection a board-level risk",
  "A recorded oversight programme — accountability, reporting, follow-up and minutes — is the best protection for the company and its directors",
])}
<p class="lg-source-note">Summary of this guide.${cite(1, 3, 4, 6)}</p>
`;
