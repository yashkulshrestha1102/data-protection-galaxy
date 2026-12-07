// data/guide-content/dpia-guide-part9.ts
// Part 9: an end-to-end mini DPIA for a restaurant loyalty app.
// Source numbers follow the main file (1 DPDP Act · 2 DPDP Rules · 3 GDPR · 4 WP248 · 5 ICO · 6 EU AI Act · 7 SDF proposal 2026 · 8 RoD Order 2026).
import { cite, table } from "./html";

export const DPIA_PART_9 = `
<h2 id="mini-dpia">An end-to-end mini DPIA: a restaurant loyalty app</h2>
<p>A restaurant chain with 60 outlets plans an app where customers earn points, receive offers and order ahead. This walk-through shows each step in brief.${cite(1, 2)}</p>

<h3>Screening</h3>
<p>The app profiles purchase behaviour (evaluation and scoring), operates at large scale across cities, and combines in-store and app data. With three high-risk indicators, the team decides on a full DPIA.${cite(4)}</p>

<h3>Description</h3>
${table(
  ["Item", "Detail"],
  [
    ["Data Principals", "Adult customers; the app is not designed for children"],
    ["Data", "Name, mobile number, email, order history, outlet visits, optional birthday, optional location while ordering"],
    ["Purposes", "Account and points (section 7(a)); order-ahead (section 7(a)); personalised offers (consent); birthday offer (consent)"],
    ["Vendors", "App developer and cloud host (processors); SMS provider"],
    ["Retention", "Order history for 24 months; account data until deletion or inactivity review"],
  ],
  "Description"
)}

<h3>Risks and measures</h3>
${table(
  ["Risk", "Before", "Measures", "After"],
  [
    ["Offers based on purchase history without valid consent", "High (6)", "Separate unticked consent for personalised offers; service works without it", "Low (2)"],
    ["Location tracking beyond ordering", "Medium (4)", "Location only while placing an order; no background access", "Low (1)"],
    ["Children signing up", "Medium (4)", "Age confirmation at sign-up; under-18 accounts blocked from personalised offers", "Low (2)"],
    ["Account takeover to steal points and see order history", "Medium (4)", "OTP login; alerts on new devices", "Low (2)"],
    ["Developer reusing customer data", "Medium (4)", "DPA bars reuse; deletion on exit", "Low (2)"],
    ["Indefinite retention", "Medium (4)", "24-month limit for detailed history; aggregate data afterwards", "Low (2)"],
  ],
  "Risks and measures"
)}

<h3>Rights and residual risk</h3>
<p>The team confirms that a customer can see their data in the app, correct their profile, delete their account, withdraw offer consent in settings and raise a grievance answered within 30 days. All residual risks are low; the marketing head signs off with the DPO's advice, and the DPIA is scheduled for review when the chain adds delivery partners.${cite(1, 2)}</p>
<p class="lg-source-note">Illustrative example applying sections 6, 7 and 9 of the DPDPA and Rules 6 and 14.${cite(1, 2)}</p>

<h2 id="privacy-by-design">DPIAs and privacy by design</h2>
<p>A DPIA is most valuable when it changes a design, not when it documents one. The loyalty app example shows the pattern: location limited to ordering, personalisation behind its own consent, a retention cap built into the database. Each of these is cheap at the design stage and expensive to retrofit. The DPDPA does not use the phrase "privacy by design", but its duties — processing only necessary data for specified purposes, accuracy, security and erasure — are far easier to meet when they shape the system from the start.${cite(1)}</p>

<h2 id="training-assessors">Training the people who run DPIAs</h2>
${table(
  ["Audience", "What they need"],
  [
    ["Product managers and engineers", "How to complete screening, describe data flows and spot common risks"],
    ["Privacy and DPO teams", "Scoring consistency, legal analysis, review of mitigations and sign-off rules"],
    ["Procurement and vendor managers", "The vendor module and contract requirements"],
    ["Senior managers", "How to read a DPIA summary and decide on high residual risk"],
  ],
  "DPIA training"
)}
<p>Short, example-based sessions with a worked DPIA from the organisation's own products work better than generic training. Refresh them when the template or the law changes.${cite(4, 5)}</p>
`;
