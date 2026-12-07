// data/guide-content/ccpa-cpra-overview-part7.ts
// Part 7: worked examples for Indian companies and myths.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, table } from "./html";

export const CCPA_PART_7 = `
<h2 id="ccpa-examples">Worked examples for Indian companies</h2>
<h3>An Indian B2B SaaS company with US clients</h3>
<p>The company's revenue is above US$26.6 million, but almost all personal information it holds belongs to clients' customers and employees, processed under contract. For that data it acts as a service provider: it signs clients' CCPA addenda, keeps a sub-processor list and supports deletion requests. For its own marketing to Californian prospects, it is a business: it publishes a privacy policy, offers request methods and checks whether its advertising pixels amount to sharing.${cite(1, 4)}</p>

<h3>An Indian D2C brand shipping to the US</h3>
<p>The brand has 150,000 Californian website visitors a year whose browsing data reaches advertising platforms through pixels — which may meet the 100,000-consumer sharing threshold even though revenue is small. It adds a Your Privacy Choices link, honours GPC, configures pixels to stop on opt-out and reviews contracts with ad platforms. The Healthline and Honda cases show these are the first things regulators test.${cite(1, 8, 10)}</p>

<h3>An Indian EdTech app with US teenagers</h3>
<p>If the app knows some users are under 16, it must not sell or share their data without opt-in — from the teenager if aged 13 to 15, or from a parent if under 13 — and federal children's privacy law also applies to under-13s. The simplest course is to switch off advertising sharing for all known minors, which also matches the DPDPA's ban on targeted advertising directed at children.${cite(1, 6)}</p>

<h3>An Indian BPO running HR services for a US employer</h3>
<p>The BPO processes Californian employees' and applicants' data on the employer's behalf. It is a service provider: it follows the contract's purpose limits, helps answer employee requests, applies security controls and deletes data at the end of the engagement. The employer remains responsible for notices to its staff and applicants.${cite(1, 9)}</p>

<h2 id="ccpa-myths">Myths and corrections</h2>
${table(
  ["Myth", "Correction"],
  [
    ["\"We have no US office, so the CCPA cannot apply.\"", "It applies to for-profit businesses that do business in California and meet a threshold, wherever they are based."],
    ["\"Only California revenue counts.\"", "The revenue test uses total annual gross revenue."],
    ["\"We don't sell data because nobody pays us.\"", "Sharing for cross-context behavioural advertising needs no payment."],
    ["\"Employee data is exempt.\"", "The HR and B2B exemptions expired on 1 January 2023."],
    ["\"We can verify identity for every request.\"", "Opt-out and limit requests must not require verification."],
    ["\"There is a 30-day cure period.\"", "The CPRA removed the mandatory cure period for regulatory enforcement."],
    ["\"Fines are small.\"", "They are per violation, and the largest settlement so far is US$12.75 million."],
  ],
  "CCPA myths"
)}
<p class="lg-source-note">CCPA, regulations and enforcement record.${cite(1, 2, 4, 11)}</p>
`;
