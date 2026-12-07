// data/guide-content/ccpa-cpra-overview-part3.ts
// Part 3: opt-outs in depth — what counts as sale or sharing, GPC and the Opt Me Out Act, symmetrical choices,
// verification rules, authorised agents, minors, sensitive personal information, financial incentives.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, callout, table, checklist } from "./html";

export const CCPA_PART_3 = `
<h2 id="sale-sharing-map">Mapping "sale" and "sharing" in a real business</h2>
<p>Most CCPA problems start with not realising that a disclosure is a sale or sharing. Sharing covers disclosures for cross-context behavioural advertising even without payment, so advertising pixels and SDKs are the usual culprits.${cite(1)}</p>
${table(
  ["Data flow", "Likely classification", "Reason"],
  [
    ["Advertising pixel sending browsing data to an ad platform for retargeting", "Sharing", "Cross-context behavioural advertising"],
    ["Selling a customer list to a marketing partner", "Sale", "Disclosure for valuable consideration"],
    ["Cloud hosting provider storing customer data", "Not a sale if a compliant service provider contract exists", "Processing on the business's behalf"],
    ["Analytics tool used only for the business's own measurement under contract", "Usually service provider processing", "Depends on contract terms and the vendor's use"],
    ["Data co-operative exchanging customer data with other retailers", "Likely a sale", "Exchange of value"],
    ["Disclosure to a data broker", "Sale", "Valuable consideration"],
  ],
  "Classifying disclosures"
)}
<p class="lg-source-note">Applying the CCPA's definitions of sell, share and service provider.${cite(1)}</p>

<h2 id="gpc-depth">Global Privacy Control and the Opt Me Out Act</h2>
<p>Businesses must treat an opt-out preference signal such as Global Privacy Control as a valid request to opt out of sale and sharing. Where the consumer is known — for example logged in — the opt-out should apply to the consumer's account, not just the browser.${cite(4, 8)} Signals will become far more common: the California Opt Me Out Act (AB 566), signed on 8 October 2025, requires browsers operating in California to offer an easy-to-use opt-out preference signal, with the law taking effect in January 2027.${cite(14)}</p>
${checklist([
  "Detect the GPC signal on every page that can trigger a sale or sharing",
  "Suppress advertising pixels and SDKs that would share data once the signal is detected",
  "Apply the opt-out to the account when the user is known",
  "Show, where practical, that the signal has been honoured",
  "Test regularly, including after website or tag manager changes",
])}

<h2 id="symmetry">Symmetrical choices and dark patterns</h2>
<p>The regulations require methods for submitting requests and obtaining consent to be easy to understand and to offer symmetry in choice — the path to a more privacy-protective option must not be longer or harder than the path to a less protective one. Consent obtained through dark patterns is not consent.${cite(4)} The Honda decision treated a banner that allowed one-click acceptance but required several steps to opt out as a dark pattern.${cite(8)}</p>
${table(
  ["Pattern", "Problem", "Fix"],
  [
    ["\"Accept all\" button with \"More options\" link", "Asymmetric effort", "\"Accept all\" and \"Reject all\" side by side"],
    ["Pre-toggled advertising cookies", "Not a privacy-protective default for consent", "Off by default where consent is required"],
    ["Confusing double negatives", "Unclear choice", "Plain verbs"],
    ["Opt-out link buried in a footer menu", "Hard to find", "Clear \"Your Privacy Choices\" link"],
  ],
  "Symmetry in practice"
)}

<h2 id="verification">Verification and authorised agents</h2>
<p>Verification rules differ by request type. Requests to know, delete and correct require reasonable verification, scaled to the sensitivity of the data. Requests to opt out of sale or sharing and to limit use of sensitive personal information do not require verification; a business may ask only for information needed to process them, and may deny a request it reasonably believes to be fraudulent.${cite(4, 8)} Consumers may use authorised agents; the regulations limit what a business can demand to confirm an agent's authority for opt-out and limit requests.${cite(4, 8)}</p>
${callout("warn", "The photo ID trap", `<p>Requiring a government ID for every privacy request — including opt-outs — was one of the issues in the Todd Snyder decision. Build separate request paths so that opt-outs are frictionless and only access, deletion and correction requests trigger verification.${cite(8)}</p>`)}

<h2 id="minors">Consumers under 16</h2>
<p>A business must not sell or share the personal information of a consumer it knows to be under 16 unless the consumer (aged 13 to 15) or a parent or guardian (under 13) has affirmatively authorised it. Wilfully disregarding a consumer's age counts as actual knowledge.${cite(1)} Fines for violations involving consumers known to be under 16 are at the higher tier.${cite(2)}</p>

<h2 id="spi-limit">Sensitive personal information and the right to limit</h2>
<p>Consumers can direct a business to limit its use of sensitive personal information to what is necessary to perform the services or provide the goods reasonably expected, plus a short list of permitted purposes such as security and fraud prevention. Businesses that use sensitive personal information only for those purposes do not need to offer the "Limit" link.${cite(1, 4)}</p>
${table(
  ["Use of sensitive PI", "Right to limit applies?"],
  [
    ["Precise geolocation to deliver an order", "No — necessary for the service"],
    ["Precise geolocation to build advertising profiles", "Yes"],
    ["Health data from a fitness tracker to show the user's own metrics", "No — necessary for the service"],
    ["Health inferences for targeted ads", "Yes"],
    ["Government ID for fraud prevention", "No — permitted purpose"],
  ],
  "When the right to limit bites"
)}

<h2 id="incentives">Financial incentives and loyalty programmes</h2>
<p>Businesses may offer financial incentives, such as loyalty discounts, for collecting or selling personal information, but must give a notice of financial incentive explaining the material terms and a good-faith estimate of the value of the consumer's data, obtain opt-in consent that can be revoked, and avoid unjust, unreasonable, coercive or usurious practices.${cite(1, 4)} Indian e-commerce and food delivery businesses with Californian users should check their rewards programmes against these rules.</p>
`;
