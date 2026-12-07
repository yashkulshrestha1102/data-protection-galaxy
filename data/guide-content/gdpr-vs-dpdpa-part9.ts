// data/guide-content/gdpr-vs-dpdpa-part9.ts
// Part 9: features with no GDPR equivalent — Consent Managers, nomination, duties of individuals — and deciding between
// one programme and two.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 EU adequacy · 5 PIB explainer · 6 EU Digital Omnibus · 7 EDPB territorial scope · 8 EU SCCs · 9 Planet49 · 10 Meta transfers fine).
import { cite, table, checklist } from "./html";

export const GVD_PART_9 = `
<h2 id="india-only">Features with no GDPR equivalent</h2>
${table(
  ["Feature", "What it is", "What to do"],
  [
    ["Consent Managers", "Companies registered with the Data Protection Board that let individuals give, manage, review and withdraw consent across Data Fiduciaries through an interoperable platform; registration opened on 13 November 2026", "Be ready to accept consents and withdrawals arriving through registered Consent Managers"],
    ["Nomination", "A Data Principal can nominate another individual to exercise rights on death or incapacity (s.14)", "Add a nominee route to the rights process"],
    ["Duties of Data Principals", "Duties not to impersonate, suppress material information, file false or frivolous complaints or give inauthentic information when seeking correction, with a penalty of up to ₹10,000 (s.15)", "Note in internal procedures; do not use to discourage legitimate requests"],
    ["Exhaustion of grievance route", "Individuals must use the Fiduciary's grievance process before complaining to the Board (s.13(3))", "Run an effective grievance process with a published response period"],
    ["Platform blocking", "Possible after penalties in two or more instances (s.37)", "Treat repeated non-compliance as an existential risk for digital businesses"],
  ],
  "India-only features"
)}
<p class="lg-source-note">DPDPA sections 6, 13–15 and 37; DPDP Rules, Rule 4.${cite(1, 2)} See <a href="/insight/consent-managers-india">consent managers in India</a>.</p>

<h2 id="one-or-two">One programme or two?</h2>
<p>Most groups operating in both the EU and India run one programme with jurisdiction-specific layers. Separate programmes make sense only where the businesses, systems and users are genuinely separate.${cite(1, 3)}</p>
${checklist([
  "Do the same systems process EU and Indian users' data? If yes, one programme with regional rules is usually cheaper and safer",
  "Are the same vendors used in both regions? If yes, use a combined processor addendum",
  "Do the same teams run incident response? If yes, use one incident log with outputs for each regulator",
  "Is either entity likely to be an SDF? If yes, plan Indian governance — DPO in India, data auditor, annual DPIA — on top of the shared programme",
  "Are there local legal requirements, such as sector localisation in India or EU representative duties, that need separate handling? Build them as add-ons",
])}
<p>Whichever structure you choose, keep one source of truth for facts: a single record of processing, a single vendor register and a single incident log. Most failures in dual compliance come not from misunderstanding either law, but from two teams keeping two versions of the same facts that drift apart over time. When the Data Protection Board or an EU supervisory authority asks questions, the answers should come from the same records, with jurisdiction-specific analysis layered on top. That discipline also makes it far easier to respond when either law changes, as both are likely to in the next few years. Review the shared records at least once a year, and every time a new product, vendor or market is added.</p>
`;
