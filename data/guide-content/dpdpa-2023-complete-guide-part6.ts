// data/guide-content/dpdpa-2023-complete-guide-part6.ts
// Flagship guide, part 6: how India got here, the principles behind the Act, and how the Act compares in design.
import { table } from "./html";

export const FLAGSHIP_PART_6 = `
<h2 id="history">How India got here</h2>
${table(
  ["Date", "Milestone"],
  [
    ["24 August 2017", "A nine-judge bench of the Supreme Court in <em>Justice K.S. Puttaswamy v Union of India</em> recognises privacy as a fundamental right under the Constitution"],
    ["July 2018", "The Justice B.N. Srikrishna Committee submits its report and a draft Personal Data Protection Bill"],
    ["December 2019", "The Personal Data Protection Bill, 2019 is introduced in Parliament and referred to a Joint Parliamentary Committee"],
    ["December 2021", "The Joint Parliamentary Committee tables its report, recommending extensive changes"],
    ["August 2022", "The Government withdraws the 2019 Bill"],
    ["November 2022", "MeitY publishes the draft Digital Personal Data Protection Bill, 2022 for consultation"],
    ["August 2023", "Parliament passes the DPDP Bill, 2023; it receives Presidential assent on 11 August 2023"],
    ["3 January 2025", "MeitY publishes draft DPDP Rules for consultation"],
    ["13 November 2025", "Final DPDP Rules notified; phased commencement begins; the Board is established"],
    ["October–November 2026", "Removal of Difficulties Order issued; Consent Manager registration begins and the Board's portal goes live"],
  ],
  "Milestones"
)}
<p>The <em>Puttaswamy</em> judgment remains the constitutional backdrop: it held that any intrusion on privacy must be backed by law, pursue a legitimate aim and be proportionate. Challenges to parts of the DPDPA and Rules pending before the Supreme Court in late 2026 are argued against that framework, so the tests of legality, legitimate aim and proportionality set out in the judgment are likely to shape how the Act is read for years to come.</p>

<h2 id="principles">The principles behind the Act</h2>
<p>When it released the draft Bill in 2022, the Government described the law as built on a set of principles. They remain a useful lens for reading the final Act.</p>
${table(
  ["Principle", "Where it appears in the Act"],
  [
    ["Lawful, fair and transparent use", "Section 4 lawful purpose; section 5 notice; section 6 consent"],
    ["Purpose limitation", "Processing for the specified purpose in the notice; section 7(a) tied to that purpose"],
    ["Data minimisation", "Consent limited to data necessary for the specified purpose (section 6(1))"],
    ["Accuracy", "Section 8(3) completeness, accuracy and consistency"],
    ["Storage limitation", "Section 8(7) erasure when the purpose is no longer served"],
    ["Reasonable security safeguards", "Section 8(5) and Rule 6"],
    ["Accountability", "Section 8(1) responsibility, including for processors; penalties under section 33"],
  ],
  "Principles and provisions"
)}

<h2 id="design-features">What makes the DPDPA distinctive</h2>
${table(
  ["Feature", "DPDPA approach", "Why it matters"],
  [
    ["Scope", "Digital personal data only", "Paper-only records fall outside"],
    ["No sensitive data category", "All personal data treated alike, with special rules for children", "Health or financial data is not separately regulated by the Act, though harm from breaches is higher"],
    ["Narrow grounds", "Consent or listed legitimate uses", "No contract or legitimate interests ground"],
    ["Children up to 18", "Verifiable parental consent for all under-18s", "One of the highest age thresholds globally"],
    ["Every breach notified", "No risk threshold", "More notifications than under most laws"],
    ["Duties on individuals", "Section 15 duties with a ₹10,000 penalty", "Rare among data protection laws"],
    ["Nomination", "Right to nominate for death or incapacity", "Unusual internationally"],
    ["Digital regulator", "Board designed as a digital office", "Online complaints and hearings"],
    ["Negative-list transfers", "Allowed unless a country is restricted", "Simpler than adequacy-based regimes"],
  ],
  "Distinctive features"
)}
<p>For a full comparison with the European approach, see <a href="/resources/guides/gdpr-vs-dpdpa">GDPR vs DPDPA</a> and the <a href="/compare/dpdpa-vs-gdpr">comparison page</a>.</p>
`;
