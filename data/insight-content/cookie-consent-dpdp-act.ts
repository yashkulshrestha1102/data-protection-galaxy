// data/insight-content/cookie-consent-dpdp-act.ts
// Long-form guide: cookies, trackers and consent banners under the DPDP Act.
import type { InsightUpdate } from "./types";
import { SRC } from "../guide-content/sources";
import { cite, callout, table, faqSection, sourcesSection, readTimeOf } from "../guide-content/html";
import { COOKIE_PART_2 } from "./cookie-consent-dpdp-act-part2";
import { COOKIE_PART_3 } from "./cookie-consent-dpdp-act-part3";
import { COOKIE_PART_4 } from "./cookie-consent-dpdp-act-part4";
import { COOKIE_PART_5 } from "./cookie-consent-dpdp-act-part5";

// Sources: 1 DPDP Act · 2 DPDP Rules · 3 Dark patterns guidelines (summary) · 4 GDPR · 5 Dark patterns guidelines (Vikaspedia)
const sources = [SRC.dpdpAct, SRC.dpdpRules, SRC.darkPatternsMondaq, SRC.gdpr, SRC.darkPatterns];

const faqs = [
  {
    q: "Does the DPDP Act have cookie rules?",
    a: "There is no cookie-specific provision in the DPDP Act or the DPDP Rules, 2025, and India has no equivalent of the EU ePrivacy Directive. But cookies and similar trackers that collect personal data — such as device IDs, IP addresses linked to a user, or advertising IDs — are processing of digital personal data, so the Act's consent and notice rules apply.",
  },
  {
    q: "Do Indian websites need a cookie banner?",
    a: "If the site uses analytics, advertising or other non-essential trackers that process personal data, consent is needed, and a banner or preference centre is the practical way to get it. Sites that use only cookies needed to deliver the service the visitor asked for have a much stronger case for not asking.",
  },
  {
    q: "Is \"by continuing to browse you accept cookies\" valid consent?",
    a: "No. Section 6(1) requires a clear affirmative action. Silence, continued browsing or pre-ticked boxes do not meet that standard.",
  },
  {
    q: "Can a site block access until cookies are accepted?",
    a: "For non-essential cookies, a cookie wall is risky: consent must be free and unconditional, and the 2023 dark patterns guidelines list forced action — requiring people to share personal data to get what they came for — as a prohibited practice. Essential cookies needed to run the site do not depend on consent.",
  },
  {
    q: "Is Google Analytics allowed under the DPDP Act?",
    a: "Yes, with consent where it processes personal data, a notice, and appropriate settings. Configure it to load only after consent, minimise data collected, set a retention period, and list the provider as a recipient.",
  },
  {
    q: "Are IP addresses personal data in India?",
    a: "They can be. Personal data is any data about an individual who is identifiable by or in relation to that data. An IP address linked to an account, a device ID or other data that identifies someone is personal data; an IP address that cannot be linked to anyone may not be.",
  },
  {
    q: "How often should we ask again after a visitor rejects cookies?",
    a: "Not on every page or every visit. The dark patterns guidelines prohibit nagging — repeated requests the user has not permitted. A common practice is to remember the choice for six to twelve months and ask again only if purposes change.",
  },
  {
    q: "Does a mobile app need a cookie banner?",
    a: "Apps do not use cookies in the same way, but SDKs for analytics, attribution and ads collect device identifiers and usage data. The same consent rules apply, usually through an in-app consent screen on first launch.",
  },
  {
    q: "Do we need consent for server-side tracking?",
    a: "Yes, if it processes personal data for non-essential purposes. Moving a tag to the server changes where processing happens, not whether it is processing.",
  },
  {
    q: "What records of cookie consent should we keep?",
    a: "For each choice: a pseudonymous ID, the time, the banner and notice version, the categories accepted or rejected, and the channel. Section 6(10) puts the burden of proving consent on the Data Fiduciary.",
  },
  {
    q: "Are ad platforms our Data Processors?",
    a: "Often not entirely. Analytics and ad platforms frequently use data for their own purposes as well, which makes them separate Data Fiduciaries for that part. List them as recipients and check their terms.",
  },
  {
    q: "Do we need a separate cookie policy?",
    a: "Not necessarily. A cookies section in your privacy policy, with a table of categories, providers, purposes and durations, works. What matters is that the information is accurate and reachable from the banner.",
  },
  {
    q: "What about cookies on a site used by children?",
    a: "If users may be under 18, section 9(3) bans tracking, behavioural monitoring and targeted advertising directed at children, whatever the banner says. Age-gate before loading any trackers, and keep advertising trackers off children's experiences.",
  },
  {
    q: "When do these rules start applying?",
    a: "The consent and notice provisions of the DPDP Act apply from May 2027, 18 months after the first phase began on 13 November 2025. The dark patterns guidelines have applied since 30 November 2023.",
  },
  {
    q: "Can we rely on legitimate interests for analytics, as in Europe?",
    a: "No. The DPDP Act has no legitimate-interests ground. Processing needs consent under section 6 or must fit one of the closed list of legitimate uses in section 7, none of which covers a business's own analytics or advertising.",
  },
  {
    q: "Is a pixel that sends health page URLs to an ad platform a data breach?",
    a: "It can be. Section 2(u) defines a personal data breach to include unauthorised processing and accidental disclosure or sharing of personal data. If it qualifies, section 8(6) and Rule 7 require intimation to the Board and affected persons, with a detailed report to the Board within 72 hours.",
  },
  {
    q: "What is the maximum penalty for invalid cookie consent?",
    a: "Breaches not specifically listed in the Schedule — including invalid consent or a deficient notice — carry a penalty of up to ₹50 crore. Failing to take reasonable security safeguards can attract up to ₹250 crore, and breaches of the children's obligations up to ₹200 crore.",
  },
  {
    q: "Does a consent choice on our main site apply to our subdomains and app?",
    a: "Only if you make it so and tell people. Either show the banner on each domain and app, or share the choice through your consent tool and say in the banner which sites it covers.",
  },
  {
    q: "Is our consent management platform vendor responsible if the banner is non-compliant?",
    a: "No. Section 8(1) keeps the Data Fiduciary responsible for compliance, including for processing done through processors and tools. Check the configuration yourself.",
  },
  {
    q: "Do we need consent for A/B testing and personalisation?",
    a: "Usually yes, where they use identifiers or browsing history. They serve the business's purposes, not the purpose the visitor came for, so they rarely fit section 7(a). A feature the visitor explicitly switches on in their account — such as a saved list of recently viewed items — is a different case.",
  },
  {
    q: "Is a consent management platform the same as a Consent Manager?",
    a: "No. A consent management platform is software a business uses for its own banner and records. A Consent Manager is a person registered with the Data Protection Board under section 2(g) and Rule 4, who lets individuals give, manage, review and withdraw consent across Data Fiduciaries through an interoperable platform.",
  },
  {
    q: "How often should we scan our site for new trackers?",
    a: "At least monthly and after every release or campaign launch. New tags are often added by marketing teams, agencies or plugins without engineering review, so a scan is the only reliable way to keep the inventory and cookie policy accurate.",
  },
];

const PART_1 = `
<p class="lg-lead">India has no cookie law. But Indian websites and apps that run analytics, advertising pixels, session recording or attribution SDKs are processing personal data — and the DPDP Act's consent standard is one of the strictest anywhere. This guide explains when you need a cookie banner, how to design one that meets sections 5 and 6, what the 2023 dark patterns guidelines add, how to implement it technically, and how to handle apps, children, EU visitors and ad platforms.</p>

<nav class="lg-source-note" aria-label="In this guide"><strong>In this guide:</strong> why cookies fall under the DPDP Act · what counts as a tracker · categories and grounds · notice requirements for banners · banner design specification · wording you can adapt · consent records · withdrawal · the 13 dark patterns and banners · children · EU visitors · apps and SDKs · technical implementation · server-side tagging · ad platforms as recipients · analytics with less data · data transfers and retention · no legitimate interests · common tracking uses · tracker leaks as breaches · penalties · vendor due diligence · who does what · multiple domains · measuring consent · myths · cookie policy outline · sector notes · a worked audit · sample cookie table · 60-day plan · FAQs</nav>

<h2 id="why">Why cookies fall under the DPDP Act</h2>
<p>The DPDP Act applies to digital personal data — data about an individual who is identifiable by or in relation to that data (section 2(t)).${cite(1)} Cookie IDs, advertising IDs, device fingerprints and IP addresses tied to a user's account or behaviour can identify a person, especially when combined. Setting and reading them, and sending the results to analytics or ad platforms, is "processing" under section 2(x): collection, recording, storage, use, sharing and so on.</p>
<p>There is no separate cookie provision in the Act or the DPDP Rules, 2025, and no ePrivacy-style rule as in the EU.${cite(1, 2)} So the test is simply the DPDP Act's own: is there a lawful ground — consent, or a section 7 legitimate use — for each purpose?</p>
${callout("info", "Identifiable \"by or in relation to\" the data", "<p>The definition is broad. A random analytics ID on its own may not identify anyone, but once it is linked to a logged-in account, an email address, an order or a combination of device signals, the data is about an identifiable individual. Most commercial tracking is designed to make that link.</p>")}

<h2 id="trackers">What counts as a tracker</h2>
<p>"Cookies" is shorthand. The same analysis applies to every technology that stores or reads information on a device, or identifies a device or person across visits:</p>
${table(
  ["Technology", "What it does", "Typical use"],
  [
    ["First-party cookies", "Small files set by your own domain", "Login sessions, cart, preferences, first-party analytics"],
    ["Third-party cookies", "Set by another domain loaded on your page", "Advertising, cross-site tracking"],
    ["Local and session storage", "Browser storage used like cookies", "App state, analytics IDs"],
    ["Pixels and tags", "Tiny requests that report events to a third party", "Conversion tracking, retargeting"],
    ["SDKs in mobile apps", "Code libraries that collect device and usage data", "Analytics, crash reports, attribution, ads"],
    ["Device fingerprinting", "Combining device signals to recognise a device", "Fraud prevention, tracking without cookies"],
    ["Server-side tagging", "Sending events from your server to third parties", "Analytics and ads with fewer browser scripts"],
    ["Embedded content", "Videos, maps, chat widgets, social buttons", "Often sets the provider's own trackers"],
  ],
  "Trackers covered by the same rules"
)}

<h2 id="categories">Which trackers need consent</h2>
${table(
  ["Category", "Examples", "Consent needed?"],
  [
    ["Strictly necessary", "Login session, shopping cart, load balancing, security tokens, remembering the cookie choice itself", "Generally no — they deliver the service the visitor asked for; disclose them in the notice"],
    ["Preferences", "Language, region, display settings", "Usually low risk; disclose, and ask if they track across sessions for other purposes"],
    ["Analytics", "Web and product analytics, heatmaps, session recording", "Yes, where they process personal data"],
    ["Advertising and retargeting", "Ad pixels, programmatic ad tags", "Yes — and data is often shared with third parties"],
    ["Third-party embeds", "Video players, chat widgets, social plugins that set their own trackers", "Yes, for their tracking functions"],
    ["Fraud prevention", "Bot detection, device signals at checkout", "Can often rely on section 7(a) as part of completing the transaction the person asked for — document the reasoning"],
  ],
  "Cookie categories and the DPDP Act (practical view)"
)}
<p class="lg-source-note">No regulator guidance on cookies has been issued under the DPDP Act yet. The classification above applies the section 6 and section 7 tests to common practice.</p>

<h3 id="necessary">Why "strictly necessary" usually needs no consent</h3>
<p>Section 7(a) allows processing for the specified purpose for which a person voluntarily provided their data, unless they object.${cite(1)} When a visitor logs in or adds items to a cart, the session cookie that keeps them logged in or holds the cart serves exactly the purpose they asked for. Disclose these cookies in your notice, keep them to what the function needs, and do not reuse their data for analytics or ads.</p>
<h3 id="analytics">Why analytics usually needs consent</h3>
<p>Analytics serves the business's purpose — understanding and improving the site — not the purpose the visitor came for. It rarely fits section 7(a). Unless the data is truly anonymous (no persistent identifiers, no linking to accounts, aggregate reporting only), treat analytics as consent-based.</p>
<h3 id="ads">Why advertising always needs consent</h3>
<p>Advertising and retargeting share data about the visitor's behaviour with ad platforms, which use it to build profiles and target the person elsewhere. That is a separate purpose, involves other Data Fiduciaries, and is exactly what section 6 consent is for.</p>

<h2 id="notice">What the banner's notice must say</h2>
<p>Section 5 requires a notice with or before every consent request, telling the person the personal data and the purpose, how to withdraw consent and use rights, and how to complain to the Board.${cite(1)} Rule 3 adds that the notice must be understandable on its own, give an itemised description of the data and the specified purposes, and provide the link and means to withdraw consent, exercise rights and complain.${cite(2)} Applied to a cookie banner, that means:</p>
<ul>
  <li><strong>First layer</strong> (the banner itself): a short explanation of what you would like to do, the main categories, and clear buttons.</li>
  <li><strong>Second layer</strong> (settings panel): each category with what is collected, why, which providers receive it, how long it lasts — in a form people can understand without leaving the panel.</li>
  <li><strong>Links</strong>: the full privacy or cookie policy, how to change choices later, how to make a rights request, and how to complain to the Board.</li>
  <li><strong>Language</strong>: English and the main Eighth Schedule languages of your audience, since section 5(3) lets the visitor choose.</li>
</ul>
`;

const body = PART_1 + COOKIE_PART_2 + COOKIE_PART_3 + COOKIE_PART_5 + COOKIE_PART_4;
const content = body + faqSection(faqs) + sourcesSection(sources);

export const cookieConsent: InsightUpdate = {
  excerpt:
    "A complete guide to cookies and trackers under India's DPDP Act: which need consent, banner design and wording, the 13 dark patterns, consent records, apps and SDKs, technical implementation, ad platforms, sector notes and a 60-day plan.",
  content,
  readTime: readTimeOf(content),
  updated: "1 Dec 2026",
  faqs,
  sources,
};
