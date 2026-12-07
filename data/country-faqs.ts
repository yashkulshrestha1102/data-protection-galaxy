// data/country-faqs.ts

import { countries } from './countries';

export interface CountryFAQ {
  q: string;
  a: string;
}

// =========================================================
// CUSTOM COUNTRY FAQs (Country-Specific, E-E-A-T Optimized)
// =========================================================
const specialCountryFaqs: Record<string, CountryFAQ[]> = {
  // =========================================================
  // TOP COUNTRIES (Original Custom FAQs)
  // =========================================================

  // --- Top Countries ---
  'india': [
  {
    q: "What is the penalty for a data breach under India's DPDP Act 2023?",
    a: "The Schedule to the DPDP Act sets maximum penalties: up to ₹250 crore for failing to take reasonable security safeguards to prevent a personal data breach, and up to ₹200 crore for failing to intimate a breach to the Data Protection Board and affected individuals. The Board decides the amount after an inquiry, considering the factors in section 33(2). These obligations apply from 13 May 2027."
  },
  {
    q: "Does India's DPDP Act require data localisation?",
    a: "No. The DPDP Act allows transfers outside India except to countries the Central Government restricts by notification (section 16); none had been notified as of December 2026. Stricter sector rules still apply, such as RBI's requirement that payment system data be stored only in India."
  },
  {
    q: "Is a Data Protection Officer (DPO) mandatory in India?",
    a: "A DPO based in India is mandatory only for Significant Data Fiduciaries notified by the Central Government under section 10. Other Data Fiduciaries must publish the business contact information of a person who can answer questions about processing (section 8(9))."
  },
  {
    q: "Who is the regulatory authority in India for data protection?",
    a: "The Data Protection Board of India, established with effect from 13 November 2025, inquires into breaches and imposes penalties; appeals go to the Telecom Disputes Settlement and Appellate Tribunal. Its Chairperson and Members had not been appointed as of late 2026."
  }
  ],
  'eu': [
  {
    q: "What is the maximum fine under the GDPR?",
    a: "Up to €20 million or 4% of total worldwide annual turnover, whichever is higher, for the most serious infringements, and up to €10 million or 2% for others (Article 83). National supervisory authorities impose fines."
  },
  {
    q: "When must a personal data breach be notified under the GDPR?",
    a: "Controllers must notify the competent supervisory authority without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk to individuals (Article 33). Affected individuals must be told without undue delay if the risk is high (Article 34)."
  },
  {
    q: "Is a DPO mandatory under the GDPR?",
    a: "A DPO is mandatory for public authorities and for organisations whose core activities involve large-scale regular and systematic monitoring of individuals, or large-scale processing of special categories or criminal-offence data (Article 37). Member State law can require more."
  },
  {
    q: "Who enforces the GDPR, and is it being changed?",
    a: "National supervisory authorities enforce the GDPR, coordinated through the European Data Protection Board and the one-stop-shop mechanism. In November 2025 the Commission proposed targeted GDPR amendments as part of the Digital Omnibus; these were still being negotiated by Parliament and Council in 2026 and are not yet law."
  }
  ],
  'usa': [
  {
    q: "Does the US have a federal data protection law?",
    a: "No. There is no comprehensive federal privacy law. Federal rules are sectoral — for example HIPAA (health), GLBA (financial institutions), COPPA (children under 13) and FCRA (consumer reports) — and the Federal Trade Commission acts against unfair or deceptive practices under the FTC Act."
  },
  {
    q: "How many US states have comprehensive privacy laws?",
    a: "As of late 2026, 24 states had enacted comprehensive consumer privacy laws, including four enacted in 2026 (Alabama, Louisiana, Oklahoma and Vermont); about 20 were in effect, with the newest taking effect in 2027 and 2028. They share a broadly similar model of consumer rights and opt-outs, with differing thresholds."
  },
  {
    q: "What are the penalties under California's CCPA?",
    a: "The California Privacy Protection Agency and the Attorney General can impose administrative fines or civil penalties per violation; the amounts — originally US$2,500, or US$7,500 for intentional violations or those involving minors — are adjusted for inflation every two years. Consumers also have a private right of action for certain data breaches."
  },
  {
    q: "Must US companies notify data breaches?",
    a: "Yes. All 50 states have data breach notification laws, which differ in definitions, deadlines and regulator notice requirements. Sector rules, such as the HIPAA Breach Notification Rule and SEC cybersecurity disclosure rules for listed companies, may also apply."
  }
  ],
  'uk': [
  {
    q: "What is the maximum penalty under UK data protection law?",
    a: "The maximum fine under the UK GDPR and Data Protection Act 2018 is £17.5 million or 4% of total worldwide annual turnover, whichever is higher. The Data (Use and Access) Act 2025 raised fines under the Privacy and Electronic Communications Regulations to the same level."
  },
  {
    q: "What changed with the Data (Use and Access) Act 2025?",
    a: "The Act received Royal Assent on 19 June 2025, and most of its data protection changes commenced on 5 February 2026. They include recognised legitimate interests, revised rules on automated decision-making, a new 'data protection test' for international transfers and higher PECR fines."
  },
  {
    q: "How do international transfers work from the UK?",
    a: "Transfers are allowed to countries covered by UK adequacy regulations ('data bridges') or with appropriate safeguards such as the International Data Transfer Agreement or the UK Addendum to the EU SCCs. Under the DUAA test, protection abroad must not be 'materially lower' than in the UK."
  },
  {
    q: "Who regulates data protection in the UK?",
    a: "The Information Commissioner's Office (ICO). The DUAA provides for the ICO to be restructured as a corporate body, the Information Commission."
  }
  ],
  'algeria': [
  {
    q: "What is Algeria's data protection law?",
    a: "Law No. 18-07 of 10 June 2018 on the protection of natural persons in the processing of personal data, substantially amended by Law No. 25-11 of 24 July 2025, which added concepts such as profiling, pseudonymisation and personal data breach."
  },
  {
    q: "Who is the regulator in Algeria?",
    a: "The National Authority for the Protection of Personal Data (ANPDP), an independent administrative authority operational since August 2023, which receives declarations and authorisation requests and carries out inspections."
  },
  {
    q: "What formalities apply in Algeria?",
    a: "Most processing requires prior declaration to, or authorisation from, the ANPDP, and processing generally requires the data subject's express consent unless an exception applies. Transfers abroad are restricted and may require authorisation."
  }
  ],
  'madagascar': [
  {
    q: "What is Madagascar's data protection law?",
    a: "Law No. 2014-038 on the protection of personal data, enacted in January 2015, requires prior declaration or authorisation for most processing and gives individuals rights of access, rectification and objection."
  },
  {
    q: "Who enforces it?",
    a: "The Commission Malagasy de l'Informatique et des Libertés (CMIL), which became operational in December 2023 and can issue warnings, compliance notices and financial sanctions."
  },
  {
    q: "Is breach notification required in Madagascar?",
    a: "The law does not set a general obligation to notify the CMIL or affected individuals of data breaches, though controllers must secure personal data."
  }
  ],
  'serbia': [
  {
    q: "What is Serbia's data protection law?",
    a: "The Law on Personal Data Protection, adopted in November 2018 and applicable since 21 August 2019, closely follows the GDPR."
  },
  {
    q: "Who is the regulator in Serbia?",
    a: "The Commissioner for Information of Public Importance and Personal Data Protection, which has investigative and corrective powers."
  },
  {
    q: "How does Serbia regulate cross-border transfers?",
    a: "Transfers to countries on Serbia's adequacy list are allowed without authorisation; other transfers need appropriate safeguards such as standard contractual clauses adopted by the Commissioner, or a specific derogation."
  }
  ],
  'armenia': [
    {
      q: "What is Armenia's data protection law?",
      a: "Armenia's Law on Protection of Personal Data (HO-49-N) was adopted on 18 May 2015 and has applied since 1 July 2015. It is supervised by the Personal Data Protection Agency of the Ministry of Justice."
    },
    {
      q: "Does Armenia require data localisation?",
      a: "No general localisation rule applies. Cross-border transfers are allowed to countries that ensure an adequate level of protection, such as parties to Convention 108 or countries listed by the Agency; otherwise transfers generally need the Agency's permission or another legal basis."
    },
    {
      q: "Does Armenia require a Data Protection Officer?",
      a: "The 2015 law does not impose a general DPO requirement. Processors must take technical and organisational measures to protect data and may have notification obligations to the Agency."
    }
  ],
  'rwanda': [
  {
    q: "What is Rwanda's data protection law?",
    a: "Law No. 058/2021 of 13 October 2021 on the protection of personal data and privacy, in force since 15 October 2021, with a two-year transition that ended in October 2023. The National Cyber Security Authority (NCSA) is the supervisory authority."
  },
  {
    q: "Must controllers register in Rwanda?",
    a: "Yes. Data controllers and processors must register with the NCSA before processing personal data."
  },
  {
    q: "What are Rwanda's breach notification rules?",
    a: "Controllers must notify the NCSA within 48 hours of becoming aware of a breach, and inform affected data subjects where the breach is likely to result in high risk."
  },
  {
    q: "Can personal data be stored or transferred outside Rwanda?",
    a: "Storage outside Rwanda is allowed only with a valid registration certificate authorising it from the NCSA, and transfers abroad require a legal basis such as authorisation, adequate safeguards or consent."
  }
  ],
  'uzbekistan': [
    {
      q: "Does Uzbekistan require data localisation?",
      a: "Yes. Since 2021, Article 27-1 of the Law on Personal Data (No. ZRU-547 of 2 July 2019) requires owners and operators to collect, systematise and store personal data of Uzbek citizens using technical means physically located in Uzbekistan and registered in the State Register of Personal Databases."
    },
    {
      q: "What registration duties apply in Uzbekistan?",
      a: "Personal databases must be registered in the State Register of Personal Databases maintained by the authorised state body."
    },
    {
      q: "Does Uzbekistan require a Data Protection Officer?",
      a: "The law requires owners and operators to designate a structural unit or responsible person for organising personal data processing and protection. Check current implementing acts for details."
    }
  ],
  'kyrgyzstan': [
    {
      q: "What is Kyrgyzstan's data protection law?",
      a: "Kyrgyzstan's Law No. 58 on Personal Information of 14 April 2008 regulates personal data, with a State Agency for Personal Data Protection established in 2021. Enforcement practice has been limited, and a broader digital legislation reform is in progress."
    },
    {
      q: "Does Kyrgyzstan require a Data Protection Officer?",
      a: "The 2008 law does not impose a general DPO requirement; holders of personal data arrays must register and protect the data they hold."
    },
    {
      q: "How does Kyrgyzstan handle cross-border transfers?",
      a: "Transfers are permitted where the receiving country ensures an adequate level of protection, and otherwise only under the conditions set out in the law, such as the data subject's consent."
    }
  ],
  'north-macedonia': [
  {
    q: "Is North Macedonia's data protection law aligned with the GDPR?",
    a: "Yes. The Law on Personal Data Protection (Official Gazette No. 42/2020), in force since 24 February 2020 and later amended, is closely harmonised with the GDPR. The Personal Data Protection Agency (AZLP) supervises it."
  },
  {
    q: "What are the breach notification requirements in North Macedonia?",
    a: "Controllers must notify the Agency of a breach without undue delay and, where feasible, within 72 hours, and inform affected individuals where the risk is high."
  },
  {
    q: "Does North Macedonia require a Data Protection Officer?",
    a: "Yes, in GDPR-style cases: public bodies and organisations whose core activities involve large-scale monitoring or large-scale processing of special categories of data."
  }
  ],
  'costa-rica': [
  {
    q: "What is Costa Rica's data protection law?",
    a: "Law No. 8968 of 2011 on the Protection of the Person Against the Processing of Personal Data, enforced by the Agency for the Protection of Inhabitants' Data (PRODHAB). Reform bills inspired by the GDPR are under consideration."
  },
  {
    q: "Must databases be registered in Costa Rica?",
    a: "Databases used for distribution, dissemination or commercialisation of personal data must be registered with PRODHAB."
  },
  {
    q: "How does Costa Rica regulate transfers?",
    a: "Transfers of personal data generally require the data subject's consent, and PRODHAB can sanction unlawful transfers. Check PRODHAB guidance for specific requirements."
  }
  ],

  // =========================================================
  // ASIA COUNTRY FAQs
  // =========================================================
  'china': [
  {
    q: "What are the maximum penalties under China's PIPL?",
    a: "Under Article 66 of the Personal Information Protection Law (in force 1 November 2021), serious violations can attract fines of up to RMB 50 million or 5% of the previous year's turnover, confiscation of illegal gains, suspension of business and revocation of licences. Directly responsible individuals can be fined RMB 100,000 to RMB 1 million and barred for a period from serving as directors, senior managers or personal information protection officers. Separately, the amended Cybersecurity Law, in force from 1 January 2026, raised fines under that law, up to RMB 10 million for severe violations."
  },
  {
    q: "When must personal information be kept in China and how can it be exported?",
    a: "Article 40 requires critical information infrastructure operators and handlers processing personal information above CAC-set volumes to store it in China and pass a CAC security assessment before export. Other exporters use the CAC security assessment, the standard contract filing or certification depending on volume and sensitivity; the Provisions on Promoting and Regulating Cross-Border Data Flows, in force since 22 March 2024, exempt several common scenarios and raised the thresholds."
  },
  {
    q: "Does China require a personal information protection officer and audits?",
    a: "Handlers processing personal information above the volume set by the CAC must appoint a personal information protection officer (Article 52), and overseas handlers covered by the PIPL must appoint a representative in China (Article 53). Handlers must conduct regular compliance audits (Article 54); the CAC's Measures for Personal Information Protection Compliance Audits took effect on 1 May 2025. Impact assessments are required before high-risk processing (Article 55)."
  },
  {
    q: "How does PIPL treat sensitive personal information?",
    a: "Sensitive personal information includes biometrics, religious beliefs, specific identities, medical health, financial accounts, location tracking and all personal information of minors under 14 (Article 28). It may be processed only for a specific purpose with sufficient necessity and strict protective measures, generally with separate consent (Article 29), and processing of under-14s' data requires parental consent (Article 31)."
  }
],
  'japan': [
  {
    q: "When must a data breach be reported under Japan's APPI?",
    a: "Since 1 April 2022, businesses must report to the Personal Information Protection Commission and notify affected individuals where a leak involves special care-required personal information, may cause financial damage, may have been caused for a wrongful purpose (such as unauthorised access), or affects more than 1,000 individuals. A preliminary report is due promptly and a final report within 30 days (60 days where a wrongful purpose is involved)."
  },
  {
    q: "What penalties apply under the APPI?",
    a: "Violating a PPC order can lead to up to one year's imprisonment or a fine of up to JPY 1 million for individuals, and a fine of up to JPY 100 million for corporations. Providing or stealthily using a personal information database for illegal gain is also a criminal offence, with corporate fines of up to JPY 100 million. The PPC can also issue guidance, recommendations and orders."
  },
  {
    q: "Does Japan require a Data Protection Officer?",
    a: "No. The APPI does not require a DPO. Businesses must take necessary and appropriate security control measures — organisational, personnel, physical and technical — supervise employees and contractors, and make certain information, including how to make requests and complaints, available to individuals."
  },
  {
    q: "How are cross-border transfers regulated in Japan?",
    a: "Providing personal data to a third party in a foreign country requires the individual's prior consent, given after being informed about the destination country's data protection system, unless the country is recognised by the PPC as having an equivalent system (the EU/EEA and the UK) or the recipient has a system meeting PPC standards, for example through contractual arrangements or APEC CBPR certification."
  }
],
  'south-korea': [
  {
    q: "What fines can the PIPC impose under Korea's PIPA?",
    a: "Since the 2023 amendments, the Personal Information Protection Commission can impose penalty surcharges of up to 3% of total revenue, excluding revenue unrelated to the violation. Amendments passed on 12 February 2026 and promulgated on 10 March 2026, taking effect mainly on 11 September 2026, allow surcharges of up to 10% of total revenue for repeated or serious violations, including major breaches."
  },
  {
    q: "Must every organisation appoint a Chief Privacy Officer in Korea?",
    a: "Yes. Every personal information controller must designate a chief privacy officer responsible for personal information processing (Article 31). Larger controllers must meet qualification and independence requirements set by the Enforcement Decree, and the 2026 amendments strengthen accountability at the level of senior management."
  },
  {
    q: "What are Korea's breach notification rules?",
    a: "Controllers must notify affected data subjects and report to the PIPC or the Korea Internet & Security Agency within 72 hours of becoming aware of a breach where it involves 1,000 or more data subjects, sensitive or unique identification information, or unauthorised external access such as hacking. Notification to data subjects is required regardless of the number affected."
  },
  {
    q: "How does PIPA treat pseudonymised data and AI?",
    a: "Since August 2020, pseudonymised information may be processed without consent for statistics, scientific research and public-interest archiving, subject to safeguards, and datasets can be combined through designated specialist agencies. A further amendment with special provisions on using personal information for AI development was passed on 20 August 2026 and is expected to take effect six months after promulgation."
  }
],
  'singapore': [
  {
    q: "What is the maximum financial penalty under Singapore's PDPA?",
    a: "Since 1 October 2022, the PDPC can impose financial penalties of up to 10% of an organisation's annual turnover in Singapore where that turnover exceeds SGD 10 million, or SGD 1 million in any other case."
  },
  {
    q: "When must a data breach be notified in Singapore?",
    a: "Since 1 February 2021, an organisation must notify the PDPC within 3 calendar days of assessing that a breach is notifiable — that is, it results or is likely to result in significant harm to affected individuals, or affects 500 or more individuals. Affected individuals must be notified on or after notifying the PDPC where significant harm is likely, unless an exception applies."
  },
  {
    q: "Is a Data Protection Officer mandatory in Singapore?",
    a: "Yes. Every organisation must designate at least one individual responsible for ensuring compliance with the PDPA (section 11(3)) and make that person's business contact information available to the public."
  },
  {
    q: "How does Singapore regulate cross-border transfers?",
    a: "Under the Transfer Limitation Obligation, an organisation may transfer personal data outside Singapore only if it ensures the recipient is bound by legally enforceable obligations providing a standard of protection comparable to the PDPA — for example through law, contract, binding corporate rules or recognised certifications such as APEC CBPR. The PDPC has issued guidance on using the ASEAN Model Contractual Clauses."
  }
],
  'malaysia': [
  {
    q: "What changed with Malaysia's PDPA amendments?",
    a: "The Personal Data Protection (Amendment) Act 2024 received royal assent on 9 October 2024 and came into force in three phases in 2025. From 1 April 2025 the term 'data user' became 'data controller', processors became directly subject to the security principle, biometric data became sensitive data, the whitelist regime for transfers was removed and maximum penalties rose. From 1 June 2025 DPO appointment, mandatory breach notification and data portability took effect."
  },
  {
    q: "What penalties apply under Malaysia's PDPA?",
    a: "Breach of the Personal Data Protection Principles is an offence punishable by a fine of up to RM 1 million and/or imprisonment of up to 3 years (previously RM 300,000 and 2 years). Other offences under the Act also carry criminal penalties."
  },
  {
    q: "What are Malaysia's breach notification and DPO rules?",
    a: "Since 1 June 2025, data controllers must notify the Personal Data Protection Commissioner of a notifiable personal data breach as soon as practicable and within 72 hours, and notify affected individuals within 7 days where the breach is likely to cause significant harm. Data controllers and data processors must appoint at least one DPO, following the Commissioner's guidelines issued in 2025."
  },
  {
    q: "How can personal data be transferred out of Malaysia?",
    a: "Since 1 April 2025, data controllers may transfer personal data abroad where the destination has a law substantially similar to the PDPA or ensuring an equivalent level of protection, or where other conditions apply, such as consent or contractual necessity. The previous ministerial whitelist regime no longer applies."
  }
],
  'philippines': [
  {
    q: "What penalties apply under the Philippine Data Privacy Act?",
    a: "The Data Privacy Act of 2012 (Republic Act No. 10173) provides criminal penalties for offences such as unauthorised processing, access due to negligence and improper disposal, with imprisonment of up to six years and fines of up to PHP 5 million depending on the offence and whether sensitive personal information is involved. The National Privacy Commission can also issue compliance orders and impose administrative fines under its rules."
  },
  {
    q: "Is a Data Protection Officer mandatory in the Philippines?",
    a: "Yes. The Implementing Rules and Regulations require personal information controllers and processors to designate a data protection officer accountable for compliance. Organisations meeting thresholds set by the NPC (such as 250 or more employees, or processing sensitive personal information of 1,000 or more individuals) must also register their data processing systems and DPO with the NPC."
  },
  {
    q: "What are the breach notification rules in the Philippines?",
    a: "Under NPC rules, a controller must notify the NPC and affected data subjects within 72 hours of knowledge of a breach where sensitive personal information or information that may enable identity fraud is involved, the data is reasonably believed to have been acquired by an unauthorised person, and the breach is likely to give rise to a real risk of serious harm."
  },
  {
    q: "How does the Philippines regulate cross-border transfers?",
    a: "The Act follows an accountability approach rather than adequacy. Under section 21, the personal information controller remains responsible for personal information transferred to third parties, including abroad, and must use contractual or other reasonable means to ensure a comparable level of protection."
  }
],
  'indonesia': [
  {
    q: "What is the current status of Indonesia's PDP Law?",
    a: "Law No. 27 of 2022 on Personal Data Protection was enacted on 17 October 2022 with a two-year transition that ended in October 2024. Government Regulation No. 33 of 2026, which implements the law in detail, was issued on 16 July 2026 and takes effect on 16 January 2027. The independent PDP Authority that the law requires had not been established as of mid-2026; the Ministry of Communication and Digital Affairs oversees implementation in the meantime."
  },
  {
    q: "What sanctions apply under Indonesia's PDP Law?",
    a: "The PDP Law provides administrative sanctions including written warnings, temporary suspension of processing, erasure of personal data and administrative fines of up to 2% of annual revenue. It also contains criminal offences for unlawfully obtaining, disclosing or using personal data."
  },
  {
    q: "How quickly must a breach be notified in Indonesia?",
    a: "The PDP Law requires the controller to give written notice of a personal data protection failure to the affected data subjects and the authority within 3 x 24 hours (72 hours), describing the data affected, when and how it happened, and the handling and recovery measures."
  },
  {
    q: "When is a Data Protection Officer required in Indonesia, and how do transfers work?",
    a: "A DPO is required where processing is for public services, where the controller's core activities involve large-scale, regular and systematic monitoring, or where core activities involve large-scale processing of specific (sensitive) personal data. Transfers abroad are allowed where the destination offers an equal or higher level of protection; otherwise adequate and binding safeguards are needed, and failing both, the data subject's consent."
  }
],
  'thailand': [
  {
    q: "What penalties apply under Thailand's PDPA?",
    a: "The Personal Data Protection Act B.E. 2562 (2019), fully in force since 1 June 2022, provides administrative fines of up to THB 5 million, depending on the violation. Criminal penalties apply to unlawful use or disclosure of sensitive personal data that is likely to cause damage: up to six months' imprisonment and/or THB 500,000, rising to one year and/or THB 1 million where done for unlawful gain. Courts may also award punitive damages of up to twice actual damages."
  },
  {
    q: "Is a Data Protection Officer required under Thailand's PDPA?",
    a: "Section 41 requires a DPO for public authorities designated by the PDPC, organisations whose core activities require regular and systematic monitoring of personal data on a large scale, and organisations whose core activities involve sensitive personal data. DPO contact details must be given to data subjects and the PDPC Office."
  },
  {
    q: "What are the breach notification rules in Thailand?",
    a: "Under section 37(4) and PDPC notifications, the controller must notify the PDPC Office without delay and within 72 hours of becoming aware of a breach, unless it is unlikely to risk individuals' rights and freedoms. Where there is a high risk, affected individuals must also be notified without delay, with remedial measures."
  },
  {
    q: "How does Thailand regulate cross-border transfers?",
    a: "Sections 28 and 29 allow transfers to countries with adequate protection standards as set by the PDPC, or with appropriate safeguards such as binding corporate rules or other safeguards prescribed by the PDPC, and in specified cases such as consent or contract performance. The PDPC has issued notifications setting out the transfer criteria and safeguards."
  }
],
  'vietnam': [
  {
    q: "Which law governs personal data protection in Vietnam now?",
    a: "Since 1 January 2026, the Law on Personal Data Protection (Law No. 91/2025/QH15, passed on 26 June 2025) and its implementing Decree No. 356/2025/ND-CP apply. Decree 356 replaced Decree No. 13/2023/ND-CP. The separate Law on Data has applied since 1 July 2025."
  },
  {
    q: "Who enforces Vietnam's personal data protection law?",
    a: "The Ministry of Public Security, through its Department of Cybersecurity and High-Tech Crime Prevention (A05), supervises compliance, receives impact assessment dossiers and handles violations."
  },
  {
    q: "What are the consent rules under Vietnam's PDP Law?",
    a: "Data subjects can agree or refuse, and withdraw consent; silence or no response is not consent. Consent must be clear and specific to the purpose, and controllers must inform data subjects before processing."
  },
  {
    q: "What penalties apply under Vietnam's PDP Law?",
    a: "The law sets fines of up to 10 times the revenue earned from illegally buying or selling personal data, up to 5% of the previous year's revenue for violations of cross-border transfer rules, and up to VND 3 billion for other violations, with detailed sanctions set by decree. Check the current sanctions decree before relying on specific amounts."
  }
],
  'taiwan': [
  {
    q: "Who enforces Taiwan's Personal Data Protection Act?",
    a: "Today, sector competent authorities — such as the Financial Supervisory Commission for financial institutions — enforce the PDPA. A May 2023 amendment provided for an independent Personal Data Protection Commission; its Preparatory Office was set up on 5 December 2023. Further amendments, passed on 17 October 2025 and promulgated on 11 November 2025, give the Commission full supervisory powers; their effective date is to be set by the Executive Yuan."
  },
  {
    q: "What changes do the 2025 amendments make?",
    a: "Once effective, the 2025 amendments require non-government entities to report data breaches to the Personal Data Protection Commission and notify affected individuals, keep incident records for inspection, and expand the Commission's inspection powers. Government agencies must appoint data protection officers. Until the amendments take effect, the current PDPA rules apply."
  },
  {
    q: "What penalties apply under Taiwan's PDPA?",
    a: "Since the May 2023 amendment, a non-government entity that fails to take proper security measures can be fined NT$20,000 to NT$2 million, and NT$150,000 to NT$15 million if it fails to correct the problem within the time limit, or where the violation is serious. Criminal penalties apply to unlawful collection, processing or use of personal data for unlawful gain."
  },
  {
    q: "How are cross-border transfers regulated in Taiwan?",
    a: "Transfers are generally permitted, but under Article 21 the central competent authority may restrict a non-government entity's international transfer where, for example, it involves major national interests, is prohibited by treaty, the recipient country lacks sound personal data protection laws, or the transfer is intended to evade the PDPA. The National Communications Commission has used this power to restrict transfers by telecom operators to mainland China."
  }
],
  'hong-kong': [
  {
    q: "What penalties apply under Hong Kong's PDPO?",
    a: "The Privacy Commissioner for Personal Data (PCPD) cannot currently impose administrative fines; monetary penalties require a criminal conviction, for example for breaching an enforcement notice or direct marketing rules. The 2021 anti-doxxing amendments created offences punishable by up to five years' imprisonment and fines of up to HK$1 million and gave the PCPD investigation and prosecution powers."
  },
  {
    q: "Is breach notification mandatory in Hong Kong?",
    a: "Not yet. Notification to the PCPD and affected individuals is voluntary. On 30 November 2026 the Government announced 18 cybersecurity and privacy measures, including PDPO amendments for mandatory breach notification within a set time, administrative fines, direct regulation of data processors and retention policies. The Legislative Council Panel on Constitutional Affairs is to be consulted on 21 December 2026."
  },
  {
    q: "Is a Data Protection Officer required in Hong Kong?",
    a: "The PDPO does not require a DPO. The PCPD recommends a privacy management programme, including appointing a person responsible for compliance."
  },
  {
    q: "How are cross-border transfers regulated in Hong Kong?",
    a: "Section 33 of the PDPO, which would restrict transfers outside Hong Kong, has never been brought into force. Data users remain responsible for data they transfer and the PCPD has issued Recommended Model Contractual Clauses for cross-border transfers. Transfers to mainland China may also engage China's PIPL rules."
  }
],
  'pakistan': [
  {
    q: "Does Pakistan have a data protection law?",
    a: "Not a comprehensive one. As of 2026, the Personal Data Protection Bill prepared by the Ministry of Information Technology and Telecommunication (most recently the 2023 draft) has completed consultation but has not been passed by Parliament. Article 14 of the Constitution protects privacy, and the Prevention of Electronic Crimes Act 2016, amended in 2025, and sector rules apply in the meantime."
  },
  {
    q: "What would the draft Bill do?",
    a: "The 2023 draft would create a National Commission for Personal Data Protection, broadly follow the GDPR, regulate sensitive and critical personal data, and require DPOs for data controllers or processors classified as significant by the Commission. Provisions may change before enactment."
  },
  {
    q: "Would the draft Bill restrict transfers abroad?",
    a: "Under the 2023 draft, personal data other than critical or sensitive data could be transferred only to countries with an adequate legal framework, and critical personal data would face stricter localisation-style controls. These rules are not yet law."
  },
  {
    q: "Which rules apply to personal data in Pakistan today?",
    a: "Organisations should look to PECA 2016 (as amended), sector regulators such as the State Bank of Pakistan and the Pakistan Telecommunication Authority, and contractual obligations, until a data protection law is enacted."
  }
],
  'bangladesh': [
  {
    q: "What is Bangladesh's data protection law?",
    a: "Bangladesh's first comprehensive framework is the Personal Data Protection Ordinance, 2025 (Ordinance No. 61 of 2025). The interim government approved it on 9 October 2025 and it was issued on 6 November 2025, together with the National Data Governance Ordinance, 2025. An amending ordinance followed in 2026. Earlier references to a 'Data Protection Act 2023' relate to a bill that did not become law."
  },
  {
    q: "Who enforces Bangladesh's Personal Data Protection Ordinance?",
    a: "Enforcement sits with the National Data Governance Authority created by the National Data Governance Ordinance, 2025."
  },
  {
    q: "What are the core principles of the Ordinance?",
    a: "The Ordinance treats individuals as owners of their personal data, with government and private bodies acting as custodians or processors. It requires consent for collection, storage, transfer and use of personal data, subject to exceptions."
  },
  {
    q: "What criticisms has the Ordinance faced?",
    a: "Transparency International Bangladesh and other groups criticised the speed of its approval and broad exemptions for government processing, warning that, without judicial oversight, they could enable state control. Because it is an ordinance made by an interim government, organisations should also check its status before the current Parliament."
  }
],
  'sri-lanka': [
  {
    q: "When does Sri Lanka's Personal Data Protection Act apply?",
    a: "The Personal Data Protection Act, No. 9 of 2022 was amended by Act No. 22 of 2025 (certified 30 October 2025), which replaced fixed commencement dates with ministerial orders. The Data Protection Authority has operated under Part V since July 2023. Extraordinary Gazette No. 2498/16 of 22 July 2026 appointed 1 January 2027 as the date on which sections 2 and 3, Part I (processing of personal data) and Part III (controllers and processors) come into operation."
  },
  {
    q: "Who enforces the Act?",
    a: "The Data Protection Authority of Sri Lanka supervises the Act, issues rules, directives and guidelines, and will exercise its supervisory and enforcement functions as the operative provisions come into force. In August 2026 it issued Circular 01/2026 on applying the Act in the public sector."
  },
  {
    q: "What obligations apply from 1 January 2027?",
    a: "The core requirements for lawful, fair and transparent processing in Part I and the obligations of controllers and processors in Part III — including those on breaches and contractual arrangements — apply from that date. Check the Authority's rules for detailed procedures."
  },
  {
    q: "What penalties can the Authority impose?",
    a: "The Act allows the Authority to impose penalties for non-compliance with its directions, with higher amounts for repeat contraventions. Organisations should check the consolidated Act, as amended in 2025, for current amounts."
  }
],
  'nepal': [
  {
    q: "What is Nepal's privacy law?",
    a: "Article 28 of the Constitution of Nepal protects privacy. The Individual Privacy Act, 2075 (2018) and the Individual Privacy Regulations, 2077 (2020) regulate the collection, use and protection of personal information held by public bodies and private organisations."
  },
  {
    q: "Does Nepal have a data protection authority?",
    a: "No. Nepal has no independent data protection authority; obligations are enforced through government bodies and the courts under the Privacy Act and related laws."
  },
  {
    q: "What does the Privacy Act require?",
    a: "It generally requires consent for collecting, processing and disclosing personal information, limits use to the purpose for which it was collected, and makes unauthorised disclosure an offence punishable by fines and imprisonment."
  },
  {
    q: "Are there sector rules?",
    a: "Yes. Sectoral laws and directives, such as Nepal Rastra Bank's IT guidelines for banks and financial institutions and the Electronic Transactions Act, 2063 (2008), also apply. Check the current texts before relying on specific requirements."
  }
],
  'kazakhstan': [
  {
    q: "What is Kazakhstan's personal data law?",
    a: "Kazakhstan's Law No. 94-V 'On Personal Data and Their Protection' of 21 May 2013, as amended, governs the collection, processing and protection of personal data. The Ministry of Digital Development, Innovations and Aerospace Industry is the authorised body; enforcement is mainly through the Code of Administrative Offences."
  },
  {
    q: "Does Kazakhstan require data localisation?",
    a: "Yes. Personal data must be stored in databases located in Kazakhstan. Cross-border transfers are possible only where the destination ensures protection of personal data or under the exceptions in the law, such as consent."
  },
  {
    q: "What are the key obligations for operators in Kazakhstan?",
    a: "Operators must obtain consent (with exceptions), take legal, organisational and technical measures to protect personal data, respond to data subject requests, and report data security incidents and comply with the authorised body's requirements. Check current amendments for detailed timelines."
  },
  {
    q: "What penalties apply in Kazakhstan?",
    a: "Violations attract administrative fines under the Code of Administrative Offences, calculated in monthly calculation indices, and serious violations can attract criminal liability. Amounts depend on the offence and on whether the offender is an individual, official or legal entity."
  }
],
  'tajikistan': [
  {
    q: "What is Tajikistan's data protection law?",
    a: "Tajikistan adopted a dedicated Law 'On Protection of Personal Data' in 2018, which regulates the collection, processing and protection of personal data by state bodies and private entities."
  },
  {
    q: "What does the law require?",
    a: "It requires a lawful basis — usually the data subject's consent — for processing, restricts processing of special categories of data, gives individuals rights of access and correction, and requires operators to protect personal data."
  },
  {
    q: "Is there an independent regulator?",
    a: "Public information on an independent supervisory authority and its enforcement practice is limited; responsibilities rest with designated state bodies. Organisations should confirm the current institutional arrangements with local counsel."
  },
  {
    q: "Can personal data be transferred abroad?",
    a: "The law permits cross-border transfers subject to conditions designed to ensure protection of the data. Check the current text and any implementing acts before relying on a specific mechanism."
  }
],

  // =========================================================
  // EUROPE COUNTRY FAQs
  // =========================================================
  'germany': [
  {
    q: "How does Germany supplement the GDPR?",
    a: "The Federal Data Protection Act (BDSG) supplements the GDPR, for example on employee data, video surveillance and DPO appointment. Sector laws and the Telecommunications Digital Services Data Protection Act (TDDDG) also apply."
  },
  {
    q: "When is a DPO mandatory in Germany?",
    a: "In addition to GDPR cases, section 38 BDSG requires a DPO where at least 20 persons are regularly engaged in automated processing of personal data, or where processing requires a DPIA or is carried out commercially for transfer or market research."
  },
  {
    q: "Who enforces data protection in Germany?",
    a: "The Federal Commissioner for Data Protection and Freedom of Information (BfDI) supervises federal bodies and telecom and postal providers; the data protection authorities of the 16 federal states supervise most private companies."
  }
],
  'france': [
  {
    q: "What is France's data protection law?",
    a: "The Loi Informatique et Libertés of 6 January 1978, amended to implement the GDPR, together with the GDPR itself. The CNIL is the supervisory authority."
  },
  {
    q: "How strict is France on cookies?",
    a: "The CNIL actively enforces consent requirements for cookies and trackers and has imposed large fines on major online platforms for making refusal harder than acceptance."
  },
  {
    q: "What is the age of digital consent in France?",
    a: "15. For information society services offered directly to children under 15, consent must be given jointly by the child and a holder of parental authority."
  }
],
  'italy': [
  {
    q: "What is Italy's data protection law?",
    a: "The Personal Data Protection Code (Legislative Decree No. 196/2003), as amended by Legislative Decree No. 101/2018 to align with the GDPR. The Garante per la protezione dei dati personali is the supervisory authority."
  },
  {
    q: "Is the Italian Garante active on AI?",
    a: "Yes. It temporarily restricted ChatGPT in 2023 and in December 2024 fined OpenAI €15 million over its processing of personal data for training and transparency."
  },
  {
    q: "What is the age of digital consent in Italy?",
    a: "14."
  }
],
  'spain': [
  {
    q: "What is Spain's data protection law?",
    a: "Organic Law 3/2018 on the Protection of Personal Data and Guarantee of Digital Rights (LOPDGDD), which supplements the GDPR and adds digital rights such as the right to digital disconnection."
  },
  {
    q: "Who enforces data protection in Spain?",
    a: "The Spanish Data Protection Agency (AEPD), one of the EU's most active authorities by number of sanctions, alongside regional authorities in Catalonia and the Basque Country."
  },
  {
    q: "What is the age of digital consent in Spain?",
    a: "14."
  }
],
  'netherlands': [
  {
    q: "What is the Dutch data protection law?",
    a: "The GDPR Implementation Act (Uitvoeringswet AVG, UAVG), which supplements the GDPR. The Dutch Data Protection Authority (Autoriteit Persoonsgegevens) enforces it."
  },
  {
    q: "Has the Dutch authority imposed major fines?",
    a: "Yes. In 2024 it fined Uber €290 million for transferring drivers' data to the United States without appropriate safeguards and fined Clearview AI €30.5 million."
  },
  {
    q: "What is the age of digital consent in the Netherlands?",
    a: "16."
  }
],
  'ireland': [
  {
    q: "Why is Ireland's Data Protection Commission so important?",
    a: "Many large technology companies have their EU headquarters in Ireland, so under the GDPR one-stop-shop the Data Protection Commission is their lead supervisory authority."
  },
  {
    q: "What major fines has the Irish DPC imposed?",
    a: "Among others, €1.2 billion on Meta (May 2023) for EU–US transfers, €310 million on LinkedIn (October 2024) and €530 million on TikTok (May 2025) for transfers of EEA data to China."
  },
  {
    q: "What is Ireland's national data protection law?",
    a: "The Data Protection Act 2018, which supplements the GDPR and sets the age of digital consent at 16."
  }
],
  'poland': [
  {
    q: "What is Poland's data protection law?",
    a: "The Act of 10 May 2018 on the Protection of Personal Data, which supplements the GDPR and established the President of the Personal Data Protection Office (UODO) as the supervisory authority."
  },
  {
    q: "Is the UODO active?",
    a: "Yes. It regularly issues fines, including for failures to notify breaches and inadequate security measures."
  },
  {
    q: "What is the age of digital consent in Poland?",
    a: "16, the GDPR default."
  }
],
  'sweden': [
  {
    q: "What is Sweden's data protection law?",
    a: "The Data Protection Act (2018:218), which supplements the GDPR. The Swedish Authority for Privacy Protection (IMY) is the supervisory authority."
  },
  {
    q: "What is the age of digital consent in Sweden?",
    a: "13."
  },
  {
    q: "Is IMY an active enforcer?",
    a: "Yes. IMY has issued fines in areas such as use of analytics tools involving transfers to the US and credit information processing."
  }
],
  'belgium': [
  {
    q: "What is Belgium's data protection law?",
    a: "The Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data, which supplements the GDPR. The Belgian Data Protection Authority (APD/GBA) is the supervisory authority."
  },
  {
    q: "What is the age of digital consent in Belgium?",
    a: "13."
  },
  {
    q: "What notable case involved the Belgian DPA?",
    a: "Its 2022 decision on IAB Europe's Transparency and Consent Framework, used for online advertising consent, led to a 2024 CJEU ruling that the TC string can be personal data and IAB Europe can be a joint controller."
  }
],
  'turkey': [
  {
    q: "What is Turkey's data protection law?",
    a: "Law No. 6698 on the Protection of Personal Data (KVKK), in force since 2016 and substantially amended by Law No. 7499, published on 12 March 2024 and in force from 1 June 2024. The Personal Data Protection Authority and its Board enforce it."
  },
  {
    q: "How do cross-border transfers work after the 2024 amendments?",
    a: "Transfers are allowed under an adequacy decision, appropriate safeguards (standard contracts, binding corporate rules or written undertakings approved by the Board) or, for occasional transfers, specific exceptions. Standard contracts must be notified to the Authority within five business days; failure can lead to fines of TRY 50,000 to TRY 1 million. Explicit consent stopped being valid for regular transfers on 1 September 2024."
  },
  {
    q: "Must controllers register in Turkey?",
    a: "Yes. Controllers meeting the Board's thresholds, and all foreign controllers, must register in the Data Controllers' Registry (VERBIS)."
  },
  {
    q: "What are Turkey's breach notification rules?",
    a: "Under Board decisions, controllers must notify the Board within 72 hours of learning of a breach and inform affected individuals as soon as possible."
  }
],
  'switzerland': [
  {
    q: "What is Switzerland's data protection law?",
    a: "The revised Federal Act on Data Protection (FADP), in force since 1 September 2023, with the Data Protection Ordinance. The Federal Data Protection and Information Commissioner (FDPIC) supervises it."
  },
  {
    q: "What penalties apply in Switzerland?",
    a: "The FADP provides criminal fines of up to CHF 250,000, imposed on responsible individuals rather than companies, for intentional breaches of certain duties such as information and security obligations."
  },
  {
    q: "Must breaches be notified in Switzerland?",
    a: "Yes. Controllers must notify the FDPIC as soon as possible of a data security breach likely to result in a high risk to individuals, and inform individuals where necessary for their protection."
  },
  {
    q: "How do transfers to the US work?",
    a: "Since 15 September 2024, US companies certified under the Swiss–US Data Privacy Framework can receive personal data from Switzerland without further safeguards."
  }
],
  'norway': [
  {
    q: "Does the GDPR apply in Norway?",
    a: "Yes. As an EEA member, Norway applies the GDPR through the Personal Data Act of 2018. Datatilsynet is the supervisory authority."
  },
  {
    q: "Is Datatilsynet active?",
    a: "Yes. For example, it fined Grindr NOK 65 million for sharing user data with advertisers without valid consent, a decision upheld on appeal."
  },
  {
    q: "What is the age of digital consent in Norway?",
    a: "13."
  }
],
  'russia': [
  {
    q: "Does Russia require data localisation?",
    a: "Yes. Since 2015, operators must use databases located in Russia for recording, systematising, accumulating, storing, updating and retrieving personal data of Russian citizens."
  },
  {
    q: "What fines apply for data leaks in Russia?",
    a: "Since 30 May 2025, under Federal Law No. 420-FZ, leaks attract fines that depend on the number of data subjects and the type of data — for example RUB 3–5 million for 1,000–10,000 subjects and up to RUB 15 million for over 100,000 — and repeat leaks attract turnover-based fines of 0.1% to 3% of revenue (minimum RUB 15 million, maximum RUB 500 million)."
  },
  {
    q: "Must breaches be reported in Russia?",
    a: "Yes. Operators must notify Roskomnadzor within 24 hours of discovering an unlawful transfer of personal data and report the results of their investigation within 72 hours."
  },
  {
    q: "Who regulates data protection in Russia?",
    a: "Roskomnadzor enforces Federal Law No. 152-FZ on Personal Data, and operators must notify it before processing and before cross-border transfers."
  }
],
  'albania': [
  {
    q: "What is Albania's current data protection law?",
    a: "Law No. 124/2024 on Personal Data Protection modernises Albania's framework and aligns it closely with the GDPR. Check commencement provisions for specific obligations."
  },
  {
    q: "Who is the regulator in Albania?",
    a: "The Information and Data Protection Commissioner."
  },
  {
    q: "Does Albania align with EU rules on transfers?",
    a: "The new law follows the GDPR model of adequacy, appropriate safeguards and derogations for transfers outside Albania."
  }
],
  'andorra': [
  {
    q: "What is Andorra's data protection law?",
    a: "Qualified Law 29/2021 on the protection of personal data, closely modelled on the GDPR, supervised by the Andorran Data Protection Agency (APDA)."
  },
  {
    q: "Does Andorra have EU adequacy?",
    a: "Yes. The European Commission has recognised Andorra as providing adequate protection since 2010."
  },
  {
    q: "Are DPOs required in Andorra?",
    a: "Yes, in cases similar to the GDPR, such as public bodies and large-scale monitoring or sensitive data processing."
  }
],
  'ukraine': [
  {
    q: "What is Ukraine's data protection law?",
    a: "The Law on Personal Data Protection No. 2297-VI of 1 June 2010, in force since 1 January 2011, which predates the GDPR. The Ukrainian Parliament Commissioner for Human Rights supervises it."
  },
  {
    q: "Is Ukraine adopting a GDPR-style law?",
    a: "A GDPR-aligned reform (Draft Law No. 8153) passed first reading on 20 November 2024 but had not been enacted as of mid-2026. As part of EU accession, Ukraine is expected to create an independent data protection authority."
  },
  {
    q: "Who enforces data protection in Ukraine today?",
    a: "The Parliament Commissioner for Human Rights, through its representative for information rights, carries out inspections and can draw up administrative offence reports."
  }
],
  'georgia': [
  {
    q: "What is Georgia's current data protection law?",
    a: "The Law of Georgia on Personal Data Protection, adopted in 2023, came into force on 1 March 2024 (with some provisions later) and replaced the 2011 law. It brings Georgian law much closer to the GDPR and is supervised by the Personal Data Protection Service of Georgia."
  },
  {
    q: "Does Georgia require a Data Protection Officer?",
    a: "Yes, in specified cases: public institutions, certain regulated sectors (such as banks, insurers and electronic communications companies) and organisations that process special categories of data or monitor individuals on a large scale must appoint a DPO. Check the law for the full list."
  },
  {
    q: "What are Georgia's breach notification rules?",
    a: "Controllers must notify the Personal Data Protection Service of an incident within 72 hours of becoming aware of it, unless it is unlikely to cause damage, and notify affected individuals without undue delay where the incident is likely to cause significant damage."
  },
  {
    q: "How does Georgia regulate cross-border transfers?",
    a: "Transfers are allowed to countries with an adequate level of protection, under appropriate safeguards such as standard contractual clauses, or with the Service's permission or other legal grounds set out in the law."
  }
],
  'azerbaijan': [
  {
    q: "What is Azerbaijan's data protection law?",
    a: "Azerbaijan's Law 'On Personal Data' of 2010 regulates the collection, processing and protection of personal data, alongside the Law on Information, Informatisation and Protection of Information. Azerbaijan is a party to Council of Europe Convention 108."
  },
  {
    q: "Does Azerbaijan require data localisation?",
    a: "Yes. Information resources containing personal data of Azerbaijani citizens are generally required to be kept on the territory of Azerbaijan, subject to the law's conditions."
  },
  {
    q: "What rights do individuals have?",
    a: "Individuals can access their personal data, request its correction or deletion, and object to unlawful processing. Processing of special categories of data, such as health or religious data, is subject to stricter conditions."
  },
  {
    q: "Who supervises compliance?",
    a: "Supervisory functions sit with state bodies designated by the Government. Organisations should confirm the current authority and registration requirements from official sources, as institutional arrangements have changed in recent years."
  }
],

  // =========================================================
  // AMERICAS COUNTRY FAQs
  // =========================================================
  'brazil': [
  {
    q: "What fines apply under Brazil's LGPD?",
    a: "The ANPD can impose warnings, daily fines and simple fines of up to 2% of the company's revenue in Brazil, capped at R$50 million per infraction, as well as publicisation and suspension measures. Sanctions have applied since August 2021."
  },
  {
    q: "What is the ANPD's status?",
    a: "Since 18 September 2025, under Provisional Measure No. 1.317/2025, the ANPD has been a regulatory agency — the National Data Protection Agency — with functional, technical, decision-making, administrative and financial autonomy."
  },
  {
    q: "How do international transfers work from Brazil?",
    a: "Resolution CD/ANPD No. 19/2024 approved standard contractual clauses for international transfers; organisations relying on contractual clauses had to adopt them by 23 August 2025. On 26 January 2026, the ANPD and the European Commission agreed that the LGPD and the GDPR provide equivalent protection."
  },
  {
    q: "What are Brazil's breach notification rules?",
    a: "Under Resolution CD/ANPD No. 15/2024, controllers must notify the ANPD and affected individuals within three working days of becoming aware of a security incident that may cause relevant risk or damage."
  }
],
  'canada': [
  {
    q: "What is Canada's federal private-sector privacy law?",
    a: "The Personal Information Protection and Electronic Documents Act (PIPEDA) applies to private-sector organisations in commercial activities in most provinces. Quebec, Alberta and British Columbia have their own substantially similar laws, and Quebec's Law 25 is the strictest."
  },
  {
    q: "Is PIPEDA being replaced?",
    a: "Bill C-27 died on prorogation in January 2025. On 15 June 2026 the Government introduced Bill C-36, the Protecting Privacy and Consumer Data Act, which would replace Part 1 of PIPEDA and transfer oversight to a new Digital Safety and Data Protection Commission. It was still before Parliament in late 2026."
  },
  {
    q: "What are Canada's breach notification rules?",
    a: "Since November 2018, organisations must report to the Privacy Commissioner, and notify affected individuals, any breach of security safeguards involving personal information that creates a real risk of significant harm, and keep records of all breaches."
  },
  {
    q: "Can the Privacy Commissioner fine companies?",
    a: "No. Under PIPEDA the Office of the Privacy Commissioner acts largely as an ombudsman, investigating complaints and making non-binding findings; it can go to Federal Court. Quebec's regulator can impose administrative penalties under Law 25."
  }
],
  'mexico': [
  {
    q: "What is Mexico's current private-sector data protection law?",
    a: "A new Federal Law on the Protection of Personal Data Held by Private Parties (LFPDPPP) was published on 20 March 2025 and came into force on 21 March 2025, repealing the 2010 law. A new General Law covers personal data held by public bodies."
  },
  {
    q: "What happened to INAI?",
    a: "INAI was dissolved as part of the March 2025 reforms. Its private-sector data protection functions passed to the Secretaría Anticorrupción y Buen Gobierno (Ministry of Anti-Corruption and Good Governance), an executive ministry rather than an autonomous body."
  },
  {
    q: "What rights do individuals have under the 2025 LFPDPPP?",
    a: "Individuals keep the ARCO rights — access, rectification, cancellation and opposition — and may object to automated processing that significantly affects their rights without human intervention. Privacy notices, internal policies and processing agreements must be more precise than under the 2010 law."
  },
  {
    q: "How can decisions of the authority be challenged?",
    a: "Resolutions of the Secretaría can be challenged through amparo proceedings before specialised judges and courts."
  }
],
  'argentina': [
  {
    q: "What is Argentina's data protection law?",
    a: "Personal Data Protection Law No. 25,326 of 2000, supervised by the Agency for Access to Public Information (AAIP). A modernising bill has been under discussion for several years."
  },
  {
    q: "Does Argentina have EU adequacy?",
    a: "Yes. The European Commission recognised Argentina as adequate in 2003, and Argentina has ratified Council of Europe Convention 108+."
  },
  {
    q: "Must databases be registered in Argentina?",
    a: "Yes. Private databases containing personal data must be registered with the AAIP's National Registry of Personal Databases."
  }
],
  'chile': [
  {
    q: "Which data protection law applies in Chile today?",
    a: "Law No. 19,628 on the Protection of Private Life (1999) still applies. Law No. 21,719, published on 13 December 2024, substantially amends it and creates a Personal Data Protection Agency."
  },
  {
    q: "When does Chile's Law 21,719 take effect?",
    a: "It was due to take effect on 1 December 2026, but Law No. 21,855, published on 23 November 2026, postponed its entry into force to 15 October 2027. The same law changed the Agency's governing council to five members."
  },
  {
    q: "Who will enforce the reformed law?",
    a: "The Agencia de Protección de Datos Personales, an autonomous public body with regulatory, investigative and sanctioning powers, will supervise the reformed law once it is in force."
  },
  {
    q: "What sanctions and breach rules does Law 21,719 introduce?",
    a: "Fines reach up to 20,000 UTM for the most serious infringements, with turnover-based fines of up to 4% of annual revenue in certain cases. Controllers must report security breaches affecting personal data to the Agency, with a 72-hour deadline widely cited for notification."
  }
],
  'colombia': [
  {
    q: "What is Colombia's data protection law?",
    a: "Statutory Law 1581 of 2012 and Decree 1377 of 2013 (now in Decree 1074 of 2015), supervised by the Superintendence of Industry and Commerce (SIC)."
  },
  {
    q: "Must databases be registered in Colombia?",
    a: "Yes. Companies with total assets above the threshold set by regulation (100,000 UVT), and public entities, must register their databases in the National Registry of Databases (RNBD) managed by the SIC."
  },
  {
    q: "How does Colombia regulate international transfers?",
    a: "Transfers are permitted to countries the SIC considers to provide adequate protection, or under exceptions such as express consent; transmissions to processors abroad require a data transmission agreement."
  },
  {
    q: "Must security incidents be reported in Colombia?",
    a: "Yes. Controllers must report security incidents to the SIC through the RNBD within 15 business days of detecting them."
  }
],
  'peru': [
  {
    q: "What changed with Peru's new data protection regulations?",
    a: "Supreme Decree No. 016-2024-JUS, published on 30 November 2024, replaced the 2013 regulations of Law No. 29733 from 30 March 2025. It introduced mandatory personal data officers in specified cases, breach notification, and extraterritorial application to offers of goods or services and behaviour analysis aimed at people in Peru."
  },
  {
    q: "How quickly must breaches be reported in Peru?",
    a: "Security incidents must be notified to the National Authority for Personal Data Protection within 48 hours of detection, and affected individuals must also be informed where their rights are affected."
  },
  {
    q: "Do foreign companies need a representative in Peru?",
    a: "Yes. Controllers covered by the regulations, whether or not located in Peru, must designate a representative in Peru as a point of contact with the Authority."
  }
],
  'uruguay': [
  {
    q: "What is Uruguay's data protection law?",
    a: "Law No. 18,331 of 2008 on personal data protection, supervised by the Regulatory and Control Unit of Personal Data (URCDP). Law No. 19,670 (2018) added breach notification and DPO requirements for certain organisations."
  },
  {
    q: "Does Uruguay have EU adequacy?",
    a: "Yes. The European Commission recognised Uruguay as adequate in 2012, and Uruguay is a party to Council of Europe Convention 108."
  },
  {
    q: "Must databases be registered in Uruguay?",
    a: "Yes. Databases must be registered with the URCDP."
  }
],
  'ecuador': [
  {
    q: "What is Ecuador's data protection law?",
    a: "The Organic Law on Personal Data Protection (LOPDP), published in May 2021, with its General Regulation issued in November 2023. The Superintendence of Personal Data Protection supervises it."
  },
  {
    q: "Does Ecuador require breach notification?",
    a: "Yes. Controllers must notify the Superintendence and affected individuals of security breaches within the deadlines set by the LOPDP."
  },
  {
    q: "Does Ecuador require DPOs?",
    a: "Yes, in specified cases, such as public bodies and organisations carrying out large-scale processing or processing of sensitive data."
  }
],
  'panama': [
  {
    q: "What is Panama's data protection law?",
    a: "Law 81 of 2019 on personal data protection, in force since March 2021, with Executive Decree 285 of 2021. The National Authority for Transparency and Access to Information (ANTAI) supervises it."
  },
  {
    q: "What do controllers need to do in Panama?",
    a: "Obtain consent unless an exception applies, apply security measures, respect ARCO rights and follow rules on transfers, including that the destination provides adequate protection or other conditions are met."
  },
  {
    q: "Can ANTAI impose sanctions?",
    a: "Yes. ANTAI can impose fines for violations, graded by seriousness."
  }
],
  'jamaica': [
  {
    q: "What is Jamaica's data protection law?",
    a: "The Data Protection Act, 2020. Its substantive provisions came into force on 1 December 2023, after a two-year transition. The Office of the Information Commissioner supervises it."
  },
  {
    q: "What are the main obligations in Jamaica?",
    a: "Data controllers must register with the Information Commissioner, follow eight data protection standards, appoint a DPO in specified cases, and report security breaches to the Commissioner within 72 hours."
  },
  {
    q: "What penalties apply in Jamaica?",
    a: "The Act provides fixed penalties and, for certain breaches, fines of up to 4% of annual gross worldwide turnover, as well as criminal offences."
  }
],

  // =========================================================
  // MIDDLE EAST COUNTRY FAQs
  // =========================================================
  'saudi-arabia': [
  {
    q: "When did Saudi Arabia's PDPL become enforceable?",
    a: "The Personal Data Protection Law, issued by Royal Decree M/19 of 2021 and amended by Royal Decree M/148 of 2023, came into force on 14 September 2023 with a one-year grace period. It has been enforceable since 14 September 2024."
  },
  {
    q: "Who enforces the PDPL?",
    a: "The Saudi Data and Artificial Intelligence Authority (SDAIA) supervises the PDPL and has issued Implementing Regulations and Regulations on Personal Data Transfer outside the Kingdom."
  },
  {
    q: "What penalties apply under the PDPL?",
    a: "Administrative fines can reach SAR 5 million per violation and may be doubled for repeat violations. Disclosing or publishing sensitive data unlawfully with intent to harm or for personal benefit is a criminal offence punishable by up to two years' imprisonment and/or a fine of up to SAR 3 million."
  },
  {
    q: "How quickly must a breach be reported in Saudi Arabia?",
    a: "Under the Implementing Regulations, controllers must notify SDAIA within 72 hours of becoming aware of a personal data breach that may harm data subjects, and must notify affected individuals without undue delay where the breach may cause them damage."
  }
],
  'uae': [
  {
    q: "How many data protection regimes does the UAE have?",
    a: "Three: Federal Decree-Law No. 45 of 2021 (the PDPL) for mainland UAE, the DIFC Data Protection Law No. 5 of 2020 in the Dubai International Financial Centre, and the ADGM Data Protection Regulations 2021 in Abu Dhabi Global Market. The free zones have their own regulators."
  },
  {
    q: "Is the federal PDPL enforceable?",
    a: "The PDPL has been in force since 2 January 2022, but its Executive Regulations — which set key details such as breach deadlines, DPO thresholds and penalties — had not been issued as of 2026, so enforcement has been limited."
  },
  {
    q: "Who regulates the federal PDPL?",
    a: "Federal Decree-Law No. 44 of 2021 created the UAE Data Office, which never became fully operational. On 14 June 2026 the UAE established a federal Artificial Intelligence and Data Authority that absorbs the Data Office's role and is expected to finalise the Executive Regulations."
  },
  {
    q: "Does the PDPL apply to companies outside the UAE?",
    a: "Yes. It applies to controllers and processors outside the UAE that process personal data of data subjects inside the UAE, as well as to those established in the UAE (outside the free zones)."
  }
],
  'israel': [
  {
    q: "What changed with Amendment No. 13 to Israel's Privacy Protection Law?",
    a: "Amendment No. 13, adopted by the Knesset on 5 August 2024, entered into force on 14 August 2025. It modernised definitions (including 'personal data' and 'data of special sensitivity'), shifted the law from database registration towards a broader processing framework, and expanded the Privacy Protection Authority's supervisory and enforcement powers."
  },
  {
    q: "What enforcement powers does the Privacy Protection Authority have?",
    a: "Since 14 August 2025 the PPA can impose substantially higher administrative fines and use expanded investigative powers. Courts may also award statutory damages of ILS 10,000 for certain violations without proof of damage."
  },
  {
    q: "Does Israel have an EU adequacy decision?",
    a: "Yes. Israel has been recognised as adequate by the European Commission since 2011, and the Commission confirmed the decision in its January 2024 review."
  },
  {
    q: "Is there an older 'Amendment No. 14'?",
    a: "The bill was introduced as Amendment No. 14 but was enacted as Amendment No. 13. References to a separate 2025 'Amendment No. 14' with new fines are incorrect."
  }
],
  'qatar': [
  {
    q: "Is Qatar's Law No. 13 of 2016 the first GCC data protection law?",
    a: "Yes. Law No. 13 of 2016 on the protection of personal data privacy (PDPPL) took effect in 2017 and was the first general data protection law in the GCC."
  },
  {
    q: "Who regulates data protection in Qatar?",
    a: "The National Data Privacy Office of the National Cyber Security Agency (NCSA) supervises the PDPPL and has issued binding decisions against non-compliant organisations. The Qatar Financial Centre has its own Data Protection Regulations 2021 and Data Protection Office."
  },
  {
    q: "Does Qatar require breach notification?",
    a: "Yes. Controllers must notify the regulator and affected individuals of breaches of the measures protecting personal data where the breach is likely to cause damage."
  },
  {
    q: "Is there guidance on applying the PDPPL?",
    a: "Yes. The regulator issued PDPPL guidelines in 2021, and the NCSA has published guidance on the secure adoption of AI consistent with the PDPPL."
  }
],
  'bahrain': [
  {
    q: "When did Bahrain's PDPL take effect?",
    a: "Bahrain's Personal Data Protection Law (Law No. 30 of 2018) took effect on 1 August 2019 and applies to processing in Bahrain and by persons established there."
  },
  {
    q: "Who supervises Bahrain's PDPL?",
    a: "The law provides for a Personal Data Protection Authority to supervise compliance, issue decisions and handle complaints. Check current ministerial resolutions for the Authority's procedures."
  },
  {
    q: "What rights does the PDPL give individuals?",
    a: "Individuals can request information about processing, correction or erasure of inaccurate or unlawfully processed data, and object to processing that causes them harm or for direct marketing."
  },
  {
    q: "Can personal data be transferred out of Bahrain?",
    a: "Transfers are allowed to countries the Authority recognises as providing sufficient protection, with the Authority's authorisation, or under exceptions such as the data subject's consent."
  }
],
  'kuwait': [
  {
    q: "Does Kuwait have a general data protection law?",
    a: "No. Kuwait does not have a single general data protection statute. The main instrument is the Data Privacy Protection Regulation issued by the Communication and Information Technology Regulatory Authority (CITRA), reissued as Decision No. 26 of 2024, which replaced Regulation No. 42 of 2021."
  },
  {
    q: "Who does CITRA's Decision No. 26 of 2024 apply to?",
    a: "It applies to service providers licensed by CITRA in the telecommunications and IT sectors that collect, process or store personal data and user content."
  },
  {
    q: "What does the Regulation require?",
    a: "Licensed providers must follow principles such as privacy by design, maintain internal policies, conduct audits and reviews, and inform CITRA and users of personal data breaches. CITRA can issue further instructions and apply penalties under the CITRA Law."
  },
  {
    q: "Which other laws protect personal data in Kuwait?",
    a: "Other relevant rules include the Electronic Transactions Law, the Cybercrime Law (Law No. 63 of 2015) and sector-specific instruments, with CITRA and the Central Agency for Information Technology among the bodies involved."
  }
],
  'oman': [
  {
    q: "What is Oman's data protection framework?",
    a: "Oman's Personal Data Protection Law was issued by Royal Decree No. 6/2022 on 9 February 2022 and came into force a year later. Its Executive Regulations were issued by Ministerial Decision No. 34/2024, with a transition period, and the law became fully enforceable on 5 February 2026. The Ministry of Transport, Communications and Information Technology supervises it."
  },
  {
    q: "What did the 2026 amendments change?",
    a: "Royal Decree No. 68/2026, published on 6 September 2026 and in force from 7 September 2026, amended the PDPL's territorial scope, processing grounds, automated decision-making rules and retention requirements, and confirmed that explicit consent is required before sending commercial advertising or marketing material."
  },
  {
    q: "Does Oman require permits or a data protection officer?",
    a: "Processing sensitive personal data requires a permit from the Ministry, and the application must describe breach precautions. The law and regulations require a personal data protection officer to be designated."
  },
  {
    q: "Can personal data be transferred out of Oman?",
    a: "The Executive Regulations require the recipient abroad to provide an adequate level of personal data protection not less than that under the PDPL, subject to the conditions in the regulations as amended."
  }
],

  // =========================================================
  // AFRICA COUNTRY FAQs
  // =========================================================
  'south-africa': [
  {
    q: "What penalties apply under South Africa's POPIA?",
    a: "Serious offences can lead to fines and imprisonment of up to 10 years, and the Information Regulator can impose administrative fines of up to R10 million."
  },
  {
    q: "When did POPIA take effect?",
    a: "Most provisions commenced on 1 July 2020, with a one-year grace period; POPIA has been enforceable since 1 July 2021."
  },
  {
    q: "What are South Africa's breach notification rules?",
    a: "Responsible parties must notify the Information Regulator and affected data subjects as soon as reasonably possible after discovering a security compromise. Since April 2025, notifications to the Regulator must be submitted through its eServices portal."
  },
  {
    q: "Must an information officer be appointed?",
    a: "Yes. Every responsible party has an information officer (by default the head of the organisation), who must be registered with the Information Regulator."
  }
],
  'kenya': [
  {
    q: "What penalties apply under Kenya's Data Protection Act?",
    a: "The Data Protection Commissioner can impose administrative fines of up to KES 5 million or 1% of the previous year's annual turnover, whichever is lower, and has issued fines against businesses since 2023."
  },
  {
    q: "Must organisations register in Kenya?",
    a: "Yes. Data controllers and processors meeting the thresholds in the Data Protection (Registration of Data Controllers and Data Processors) Regulations, 2021 must register with the Office of the Data Protection Commissioner."
  },
  {
    q: "What are Kenya's breach notification rules?",
    a: "Controllers must notify the Data Protection Commissioner within 72 hours of becoming aware of a breach that creates a real risk of harm, and inform affected individuals within a reasonable time."
  }
],
  'nigeria': [
  {
    q: "What is Nigeria's data protection law?",
    a: "The Nigeria Data Protection Act, 2023 (NDPA), signed by President Bola Tinubu on 12 June 2023, is Nigeria's primary data protection law. It established the Nigeria Data Protection Commission (NDPC) and superseded the regulation-based framework of the 2019 NDPR."
  },
  {
    q: "What fines apply under the NDPA?",
    a: "For data controllers or processors of major importance, the fine can be the higher of NGN 10 million or 2% of annual gross revenue in the preceding financial year; for others, the higher of NGN 2 million or 2% of annual gross revenue."
  },
  {
    q: "What is the breach notification deadline in Nigeria?",
    a: "Controllers must notify the NDPC within 72 hours of becoming aware of a breach likely to result in risk to individuals, and must inform affected individuals promptly where the breach is likely to result in high risk."
  },
  {
    q: "What is the GAID?",
    a: "The NDPC's General Application and Implementation Directive, issued in 2025, sets detailed rules on implementing the NDPA, including compliance audit returns and obligations for data controllers and processors of major importance."
  }
],
  'egypt': [
  {
    q: "What is Egypt's data protection law?",
    a: "Egypt's Personal Data Protection Law is Law No. 151 of 2020. Its Executive Regulations were issued by Ministerial Decision No. 816 of 2025, starting a one-year period for organisations to comply."
  },
  {
    q: "Who is the regulator in Egypt?",
    a: "The Personal Data Protection Center (PDPC) supervises the law, issues licences and permits, and handles complaints."
  },
  {
    q: "What makes Egypt's regime distinctive?",
    a: "It combines familiar data protection duties with a licensing and permit system for controllers and processors, and operationalises restrictions on cross-border transfers through the Executive Regulations."
  },
  {
    q: "Are there criminal penalties?",
    a: "Yes. Law No. 151 of 2020 includes criminal penalties, including fines and, for some offences, imprisonment, alongside administrative measures. Check the Executive Regulations and the law's penalty chapter for the specific amounts."
  }
],
  'ghana': [
  {
    q: "What is Ghana's data protection law?",
    a: "The Data Protection Act, 2012 (Act 843), supervised by the Data Protection Commission. A Data Protection Bill, 2025 to replace it has been consulted on but had not been enacted as of 2026."
  },
  {
    q: "Must data controllers register in Ghana?",
    a: "Yes. Under section 27 of Act 843, every data controller must register with the Data Protection Commission before processing personal data. The Commission declared 2026 a year of active enforcement."
  },
  {
    q: "What would Ghana's new Data Protection Bill do?",
    a: "It would repeal Act 843, establish a Data Protection Authority and address AI, automated decision-making, deepfakes and cross-border transfers. Its provisions may change before enactment."
  }
],
  'morocco': [
  {
    q: "What is Morocco's data protection law?",
    a: "Law No. 09-08 on the protection of individuals with regard to the processing of personal data and its implementing Decree No. 2-09-165, supervised by the CNDP (Commission Nationale de Contrôle de la Protection des Données à Caractère Personnel)."
  },
  {
    q: "What formalities apply in Morocco?",
    a: "Most processing requires prior declaration to, or authorisation from, the CNDP."
  },
  {
    q: "How are transfers regulated in Morocco?",
    a: "Transfers are allowed to countries whose legislation is recognised as providing equivalent protection; other transfers generally require CNDP authorisation or a specific exception."
  }
],
  'tanzania': [
  {
    q: "What is Tanzania's data protection law?",
    a: "The Personal Data Protection Act, 2022, in force since 1 May 2023, with regulations issued in 2023. The Personal Data Protection Commission supervises it."
  },
  {
    q: "Must controllers register in Tanzania?",
    a: "Yes. Data controllers and processors must register with the Personal Data Protection Commission."
  },
  {
    q: "How are transfers regulated in Tanzania?",
    a: "Transfers abroad are allowed where the destination has adequate protection or appropriate safeguards are in place, subject to the Act and regulations."
  }
],
  'uganda': [
  {
    q: "What is Uganda's data protection law?",
    a: "The Data Protection and Privacy Act, 2019 and the Data Protection and Privacy Regulations, 2021. The Personal Data Protection Office, under the National Information Technology Authority, supervises them."
  },
  {
    q: "Must organisations register in Uganda?",
    a: "Yes. Data collectors, processors and controllers must register with the Personal Data Protection Office."
  },
  {
    q: "Must breaches be reported in Uganda?",
    a: "Yes. Controllers must notify the Personal Data Protection Office immediately of unauthorised access or acquisition of personal data."
  }
],
  'zambia': [
  {
    q: "What is Zambia's data protection law?",
    a: "The Data Protection Act No. 3 of 2021, which regulates processing, gives data subjects rights and creates an Office of the Data Protection Commissioner."
  },
  {
    q: "Must controllers register in Zambia?",
    a: "Yes. Data controllers and processors must register with the Data Protection Commissioner."
  },
  {
    q: "How are transfers regulated in Zambia?",
    a: "The Act restricts cross-border transfers and allows localisation requirements for certain categories of data; check the Act and current regulations for the conditions."
  }
],
  'ethiopia': [
  {
    q: "What is Ethiopia's data protection law?",
    a: "The Personal Data Protection Proclamation No. 1321/2024, Ethiopia's first comprehensive data protection law, with the Ethiopian Communications Authority as the supervisory body."
  },
  {
    q: "What does the Proclamation require?",
    a: "A lawful basis for processing, data subject rights, security measures, registration of controllers and processors, and restrictions on cross-border transfers."
  },
  {
    q: "Is it fully operational?",
    a: "Implementation depends on directives and the authority's procedures; check current official instruments before relying on specific timelines."
  }
],
  'angola': [
  {
    q: "What is Angola's data protection law?",
    a: "Law No. 22/11 on Personal Data Protection, supervised by the Data Protection Agency (Agência de Protecção de Dados, APD)."
  },
  {
    q: "What formalities apply in Angola?",
    a: "Processing generally requires notification to, or authorisation from, the APD, and transfers abroad are restricted to countries with adequate protection or authorised cases."
  },
  {
    q: "Are there penalties?",
    a: "Yes. The law provides administrative fines and criminal penalties for violations."
  }
],
  'benin': [
  {
    q: "What is Benin's data protection law?",
    a: "Book V of the Digital Code (Law No. 2017-20, as amended in 2020), supervised by the Personal Data Protection Authority (APDP)."
  },
  {
    q: "What formalities apply in Benin?",
    a: "Many processing operations require declaration to, or authorisation from, the APDP, and transfers abroad are restricted."
  },
  {
    q: "Are there penalties?",
    a: "Yes. The APDP can impose sanctions and the Digital Code provides criminal penalties."
  }
],
  'burkina-faso': [
  {
    q: "What is Burkina Faso's data protection law?",
    a: "Law No. 001-2021/AN on the protection of persons with regard to the processing of personal data, supervised by the Commission on Information Technology and Civil Liberties (CIL)."
  },
  {
    q: "What does the law require?",
    a: "Lawful and fair processing, prior formalities with the CIL for many operations, data subject rights and security obligations."
  },
  {
    q: "Are transfers restricted?",
    a: "Yes. Transfers abroad are subject to conditions set by the law and the CIL."
  }
],
  'cameroon': [
  {
    q: "What is Cameroon's data protection law?",
    a: "Law No. 2024/017 of 23 December 2024 on personal data protection, Cameroon's first comprehensive law, which provides for a personal data protection authority and a transition period for compliance."
  },
  {
    q: "Is the law fully operational?",
    a: "Implementation depends on implementing texts and the establishment of the authority; verify the latest status before treating the framework as fully operational."
  },
  {
    q: "What obligations does the law introduce?",
    a: "Principles for lawful processing, data subject rights, security and breach obligations, and restrictions on cross-border transfers."
  }
],
  'senegal': [
  {
    q: "What is Senegal's data protection law?",
    a: "Law No. 2008-12 on the protection of personal data, supervised by the Commission for the Protection of Personal Data (CDP). A reform bill has been under preparation."
  },
  {
    q: "What formalities apply in Senegal?",
    a: "Most processing requires declaration to, or authorisation from, the CDP."
  },
  {
    q: "How are transfers regulated?",
    a: "Transfers outside Senegal are allowed only to countries with adequate protection or with CDP authorisation."
  }
],
  'cote-divoire': [
  {
    q: "What is Côte d'Ivoire's data protection law?",
    a: "Law No. 2013-450 on the protection of personal data, under which the Telecommunications/ICT Regulatory Authority (ARTCI) acts as the protection authority."
  },
  {
    q: "What formalities apply?",
    a: "Processing generally requires prior declaration to, or authorisation from, ARTCI."
  },
  {
    q: "How are transfers regulated?",
    a: "Transfers abroad are allowed only to countries with adequate protection, subject to ARTCI authorisation."
  }
],
  'tunisia': [
  {
    q: "What is Tunisia's data protection law?",
    a: "Organic Act No. 2004-63 on the protection of personal data, supervised by the National Authority for the Protection of Personal Data (INPDP). Tunisia acceded to Council of Europe Convention 108 in 2017."
  },
  {
    q: "What formalities apply in Tunisia?",
    a: "Processing generally requires prior declaration to the INPDP, and some processing needs authorisation."
  },
  {
    q: "How are transfers regulated?",
    a: "Transfers abroad require INPDP authorisation and are prohibited where they could endanger public security or Tunisia's vital interests."
  }
],
  'botswana': [
  {
    q: "What is Botswana's data protection law?",
    a: "The Data Protection Act, 2024, which replaced the 2018 Act and modernised Botswana's framework. The Information and Data Protection Commission supervises it."
  },
  {
    q: "What does the 2024 Act require?",
    a: "GDPR-style principles, data subject rights, DPO and breach notification requirements, and conditions for cross-border transfers. Check commencement notices and regulations for operational details."
  },
  {
    q: "Who is the regulator?",
    a: "The Information and Data Protection Commission (IDPC)."
  }
],
  'zimbabwe': [
  {
    q: "What is Zimbabwe's data protection law?",
    a: "The Cyber and Data Protection Act [Chapter 12:07] of 2021, under which the Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ) is the data protection authority."
  },
  {
    q: "Must controllers be licensed in Zimbabwe?",
    a: "Yes. Regulations issued in 2024 require data controllers to obtain a licence from POTRAZ and to appoint a data protection officer."
  },
  {
    q: "How are transfers regulated?",
    a: "Transfers abroad are allowed only to countries with adequate protection or with authorisation, under the Act's conditions."
  }
],
  'seychelles': [
  {
    q: "What is Seychelles' data protection law?",
    a: "The Data Protection Act, 2023, which replaced the 2003 Act and aligns Seychelles more closely with modern standards."
  },
  {
    q: "Who supervises it?",
    a: "The Act provides for an Information Commission to supervise data protection; check commencement notices and the current designation before relying on specific requirements."
  },
  {
    q: "What does the 2023 Act require?",
    a: "Lawful processing principles, data subject rights, security and breach obligations, and conditions for transfers abroad."
  }
],
  'mauritius': [
  {
    q: "What is Mauritius' data protection law?",
    a: "The Data Protection Act 2017, closely aligned with the GDPR and supervised by the Data Protection Office. Mauritius is a party to Council of Europe Convention 108+."
  },
  {
    q: "Must controllers register in Mauritius?",
    a: "Yes. Controllers and processors must register with the Data Protection Commissioner and renew registration periodically."
  },
  {
    q: "What are the breach notification rules?",
    a: "Controllers must notify the Data Protection Commissioner of a personal data breach without undue delay and, where feasible, within 72 hours, and inform data subjects where the risk is high."
  }
],

  // =========================================================
  // OCEANIA COUNTRY FAQs
  // =========================================================
  'australia': [
  {
    q: "What penalties apply under Australia's Privacy Act?",
    a: "For serious or repeated interferences with privacy, a body corporate can face a civil penalty of up to the greater of A$50 million, three times the benefit obtained, or 30% of adjusted turnover. The 2024 reforms added lower-tier penalties and infringement notices."
  },
  {
    q: "What are the Notifiable Data Breaches rules?",
    a: "Since February 2018, entities covered by the Privacy Act must notify the OAIC and affected individuals of eligible data breaches likely to result in serious harm, after a reasonable and expeditious assessment (usually within 30 days)."
  },
  {
    q: "What did the 2024 Privacy Act reforms change?",
    a: "They created a statutory tort for serious invasions of privacy (in force from 10 June 2025), new civil penalty tiers, OAIC powers, a Children's Online Privacy Code process and transparency requirements for automated decisions applying from December 2026."
  },
  {
    q: "Does the Privacy Act apply to small businesses?",
    a: "Generally not. Most businesses with annual turnover of A$3 million or less are exempt, unless they fall into specific categories such as health service providers or traders in personal information."
  }
],
  'new-zealand': [
  {
    q: "What is New Zealand's privacy law?",
    a: "The Privacy Act 2020, in force since 1 December 2020, with information privacy principles enforced by the Office of the Privacy Commissioner. New Zealand has EU adequacy."
  },
  {
    q: "What is IPP 3A?",
    a: "The Privacy Amendment Act 2025 added Information Privacy Principle 3A, in force since 1 May 2026, requiring agencies that collect personal information indirectly to notify the individual, subject to exceptions."
  },
  {
    q: "What are New Zealand's breach notification rules?",
    a: "Agencies must notify the Privacy Commissioner and affected individuals as soon as practicable after becoming aware of a notifiable privacy breach — one that has caused, or is likely to cause, serious harm. Failure to notify is an offence with a fine of up to NZ$10,000."
  }
],
  'papua-new-guinea': [
  {
    q: "Does Papua New Guinea have a data protection law?",
    a: "Not a comprehensive one. Data protection proposals have been developed as part of the country's digital government agenda, but a general data protection law had not been enacted as of 2026."
  },
  {
    q: "Which rules apply to personal data in Papua New Guinea?",
    a: "Constitutional privacy protections, sector rules and contractual obligations, along with digital government legislation governing public-sector data."
  },
  {
    q: "What should organisations do?",
    a: "Apply recognised good practice — consent, security, purpose limitation — and monitor legislative developments."
  }
],

};

// =========================================================
// DYNAMIC FALLBACK GENERATOR (For any uncovered countries)
// =========================================================
const generateDefaultFaqsForCountry = (countryId: string): CountryFAQ[] => {
  const country = countries.find(c => c.id === countryId);
  if (!country) return [];

  const dpoTopic = country.topics.find(t => t.title === 'DPO Requirements');
  const localisationTopic = country.topics.find(t => t.title === 'Data Localisation');
  const breachTopic = country.topics.find(t => t.title === 'Breach Notification');

  return [
    {
      q: `What is the primary data protection law in ${country.name}?`,
      a: `${country.name} is governed by the ${country.lawName}. The law is enforced by the ${country.authority}. According to our analysis, the country has a ${country.level} level of data protection framework.`
    },
    {
      q: `Does ${country.name} require a Data Protection Officer (DPO)?`,
      a: dpoTopic?.status === 'Addressed'
        ? `Yes, under the ${country.lawName}, organizations are generally required to appoint a Data Protection Officer (DPO) or a similar privacy officer to ensure compliance.`
        : dpoTopic?.status === 'Partial'
        ? `Partially. The ${country.lawName} may require a DPO only for specific high-risk organizations or sectors. It is not universally mandatory for all businesses.`
        : `No, the ${country.lawName} does not explicitly mandate the appointment of a Data Protection Officer (DPO) for most organizations.`
    },
    {
      q: `What are the data localisation rules in ${country.name}?`,
      a: localisationTopic?.status === 'Addressed'
        ? `Yes, ${country.name} has strict data localisation requirements. The ${country.lawName} may require certain types of personal data to be stored within the country's borders.`
        : localisationTopic?.status === 'Partial'
        ? `Partially. While ${country.lawName} may not mandate general localisation, specific sectoral laws (like finance or health) might require data to be stored locally.`
        : `No, ${country.name} does not generally require data localisation under the ${country.lawName}. Cross-border transfers are typically allowed with certain safeguards.`
    },
    {
      q: `What are the breach notification requirements in ${country.name}?`,
      a: breachTopic?.status === 'Addressed'
        ? `Under the ${country.lawName}, organizations must notify the ${country.authority} and affected individuals without undue delay in the event of a personal data breach.`
        : breachTopic?.status === 'Partial'
        ? `The ${country.lawName} has limited breach notification requirements. It may only require notifying the regulator, without mandating notification to affected individuals.`
        : `Currently, the ${country.lawName} does not impose strict mandatory breach notification requirements for all data breaches.`
    }
  ];
};

// =========================================================
// MAIN EXPORT FUNCTION
// =========================================================
export const getCountryFaqs = (countryId: string): CountryFAQ[] => {
  // 1. Check if custom FAQs exist
  if (specialCountryFaqs[countryId]) {
    return specialCountryFaqs[countryId];
  }

  // 2. Fall back to dynamic generation
  return generateDefaultFaqsForCountry(countryId);
};

// =========================================================
// INDIA DPDPA-SPECIFIC FAQs (Bonus Section)
// =========================================================
export const DPDPA_FAQS = [
  {
    q: "What is the Digital Personal Data Protection Act, 2023?",
    a: "The Digital Personal Data Protection Act, 2023 (DPDP Act) is India's law on the processing of digital personal data. It balances the rights of individuals (Data Principals) with the need to process personal data for lawful purposes, and is enforced by the Data Protection Board of India.",
  },
  {
    q: "Who is a Data Principal?",
    a: "A Data Principal is the individual to whom the personal data relates. For a child or a person with a disability, this includes the parent or lawful guardian. Data Principals have rights to access information, correction and erasure, grievance redressal and nomination.",
  },
  {
    q: "Who is a Data Fiduciary?",
    a: "A Data Fiduciary is any person who, alone or together with others, determines the purpose and means of processing personal data. Data Fiduciaries must give notice, obtain valid consent or rely on a legitimate use, keep data accurate, apply reasonable security safeguards and report breaches.",
  },
  {
    q: "What are the penalties for non-compliance?",
    a: "Penalties are set in the Schedule to the Act: up to ₹250 crore for failing to take reasonable security safeguards against a personal data breach; up to ₹200 crore for failing to notify a breach or for breaching children's data obligations; up to ₹150 crore for breaching the additional obligations of Significant Data Fiduciaries; up to ₹50 crore for other breaches; and up to ₹10,000 for breach of a Data Principal's duties.",
  },
  {
    q: "What is a Significant Data Fiduciary?",
    a: "A Significant Data Fiduciary (SDF) is a Data Fiduciary or class of Data Fiduciaries notified by the Central Government under Section 10, based on factors such as the volume and sensitivity of personal data processed, risk to Data Principals, and risks to the sovereignty and integrity of India, electoral democracy, security of the State or public order. SDFs must appoint a Data Protection Officer based in India, an independent data auditor, and carry out periodic Data Protection Impact Assessments.",
  },
  {
    q: "What is a Data Protection Impact Assessment (DPIA)?",
    a: "A DPIA is a structured process to identify and reduce risks to Data Principals from a processing activity. Under the DPDP Act, periodic DPIAs are a mandatory obligation for Significant Data Fiduciaries. Other organisations may carry them out as good practice.",
  },
  {
    q: "What are the rights of Data Principals?",
    a: "The Act gives four rights: access to information about personal data being processed (Section 11), correction, completion, updating and erasure (Section 12), grievance redressal (Section 13), and nomination of another person to exercise rights in case of death or incapacity (Section 14). Consent can also be withdrawn at any time under Section 6(4). The Act does not provide a right to data portability.",
  },
  {
    q: "How long can personal data be retained?",
    a: "A Data Fiduciary must erase personal data once the Data Principal withdraws consent or the specified purpose is no longer being served, unless retention is required by law. The Rules also set minimum retention periods for certain logs and records.",
  },
];
