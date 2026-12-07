// data/guide-content/ccpa-cpra-overview-part6.ts
// Part 6: privacy policy contents, purpose limitation in the regulations, large-volume metrics, data breaches —
// the private right of action and California's breach notification law.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, callout, table, checklist } from "./html";

export const CCPA_PART_6 = `
<h2 id="policy-contents">What the privacy policy must contain</h2>
<p>The privacy policy is the document regulators read first, and an inadequate policy featured in the Tractor Supply decision.${cite(9)} It should cover, in plain language:${cite(1, 4)}</p>
${table(
  ["Section", "Content"],
  [
    ["Collection", "Categories of personal information and sensitive personal information collected in the past 12 months, and their sources"],
    ["Purposes", "Business or commercial purposes for collecting, selling or sharing"],
    ["Disclosures", "Categories disclosed for a business purpose and to whom; categories sold or shared and to whom"],
    ["Minors", "Whether the business has actual knowledge that it sells or shares personal information of consumers under 16"],
    ["Retention", "How long each category is kept, or the criteria used"],
    ["Rights", "Each right and how to exercise it, including methods, verification and authorised agents"],
    ["Opt-out signals", "How the business responds to opt-out preference signals such as GPC"],
    ["Financial incentives", "Where offered, the notice of financial incentive"],
    ["Contact and date", "How to contact the business and the date the policy was last updated — at least every 12 months"],
  ],
  "Privacy policy contents"
)}

<h3>Large-volume businesses</h3>
<p>A business that knows or reasonably should know that it buys, receives for commercial purposes, sells or shares the personal information of 10 million or more consumers in a year must compile and publish metrics on the requests it received and how it handled them.${cite(4)}</p>

<h2 id="purpose-limitation">Purpose limitation and data minimisation in the regulations</h2>
<p>The regulations judge whether collection and use are "reasonably necessary and proportionate" against what an average consumer would expect, given the relationship with the business, the type and source of the data, the specificity of disclosures and the degree of involvement of third parties. Uses that are not compatible with the context of collection need the consumer's consent.${cite(1, 4)} General Motors' 2026 settlement, which alleged that driving data was kept beyond what the service required and sold without consent, shows how this principle is enforced.${cite(11)}</p>
${checklist([
  "Write down the purpose for each category of personal information",
  "Ask whether a Californian consumer would expect that use",
  "Seek consent for unexpected uses, or stop them",
  "Set and enforce retention periods",
])}

<h2 id="breaches">Data breaches: two separate regimes</h2>
${table(
  ["Point", "CCPA private right of action (section 1798.150)", "California breach notification law (section 1798.82)"],
  [
    ["Trigger", "Unauthorised access and exfiltration, theft or disclosure of specified nonencrypted and nonredacted personal information caused by failure to maintain reasonable security", "Acquisition of specified personal information by an unauthorised person"],
    ["Who acts", "The consumer sues", "The business notifies affected residents"],
    ["Consequence", "Statutory damages of US$107 to US$799 per consumer per incident (as adjusted from 1 January 2025) or actual damages, plus injunctive relief", "Notices to residents; a sample notice to the Attorney General where more than 500 residents are notified"],
    ["Pre-suit notice", "For statutory damages, the consumer generally must give 30 days' written notice; adopting reasonable security after a breach does not count as a cure", "—"],
  ],
  "Breach exposure in California"
)}
<p class="lg-source-note">CCPA section 1798.150 and adjusted amounts; California breach notification law.${cite(1, 2)}</p>
${callout("info", "Class actions multiply exposure", "<p>Because statutory damages are per consumer per incident, a breach affecting hundreds of thousands of Californians can produce large class claims. Reasonable security is the main defence — the same duty the DPDPA imposes under section 8(5).</p>")}

<h2 id="breach-india">Breach response for Indian companies with Californian data</h2>
${checklist([
  "Identify Californian residents in the affected data quickly",
  "Check whether California's breach notification law requires notices and an Attorney General copy",
  "Check other US states' notification laws for residents elsewhere",
  "Meet DPDPA Rule 7 and CERT-In duties in India from the same incident log",
  "Preserve evidence of reasonable security for possible CCPA claims",
])}
<p class="lg-source-note">See <a href="/insight/data-breach-response-dpdp">data breach response under the DPDP Act</a>.${cite(6)}</p>
`;
