// data/guide-content/dpdpa-2023-complete-guide.ts
// Extras for the flagship guide. Its main text lives in data/guides.ts and is
// updated; the FAQs below mirror the guide's own FAQ section word for word so
// they can be used for FAQPage structured data.
import type { GuideContent } from "./types";
import { SRC } from "./sources";

export const dpdpaCompleteGuideExtras: Pick<GuideContent, "metaDescription" | "sources" | "faqs" | "relatedLinks"> = {
  metaDescription:
    "Complete guide to India's DPDP Act 2023 and DPDP Rules 2025: consent, rights, duties, children, SDFs, breaches, transfers, penalties and timelines.",
  sources: [
    SRC.dpdpAct,
    SRC.dpdpRules,
    {
      title: "Explanatory Note to the Digital Personal Data Protection Rules, 2025",
      publisher: "Ministry of Electronics and Information Technology (MeitY), Government of India",
      url: "https://www.meity.gov.in/explanatory-note-digital-personal-data-protection-rules-2025",
    },
    SRC.dpdpRulesPib,
  ],
  faqs: [
    {
      q: "Is the DPDPA only applicable to Indian companies?",
      a: "No. Applicability depends on the statutory scope and the nature of processing, including certain processing outside India connected with offering goods or services to Data Principals in India.",
    },
    {
      q: "Is consent required for every processing activity?",
      a: "No. The Act provides for consent as well as specified legitimate uses. The applicable ground should be identified for each processing activity based on the facts and statutory requirements.",
    },
    {
      q: "Does having a privacy policy mean an organisation is DPDP compliant?",
      a: "No. A privacy policy is only one component of a broader compliance programme. Organisations also need appropriate governance, security, rights handling, vendor controls, data lifecycle management and operational evidence.",
    },
    {
      q: "Does DPDP prohibit cross-border data transfers?",
      a: "The Act does not establish a blanket prohibition on international transfers. Organisations must monitor the applicable framework and any restrictions notified by the Central Government.",
    },
    {
      q: "Is every organisation a Significant Data Fiduciary?",
      a: "No. Significant Data Fiduciary status is a specific statutory classification and depends on the criteria and notification framework under the Act.",
    },
    {
      q: "Can DPDP compliance be automated?",
      a: "Technology can significantly improve compliance operations by automating data discovery, consent records, rights requests, retention workflows, vendor tracking, risk assessments and evidence collection. However, automation does not replace legal interpretation, governance or accountability.",
    },
    {
      q: "When do most DPDPA obligations apply?",
      a: "From 13 May 2027, eighteen months after the DPDP Rules were notified on 13 November 2025. Consent Manager registration began on 13 November 2026, and the Board provisions have been in force since 13 November 2025.",
    },
    {
      q: "Is there a legitimate interests ground under the DPDPA?",
      a: "No. Processing must rely on consent or one of the legitimate uses listed in section 7, such as data voluntarily provided for a specified purpose, employment purposes, legal obligations to disclose to the State, medical emergencies and disasters.",
    },
    {
      q: "Who is a child under the DPDPA?",
      a: "An individual who has not completed eighteen years of age. Processing a child's data needs verifiable consent of a parent or lawful guardian, and tracking, behavioural monitoring and targeted advertising directed at children are prohibited, subject to limited exemptions.",
    },
    {
      q: "What is the maximum penalty under the DPDPA?",
      a: "Up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach. Other maximums include ₹200 crore for breach notification failures and children's obligations, ₹150 crore for SDF obligations and ₹50 crore for other breaches.",
    },
    {
      q: "Must every data breach be reported?",
      a: "Yes. Every personal data breach must be intimated to the Data Protection Board and to each affected Data Principal without delay, with a detailed report to the Board within 72 hours, under section 8(6) and Rule 7.",
    },
    {
      q: "Does the DPDPA apply to paper records?",
      a: "Only once they are digitised. The Act covers personal data collected in digital form and data collected offline that is subsequently digitised.",
    },
    {
      q: "What happened to the IT Act's SPDI Rules?",
      a: "Section 44(2) of the DPDPA omits section 43A of the IT Act and the related rule-making power, so the SPDI Rules fall away when that provision takes effect with the main provisions.",
    },
    {
      q: "Has the Data Protection Board started working?",
      a: "It was established on 13 November 2025 and its portal went live on 13 November 2026 for Consent Manager registration. Its Chairperson and Members had not been appointed as of late November 2026, and its main functions concerning Data Fiduciaries start on 13 May 2027.",
    },
    {
      q: "Does the DPDPA treat health or financial data as sensitive?",
      a: "No. Unlike the old SPDI Rules and laws such as the GDPR, the DPDPA has no separate category of sensitive personal data. All personal data is protected alike, with additional rules for children and persons with disabilities who have a lawful guardian. The higher harm from breaches of such data still shapes what counts as reasonable security.",
    },
    {
      q: "Can personal data be transferred outside India?",
      a: "Yes. Section 16 allows transfers except to countries or territories that the Central Government restricts by notification. Sector rules, such as those on payment data, may still require data to stay in India, and Significant Data Fiduciaries may face additional localisation measures for specified data.",
    },
    {
      q: "What is a Consent Manager?",
      a: "A company registered with the Data Protection Board that offers a platform through which individuals can give, manage, review and withdraw consent across Data Fiduciaries. Registration opened on 13 November 2026; using a Consent Manager is optional for individuals.",
    },
    {
      q: "Where can I read the official text of the Act and Rules?",
      a: "MeitY publishes the DPDP Act, 2023, the DPDP Rules, 2025 and the explanatory note on its website; links are in the Official References section of this guide. The Removal of Difficulties Order, 2026 is published in the Gazette as S.O. 5458(E).",
    },
  ],
  relatedLinks: [
    { title: "Key provisions of the DPDP Act", href: "/provisions", description: "Chapter-wise overview of the Act." },
    { title: "Obligations of Data Fiduciaries", href: "/obligations", description: "Every duty in one place." },
    { title: "Penalties under the DPDPA", href: "/penalties", description: "The Schedule of penalties, up to ₹250 crore." },
    { title: "GDPR vs DPDPA", href: "/resources/guides/gdpr-vs-dpdpa", description: "How India's law differs from the EU's." },
  ],
};
