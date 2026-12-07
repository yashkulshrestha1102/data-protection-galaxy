// data/guide-content/ccpa-cpra-overview-part2.ts
// Part 2: the enforcement record so far and the lessons it teaches.
// Source numbers follow the main file (1 CCPA statute · 2 CPI thresholds · 3 2025 regulations announcement · 4 CPPA regulations · 5 California AG · 6 DPDP Act · 7 US states 2026 · 8 Honda and Todd Snyder · 9 Tractor Supply · 10 Healthline · 11 General Motors · 12 DROP processing · 13 DROP update · 14 AB 566).
import { cite, callout, table } from "./html";

export const CCPA_PART_2 = `
<h2 id="enforcement-record">The enforcement record so far</h2>
<p>California's two enforcers — the Attorney General and the California Privacy Protection Agency, which now also uses the name CalPrivacy — have built a clear pattern of cases. The table lists publicly announced actions verified for this guide.</p>
${table(
  ["Year", "Business", "Enforcer", "Amount", "Main issues"],
  [
    ["2022", "Sephora", "Attorney General", "US$1.2 million", "Advertising trackers treated as a sale without opt-out; Global Privacy Control not honoured"],
    ["2025 (March)", "American Honda Motor Co.", "CPPA", "US$632,500", "Excessive information demanded for opt-outs; agent verification; asymmetric cookie banner; GPC not applied to known users; missing ad-tech contracts"],
    ["2025 (May)", "Todd Snyder", "CPPA", "US$345,178", "Cookie banner failure for 40 days; GPC not honoured; photo ID demanded for all requests; no oversight of privacy tools"],
    ["2025 (July)", "Healthline Media", "Attorney General", "US$1.55 million", "Sharing after opt-outs, including GPC; health-related article titles used for ad targeting; unverified partner contracts; misleading consent banner"],
    ["2025 (September)", "Tractor Supply", "CPPA", "US$1.35 million", "Inadequate privacy policy and notices to consumers and job applicants; broken opt-outs including GPC; missing contracts"],
    ["2026 (May)", "General Motors", "Attorney General with CPPA and district attorneys", "US$12.75 million", "Sale of drivers' geolocation and driving data to data brokers without consent; retention beyond need"],
  ],
  "Selected CCPA enforcement actions"
)}
<p class="lg-source-note">From regulator announcements and legal analyses.${cite(5, 8, 9, 10, 11)} The General Motors settlement was reported as the largest CCPA penalty to date.${cite(11)}</p>

<h2 id="enforcement-lessons">Lessons from the cases</h2>
${table(
  ["Lesson", "What went wrong", "What to do"],
  [
    ["Honour browser signals", "GPC ignored, or applied only to the browser and not the known account", "Treat a GPC signal as an opt-out and apply it to the logged-in account"],
    ["Make choices symmetrical", "One click to accept, several steps to refuse", "Equal prominence and effort for accept and reject"],
    ["Do not over-verify opt-outs", "Demanding addresses or photo ID for opt-out and limit requests", "No identity verification for opt-out or limit requests; collect only what is needed"],
    ["Have the contracts", "Data given to ad-tech partners without CCPA terms", "Inventory every recipient; put service provider, contractor or third-party terms in place"],
    ["Monitor your tools", "A broken banner went unnoticed for weeks", "Regular scans of websites and apps; alerts for consent tool failures"],
    ["Remember employees and applicants", "No notices to job applicants", "Notices at collection for applicants and staff in California"],
    ["Watch sensitive inferences", "Health-related content used for ad targeting", "Limit use of data that reveals health or other sensitive traits"],
    ["Minimise and do not sell without consent", "Vehicle data sold to brokers", "Purpose limitation, retention limits and clear consent for any sale"],
  ],
  "Enforcement lessons"
)}
<p class="lg-source-note">Drawn from the actions above.${cite(8, 9, 10, 11)}</p>
${callout("info", "Fines grow from small failures", `<p>Most cases did not involve hacking or dramatic misuse. They involved cookie banners, opt-out forms and missing contracts — operational details that an Indian engineering or marketing team can fix quickly once they know where to look.${cite(8, 9)}</p>`)}

<h3>Remedies beyond fines</h3>
<p>Settlements also impose ongoing duties. Tractor Supply must scan its digital properties quarterly, update opt-out handling, amend third-party contracts and have a senior officer or director certify compliance annually for four years.${cite(9)} General Motors agreed to a five-year halt on selling driving data to consumer reporting agencies and to delete retained driving data within set periods.${cite(11)} Healthline accepted a novel restriction on sharing article titles that suggest a reader has a diagnosed medical condition.${cite(10)}</p>
`;
