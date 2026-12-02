// data/insight-content/consent-managers-india-part4.ts
// Part 4: what businesses must do, integration steps, contracts, sector outlook, worked example, myths, checklist, takeaways.
// Citation numbers follow the main file (1 Act · 2 Rules · 3 DPBI portal · 4 PIB release).
import { cite, callout, table, checklist, steps } from "../guide-content/html";

export const CM_PART_4 = `
<h2 id="business">What ordinary businesses need to do</h2>
<p>Most businesses will never become Consent Managers, but their customers may use one. From May 2027, when sections 6(7) and 6(8) apply, a Data Principal can give, manage, review and withdraw consent through a Consent Manager, and a withdrawal that reaches a Data Fiduciary that way has the same effect as one made directly.${cite(1)} The Act does not oblige every business to onboard to a Consent Manager, but ignoring the channel is risky.</p>
${table(
  ["Business situation", "Recommended stance"],
  [
    ["Consumer business with few data-sharing relationships", "Watch the Board's list and standards; make sure withdrawals arriving from any channel are honoured"],
    ["Business that receives data from other companies on consent (lending, insurance, health)", "Plan integration early — Consent Managers may become the normal route for such consents"],
    ["Business that provides data to others on request", "Prepare to verify consent artefacts and share data encrypted through the Consent Manager flow"],
    ["Large consumer platform", "Expect customers to ask; build an integration layer that can connect to several Consent Managers"],
  ],
  "How much to invest, by situation"
)}

<h2 id="integration">Integrating with a Consent Manager</h2>
${steps([
  { title: "Confirm registration", body: "Check that the provider appears in the Board's published list of registered Consent Managers on dpbi.gov.in. Do not integrate with unregistered providers presenting themselves as Consent Managers." },
  { title: "Map purposes", body: "Express each purpose you process for in the structured form the platform uses — purpose, data categories, duration, recipients — matching your Rule 3 notices." },
  { title: "Build the request flow", body: "Send consent requests with your notice through the platform's interface, and receive and store the resulting consent artefacts." },
  { title: "Build the withdrawal flow", body: "Accept withdrawals through the platform in real time, stop processing within a reasonable time, tell your Data Processors under section 6(6), and acknowledge." },
  { title: "Reconcile records", body: "Your own consent records and the Consent Manager's should match. Run regular reconciliation and investigate differences." },
  { title: "Link rights and grievances", body: "Route access, correction and erasure requests that arrive via the Consent Manager into your existing rights process, within the timelines you publish." },
  { title: "Test and monitor", body: "Test end to end before launch, then monitor failures, delays and complaints." },
])}
${callout("warn", "Withdrawals must work everywhere", `<p>Once a customer withdraws consent through a Consent Manager, your CRM, analytics, marketing tools and processors must all stop using the data for that purpose. A withdrawal honoured in one system and ignored in another breaches section 6(6).${cite(1)}</p>`)}

<h2 id="contracts">Contracts with Consent Managers</h2>
<p>A Consent Manager is not your Data Processor and does not act for you. It is accountable to the Data Principal and must avoid conflicts of interest with Data Fiduciaries.${cite(1, 2)} Contracts between a business and a Consent Manager will therefore look different from a vendor contract:</p>
${checklist([
  "Technical integration terms: APIs, standards, availability, change management",
  "Service levels for carrying consent requests and withdrawals",
  "Security obligations for each side's part of the flow, and breach notification between the parties",
  "Fees, if any, structured so they do not compromise the Consent Manager's duty to individuals",
  "Dispute handling and how grievances are passed between the parties",
  "What happens if the Consent Manager's registration is suspended or cancelled",
  "No term that lets the business influence how consent requests are presented to users",
])}

<h2 id="notices">Notices through a Consent Manager</h2>
<p>A consent given through a Consent Manager still needs a notice that meets section 5 and Rule 3: an itemised description of the personal data, the specified purposes, and the means to withdraw consent, exercise rights and complain to the Board.${cite(1, 2)} The Consent Manager records the notice that preceded each consent, so the text you send through the platform becomes evidence. Keep the notice versions sent through Consent Managers in your own records too, so you can meet the burden of proof under section 6(10).</p>

<h2 id="sectors">Sector outlook</h2>
<h3>Banking, lending and insurance</h3>
<p>Financial services already use Account Aggregators for financial data. Consent Managers could extend similar flows to non-financial data used in lending and insurance — employment records, utility payments, health information for insurance underwriting — subject to sector rules.</p>
<h3>Healthcare</h3>
<p>The Ayushman Bharat Digital Mission has its own consent-based architecture for sharing health records. How it will relate to DPDP Consent Managers is not yet settled; health businesses should follow both frameworks.</p>
<h3>E-commerce and consumer apps</h3>
<p>The most likely early use is managing marketing and sharing consents across brands — letting people see in one place which companies may send them offers, and withdraw. See our guide to <a href="/insight/marketing-consent-dpdp-act">marketing consent</a>.</p>
<h3>Employment and education</h3>
<p>Verified records — degrees, certificates, past employment — moving between institutions and employers are a natural fit for consent-based sharing, alongside government platforms such as DigiLocker.</p>

<h2 id="worked-example">Worked example: a lender receiving data</h2>
<p>A digital lender wants to see a loan applicant's salary credits from her bank and her employment confirmation from her employer.</p>
${table(
  ["Step", "What happens", "Who is responsible"],
  [
    ["1. Request", "The lender sends a consent request through a registered Consent Manager, with a Rule 3 notice describing the data, the purpose (assessing this loan), and the duration", "Lender (Data Fiduciary)"],
    ["2. Review", "The applicant sees the request in her Consent Manager app, in her chosen language, and approves it", "Applicant; Consent Manager presents it neutrally"],
    ["3. Sharing", "The bank and the employer share the data with the lender, encrypted end to end; the Consent Manager carries the consent but cannot read the data", "Bank and employer (Data Fiduciaries); Consent Manager"],
    ["4. Records", "The Consent Manager records the notice, consent and sharing; the lender stores the consent artefact", "Consent Manager; lender"],
    ["5. Use", "The lender uses the data only to assess the loan", "Lender"],
    ["6. Withdrawal", "After the loan is declined, the applicant withdraws consent; the lender stops processing and erases the data unless the law requires it to be kept", "Lender; its processors"],
  ],
  "Consent through a Consent Manager, step by step"
)}
<p class="lg-source-note">An illustrative flow based on the Act and the First Schedule; actual flows will follow the Board's technical standards.</p>

<h2 id="myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"Every business must sign up with a Consent Manager.\"", "The Act lets individuals use one; it does not require every business to integrate. Withdrawals through one must still be honoured."],
    ["\"Our CMP vendor is a Consent Manager.\"", "Only companies registered with the Board are Consent Managers. A CMP is software you buy."],
    ["\"A Consent Manager stores everyone's data centrally.\"", "It must not be able to read the data it helps share; it handles consents and records."],
    ["\"Using a Consent Manager transfers our liability.\"", "The Data Fiduciary remains responsible for its processing under section 8(1)."],
    ["\"Any startup can become one quickly.\"", "Part A requires an Indian company, ₹2 crore net worth, integrity of management, conflict-free constitution and independent platform certification."],
    ["\"Consent Managers will replace notices.\"", "Every consent still needs a section 5 notice; the Consent Manager records it."],
  ],
  "Consent Manager myths"
)}

<h2 id="checklist">Checklist for businesses</h2>
${checklist([
  "Consent records structured by purpose, data category and duration",
  "Withdrawals from any channel — direct, CMP or Consent Manager — reach every system and processor",
  "Process to verify that a Consent Manager is registered before integrating",
  "Notice versions sent through Consent Managers kept in your own records",
  "Rights and grievance processes able to receive requests via Consent Managers",
  "Owner assigned to track the Board's standards and list of registered Consent Managers",
])}

<h2 id="takeaways">Key takeaways</h2>
<ul>
  <li>Consent Managers are Board-registered Indian companies that let people give, manage, review and withdraw consent across many businesses.</li>
  <li>They act for the individual, in a fiduciary capacity, and must not be able to read the data they help share.</li>
  <li>Part A sets nine eligibility conditions, including ₹2 crore net worth; Part B sets thirteen ongoing obligations, including seven-year records and no change of control without approval.</li>
  <li>Registration opened on 13 November 2026; the consent channel for individuals applies from May 2027.</li>
  <li>Businesses do not have to integrate, but must honour consents and withdrawals that arrive through a Consent Manager.</li>
</ul>
<p>Related: <a href="/dpdpa-act/section-6">Section 6 — consent and Consent Managers</a>, <a href="/dpdp-rules/rule-4">Rule 4 — Consent Manager registration</a>, <a href="/insight/consent-management-platform-dpdp">choosing a CMP</a>, <a href="/insight/cookie-consent-dpdp-act">cookie consent</a> and <a href="/insight/data-protection-board-portal-launch-2026">the Board portal launch</a>.</p>
`;
