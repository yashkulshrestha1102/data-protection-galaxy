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
  india: [
    {
      q: "What is the penalty for a data breach under India's DPDP Act 2023?",
      a: "Under the DPDP Act 2023, failure to take reasonable security safeguards to prevent a personal data breach can attract a penalty of up to ₹250 crore. Failure to notify a breach can attract an additional penalty of up to ₹200 crore."
    },
    {
      q: "Does India's DPDP Act require data localisation?",
      a: "No, the DPDP Act does not mandate general data localisation. However, the government can restrict data transfers to specific countries. Additionally, sectoral laws like RBI's payment data rules and IRDAI regulations require localisation for specific data types."
    },
    {
      q: "Is a Data Protection Officer (DPO) mandatory in India?",
      a: "A DPO is mandatory only for Significant Data Fiduciaries (SDFs) notified by the Central Government under Section 10 of the DPDP Act. Regular Data Fiduciaries are not required to appoint a DPO."
    },
    {
      q: "Who is the regulatory authority in India for data protection?",
      a: "The Data Protection Board of India (DPBI) is the regulatory authority established under the DPDP Act 2023. It is responsible for enforcing the Act, investigating data breaches, and imposing penalties."
    }
  ],
  eu: [
    {
      q: "What is the maximum penalty for a data breach under GDPR?",
      a: "Under the GDPR, organizations can be fined up to €20 million or 4% of their global annual turnover (whichever is higher) for the most serious violations, including failure to protect personal data or unlawful processing."
    },
    {
      q: "Is data localisation required under GDPR?",
      a: "No. GDPR does not require data localisation. In fact, it promotes the free flow of data within the EU. However, transfers outside the EU require an adequacy decision or standard contractual clauses (SCCs)."
    },
    {
      q: "Is a DPO mandatory under GDPR?",
      a: "A Data Protection Officer (DPO) is mandatory for public authorities and organizations whose core activities involve regular and systematic monitoring of data subjects on a large scale, or large-scale processing of sensitive data."
    },
    {
      q: "Who enforces GDPR?",
      a: "The GDPR is enforced by the European Data Protection Board (EDPB) and national supervisory authorities (like the CNIL in France) in each EU member state."
    }
  ],
  usa: [
    {
      q: "What is the penalty for a data breach under US privacy laws like CCPA?",
      a: "Under the CCPA/CPRA in California, businesses can be fined up to $2,500 per violation, or $7,500 per intentional violation or violation involving minors. This can be significantly higher in a data breach affecting many consumers."
    },
    {
      q: "Does the US require data localisation?",
      a: "There is no general data localisation mandate in the US. However, specific sectors like healthcare (HIPAA) and finance (GLBA) have strict data security and residency requirements."
    },
    {
      q: "Who regulates data protection in the US?",
      a: "The US has a patchwork of state laws (like CCPA in California) enforced by State Attorneys General. At the federal level, the FTC and specific agencies (like HHS for HIPAA) enforce sectoral privacy rules."
    }
  ],
  uk: [
    {
      q: "What is the maximum penalty for a data breach under UK GDPR?",
      a: "Under the UK GDPR and Data Protection Act 2018, the maximum fine is £17.5 million or 4% of global annual turnover, whichever is higher."
    },
    {
      q: "Does the UK require data localisation?",
      a: "No, the UK does not require data localisation. The UK follows a similar approach to the EU, allowing international transfers to countries deemed adequate by the UK government."
    },
    {
      q: "Who regulates data protection in the UK?",
      a: "The Information Commissioner's Office (ICO) is the independent regulatory authority responsible for enforcing data protection laws in the UK."
    }
  ],
  algeria: [
    {
      q: "Does Algeria require a Data Protection Officer (DPO)?",
      a: "Algeria's Law 18-07 does not mandate a DPO for every company. However, the ANPDP (regulator) requires organizations processing sensitive data (like health or financial records) to designate a 'Data Protection Correspondent'. Indian companies entering Algeria should appoint one for high-risk processing."
    },
    {
      q: "What are the breach notification requirements in Algeria?",
      a: "Algeria's law has limited breach notification requirements. Unlike GDPR's strict 72-hour deadline, there is no explicit mandate to notify the ANPDP or affected individuals immediately. However, organizations should still maintain robust internal incident response plans."
    },
    {
      q: "How does Algeria handle cross-border data transfers?",
      a: "Cross-border transfers are permitted only if the receiving country provides an 'adequate level of protection' as determined by the ANPDP. Transfers without adequate protection require explicit authorization from the ANPDP."
    }
  ],
  madagascar: [
    {
      q: "What are the breach notification requirements in Madagascar?",
      a: "Madagascar's Law 2014-038 has very limited breach notification requirements. It may only require notifying the CMIL (regulator) without mandating notification to affected individuals. Organizations should still follow best practices."
    },
    {
      q: "Does Madagascar require a Data Protection Officer (DPO)?",
      a: "Partially. The law may require a DPO only for specific high-risk organizations or public bodies. It is not universally mandatory for all private businesses."
    },
    {
      q: "How does Madagascar handle data localisation?",
      a: "Madagascar does not mandate general data localisation. However, specific sectoral laws (like finance or health) might require data to be stored locally. Cross-border transfers typically require adequate protection."
    }
  ],
  serbia: [
    {
      q: "Is Serbia's data protection law aligned with GDPR?",
      a: "Yes, Serbia's 2018 Law on Personal Data Protection is heavily aligned with GDPR. If your organization is already GDPR-compliant, you have completed about 80% of the work needed for Serbia."
    },
    {
      q: "Does Serbia require a Data Protection Officer (DPO)?",
      a: "A DPO is mandatory for public authorities and organizations conducting large-scale systematic monitoring or processing sensitive data. For most Indian SMEs, it is not mandatory unless they meet these thresholds."
    },
    {
      q: "How does Serbia regulate cross-border data transfers?",
      a: "Transfers outside Serbia are allowed only to countries on the 'adequate protection' list or under specific safeguards like Standard Contractual Clauses (SCCs) approved by the Commissioner."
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
  rwanda: [
    {
      q: "Does Rwanda require a Data Protection Officer (DPO)?",
      a: "Yes, Rwanda's Law No. 058/2021 mandates the appointment of a Data Protection Officer (DPO) for all organizations processing personal data, making it stricter than many other African jurisdictions."
    },
    {
      q: "What are the breach notification timelines in Rwanda?",
      a: "Under the Law No. 058/2021, organizations must notify the National Cyber Security Authority (NCSA) and affected individuals 'without undue delay' in the event of a personal data breach."
    },
    {
      q: "How does Rwanda handle cross-border data transfers?",
      a: "Transfers are permitted to countries with adequate data protection laws. If transferred to a country without adequate protection, the data controller must ensure appropriate safeguards are in place or obtain explicit consent."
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
      q: "Is North Macedonia's data protection law aligned with GDPR?",
      a: "Yes, North Macedonia's 2020 Law on Personal Data Protection is broadly aligned with European standards. The Agency for Personal Data Protection (AZLP) supervises compliance."
    },
    {
      q: "What are the breach notification requirements in North Macedonia?",
      a: "Under the 2020 Law, organizations must notify the Agency for Personal Data Protection (AZLP) and affected individuals without undue delay. This is similar to GDPR's 72-hour rule."
    },
    {
      q: "Does North Macedonia require a Data Protection Officer (DPO)?",
      a: "Partially. A DPO is required only for public authorities and organizations conducting large-scale monitoring or processing sensitive data. It is not universally mandatory."
    }
  ],
  'costa-rica': [
    {
      q: "What is the penalty for a data breach in Costa Rica?",
      a: "Under Law No. 8968, penalties for data breaches can include heavy fines and even criminal sanctions (imprisonment) depending on the severity of the breach and whether it was intentional."
    },
    {
      q: "Does Costa Rica require a Data Protection Officer (DPO)?",
      a: "Partially. While there is no universal DPO mandate, organizations processing sensitive data or large volumes of personal data are expected to have a designated privacy officer or department."
    },
    {
      q: "How does Costa Rica handle cross-border data transfers?",
      a: "Cross-border transfers require the receiving country to have an adequate level of data protection, or the transfer must be covered by specific contractual safeguards authorized by PRODHAB."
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
    q: "How does Germany's Federal Data Protection Act (BDSG) interact with the GDPR?",
    a: "The BDSG (Bundesdatenschutzgesetz), last reformed in 2017 to align with the GDPR, supplements rather than overrides the GDPR. It adds national specifics such as broader employee data protection rights under Section 26 BDSG, stricter rules on automated decision-making, and a data protection officer (Datenschutzbeauftragter) mandate for entities with 20+ employees (compared to the GDPR's broader risk-based threshold). Companies operating in Germany must comply with both layers simultaneously."
  },
  {
    q: "Do German works councils have a say in data protection matters?",
    a: "Yes. Under Section 26 BDSG together with the Works Constitution Act (BetrVG), works councils (Betriebsrat) must be consulted before introducing or significantly changing processing operations involving employee data, including AI-powered HR tools or monitoring software. The Federal Labour Court has repeatedly affirmed this co-determination right (Mitbestimmung), making it one of Germany's most distinctive employer obligations. Failure to consult can render processing unlawful even if technically GDPR-compliant."
  },
  {
    q: "Which authority enforces data protection in Germany and what fines have they issued?",
    a: "Germany has 16 state data protection authorities (LDAs) plus the federal BfDI, but since 2022 a Conference of Data Protection Authorities (DSK) coordinates enforcement. The Hamburg DPA fined H&M €35.3 million (2020) for excessive employee surveillance, while the Baden-Württemberg LDA imposed €400,000 on a real estate company. In 2024, the DSK confirmed Germany's €1.25 billion claim against Dun & Bradstreet for unlawful data trading."
  },
  {
    q: "What are Germany's rules on transferring data outside the EU?",
    a: "Germany follows GDPR Chapter V rules (adequacy decisions, SCCs, BCRs), but Section 79 BDSG adds criminal penalties — up to two years' imprisonment — for unlawful transfers of personal data to recipients in non-adequate third countries, even when done for commercial gain. The German DPAs are among the most stringent in Europe on surveillance risks, warning since Schrems II that US transfers require case-by-case assessment and supplementary measures like encryption."
  },
],
  'france': [
  {
    q: "How active is the CNIL in enforcement compared to other EU regulators?",
    a: "The Commission Nationale de l'Informatique et des Libertés (CNIL) is one of Europe's most proactive regulators. Notable fines include €150 million against Google (2021) for cookie consent manipulation, €60 million against TikTok (2023), and €35 million against Orange for marketing without consent. The CNIL also pioneered online sanctions via its 2023 guidance on dark patterns and cookie walls."
  },
  {
    q: "What does France's Loi Informatique et Libertés add beyond the GDPR?",
    a: "The 1978 law (modernized in 2018) pre-dates the GDPR and adds French-specific rules: a unique authorization regime for health data (reference methodology MR-004), mandatory CNIL declaration for video surveillance in public spaces, and stricter rules on political and union affiliation processing. It also maintains France's distinctive right to oppose processing 'for legitimate reasons' even post-consent."
  },
  {
    q: "What is France's specific cookie consent regime?",
    a: "France tightened cookie rules in 2021 via CNIL Deliberation 2020-091, requiring explicit consent before any non-essential cookie, no pre-ticked boxes, and equal 'accept' and 'reject' button visibility. Fines can reach €20 million or 4% of global turnover under Article 82 of the Loi Informatique et Libertés. The CNIL fined Facebook €60 million and Google €150 million in 2021 for violating these requirements."
  },
  {
    q: "How does France handle health data under the GDPR national carve-out?",
    a: "France uses Article 9(2)(h) GDPR to allow health data processing under the 'reference methodologies' (MR) system administered by the CNIL. The MR-004 (2023 version) allows research without individual authorization for low-risk studies, while the Health Data Hub hosts sensitive health datasets. The CNIL has also authorized AI trials on oncology data, balancing innovation with Article 16 of the 1978 law."
  },
],
  'italy': [
  {
    q: "What is the Garante's role and how aggressive is its enforcement?",
    a: "Italy's Garante per la protezione dei dati personali (Garante) is a collegiate body with broad powers under Legislative Decree 196/2003 (Codice Privacy) as amended in 2018. It fined Google €1 million in 2022 for direct marketing without consent, penalized ChatGPT-maker OpenAI in 2024 with the first EU restriction on generative AI, and fined TIM €27.8 million in 2020 for unlawful profiling. The Garante can suspend data flows and order data erasure."
  },
  {
    q: "How did the Garante approach ChatGPT in 2023-2024?",
    a: "On March 31, 2023, the Garante became the first EU regulator to temporarily ban ChatGPT, citing OpenAI's failure to verify user age, lack of legal basis for training data collection, and insufficient transparency. OpenAI resumed service after fixes, but in December 2024 the Garante imposed a €15 million fine for processing user data without legal basis and violating transparency duties — the largest AI-related fine in Italy."
  },
  {
    q: "What specific rules does Italy's Codice Privacy add for journalists?",
    a: "Italy's Legislative Decree 196/2003 Article 7-quinquies and Article 137 give journalists special dispensation from consent requirements for 'current events' reporting, balanced against dignity rights. The Garante has upheld these limits, ruling in 2022 that publishing photos of crime victims' relatives without consent breached Article 8 of the Italian Constitution even with journalistic privilege."
  },
  {
    q: "Does Italy require a Data Protection Officer more strictly than the GDPR?",
    a: "Italy expands DPO requirements beyond the GDPR's Article 37. Under Article 37 of Legislative Decree 196/2003, the Garante requires a DPO for all public bodies (including small municipalities), providers of electronic communications services, and entities processing genetic or biometric data at scale. Italy also mandates DPO publication in a public register held by the Garante since 2019."
  },
],
  'spain': [
  {
    q: "What is the digital age of consent in Spain and why does it matter?",
    a: "Spain set the digital age of consent at 14 under Article 7 of the LOPDGDD (Ley Orgánica 3/2018), meaning minors aged 14+ can independently consent to information society services. Below 14, parental consent is required. The AEPD (Agencia Española de Protección de Datos) has fined several apps — including a €10 million fine against a social network in 2023 — for failing to verify parental consent mechanisms."
  },
  {
    q: "What are Spain's most notable AEPD enforcement actions?",
    a: "The AEPD has become one of Europe's most active mid-tier regulators, imposing €6.19 million on Vueling (2024) for unlawful CCTV and inadequate information, €5 million on Repsol for privacy violations, and €3 million on BBVA in 2020. Spain also led a 2023 joint action with CNIL against Tinder for children's data. Total AEPD fines exceeded €40 million in 2023 alone."
  },
  {
    q: "Does Spain have a national data breach notification regime distinct from the GDPR?",
    a: "Spain's LOPDGDD Article 72 sets the national 72-hour breach notification rule aligned with GDPR Article 33, but adds sectoral obligations for electronic communications (aligning with the ePrivacy Directive). The AEPD has fined a Spanish bank €300,000 for delayed breach reporting and operates an online breach notification portal (RITBA) that requires both initial and final reports."
  },
  {
    q: "How does Spain handle political campaigning and electoral data?",
    a: "Under LOPDGDD Article 9 bis, political parties must obtain explicit consent for electoral profiling, and cannot use personal data gathered from public sources for political microtargeting without additional safeguards. Following the Cambridge Analytica scandal, the AEPD fined the Partido Popular €200,000 in 2019 for using unlawfully obtained voter data, setting a precedent for Spanish electoral data enforcement."
  },
],
  'netherlands': [
  {
    q: "How does the Dutch Autoriteit Persoonsgegevens (AP) enforce GDPR in the Netherlands?",
    a: "The AP (Autoriteit Persoonsgegevens) has gained prominence for fintech and rideshare enforcement. Its landmark €290 million fine against Uber (2021) for transferring EU drivers' data to US servers without adequate safeguards was upheld in 2024. The AP also fined the Dutch Tax and Customs Administration €525,000 in 2023 for dual nationality discrimination in fraud detection algorithms."
  },
  {
    q: "What does the Dutch UAVG add to the GDPR nationally?",
    a: "The Uitvoeringswet Algemene Verordening Gegevensbescherming (UAVG, 2018) implements the GDPR nationally and adds specific provisions: stricter rules on citizen service number (BSN) processing (Article 44 UAVG), special provisions for municipal registers (GBA), and explicit limits on processing for scientific research. The UAVG also clarifies AP powers including dawn raids and home entry under Article 58."
  },
  {
    q: "What was the Dutch childcare benefits scandal and how did it reshape Dutch data protection?",
    a: "The 2019 toeslagenaffaire revealed that the Tax and Customs Administration used discriminatory algorithms to falsely accuse 26,000 families of childcare benefit fraud — many with dual nationality — leading to the government's resignation in 2021. The AP issued multiple fines, the largest €2.75 million, for unlawful automated decision-making and racial profiling under GDPR Article 22."
  },
  {
    q: "What are the Netherlands' rules on CCTV and public surveillance?",
    a: "Under the UAVG and Dutch Criminal Code Article 441c, public CCTV surveillance by municipalities requires AP notification and a clear legal basis. The AP's 2023 guidance limits facial recognition in public spaces unless authorized by law. The Dutch government dropped plans for a nationwide camera surveillance system in 2022 after the AP warned of disproportionate interference with Article 8 ECHR."
  },
],
  'ireland': [
  {
    q: "Why is the Irish Data Protection Commission (DPC) so central to EU GDPR enforcement?",
    a: "Because many global tech giants (Meta, Google, X, Microsoft, Apple) have EU headquarters in Dublin, the DPC acts as lead supervisory authority under GDPR's one-stop-shop mechanism. The DPC has handled landmark cases including the €1.2 billion fine against Meta (2023) for transatlantic data transfers and €405 million against Instagram (2022) for children's data — Ireland accounts for over 60% of total EU GDPR fines by value."
  },
  {
    q: "What does Ireland's Data Protection Act 2018 add to the GDPR?",
    a: "The 2018 Act designates the DPC structure, expands on processing for law enforcement under Part 4, and sets the age of digital consent at 16 — the maximum allowed under GDPR Article 8. It also introduces Irish-specific requirements like Section 17 (mandatory recording of processing by controllers) and establishes the Circuit Court as the forum for DPC enforcement orders."
  },
  {
    q: "How did the DPC handle the Meta €1.2 billion case?",
    a: "In May 2023, the DPC imposed its largest-ever fine — €1.2 billion ($1.3 billion) — on Meta Ireland for transferring EU user data to the United States without adequate safeguards, citing the absence of a valid SCC + supplementary measures regime post-Schrems II. The decision was shaped by the European Data Protection Board's binding decision under Article 65, reflecting dissent from Austria, Germany, and France on the DPC's initial draft."
  },
  {
    q: "How does Ireland approach children's data specifically?",
    a: "The DPC's 2021 'Children's Front: Guidance for Frontline Public Bodies' and its 2020 Children's Data Protection Code set granular standards — including default privacy settings for under-18s and restrictions on behavioral advertising. The 2022 €405 million Instagram fine (later reduced on appeal to €405 million) targeted exposure of minors' phone numbers and email addresses, codifying the DPC's stricter-than-average stance on children's processing."
  },
],
  'poland': [
  {
    q: "What is the role of the Polish UODO (Urząd Ochrony Danych Osobowych)?",
    a: "The President of the Personal Data Protection Office (UODO) is Poland's GDPR supervisory authority, replacing the former GIODO under the 2018 Polish Data Protection Act. UODO has issued fines including PLN 580,000 (≈€130,000) against T-Mobile Polska (2021) and PLN 2.5 million (≈€580,000) against a debt collector in 2023. UODO is also notable for actively engaging with Polish courts on data subject compensation claims."
  },
  {
    q: "How does Polish law regulate CCTV and biometric data?",
    a: "Poland's 2018 Data Protection Act Article 21(1) requires explicit information notices for CCTV and prohibits processing of biometric data (like fingerprints or face templates) for general employee time-attendance unless strictly necessary. UODO has fined a fitness chain and several schools for unlawful biometric processing, with sanctions reaching PLN 200,000 per violation under Article 89 of the Act."
  },
  {
    q: "Does Poland mandate DPO appointments beyond the GDPR thresholds?",
    a: "The Polish Data Protection Act Article 37 mirrors GDPR thresholds but adds that all public authorities — including smallest municipal offices (urzędy gmin) — must appoint a DPO. UODO maintains a public register of DPOs and requires re-notification when changes occur. UODO has also issued guidance that legal firms and medical providers should designate DPOs due to systematic large-scale processing."
  },
  {
    q: "What are Poland's specific rules on direct marketing?",
    a: "Poland's Telecommunications Law Article 172 and the 2018 Act Article 21(2) restrict telemarketing to existing customers (soft opt-in) for 30 days after sale, with express consent required otherwise. UODO fined Yes Telecom PLN 943,000 (≈€210,000) in 2020 for cold-calling without legal basis, and has issued detailed guidance distinguishing GDPR Article 6(1)(f) legitimate interest from Polish Law on Counteracting Unfair Market Practices."
  },
],
  'sweden': [
  {
    q: "What is the role of Sweden's IMY (Integritetsskyddsmyndigheten)?",
    a: "Sweden's data protection authority was renamed IMY in 2021 (formerly Datainspektionen) to reflect expanded GDPR responsibilities under the Data Protection Act 2018:218. IMY has issued notable fines including SEK 525 million (≈€58 million) against Spotify (2023) for unlawful processing of user data and inadequate transparency, and SEK 200 million against Google in 2022 for failing to delete search results under the right to erasure."
  },
  {
    q: "What is Sweden's camera permit system under the 2018:218 Act?",
    a: "Sweden uniquely requires a camera permit (kameratillstånd) from the County Administrative Board (Länsstyrelsen) for CCTV covering public areas, even for private businesses. The Data Protection Act 2018:218 Chapter 6 maintains this 2003-origin rule with criminal penalties (up to 1 year's imprisonment) for unpermitted surveillance. IMY confirmed in 2023 that workplace cameras monitoring employees require both a permit and GDPR legal basis."
  },
  {
    q: "How does Sweden's law handle public access to official documents vs. privacy?",
    a: "Sweden balances privacy with the 1766 Principle of Public Access to Official Records (offentlighetsprincipen), the world's oldest transparency law. The 2018:218 Act Chapter 7 allows public authorities to disclose personal data in official documents unless exempt, creating unique tension with GDPR Article 15. IMY guidance permits re-use for journalism and research but limits commercial repurposing."
  },
  {
    q: "What is Sweden's stance on the Schrems II decision and US data transfers?",
    a: "IMY has been among Europe's strictest regulators on post-Schrems II compliance, issuing detailed guidance requiring transfer impact assessments (TIAs) and supplementary measures like end-to-end encryption. The Spotify fine in 2023 partially cited inadequate US transfer safeguards, and IMY advised Swedish authorities in 2023 against using Google Workspace without verified SCCs and encryption for certain public sector data."
  },
],
  'belgium': [
  {
    q: "How does Belgium's Data Protection Authority (GBA/APD) operate?",
    a: "Belgium's Gegevensbeschermingsautoriteit (GBA), established under the 2018 Belgian Data Protection Act, has a three-tier structure with a Secretariat, Litigation Chamber, and Knowledge Centre. Notable enforcements include a €600,000 fine against a political party (2020) for illegal voter profiling, and €100,000 against the City of Antwerp for excessive CCTV use. The GBA processed over 11,000 complaints in 2023 alone."
  },
  {
    q: "What is Belgium's national data breach regime under the 2018 Act?",
    a: "Belgium's Data Protection Act Article 30 implements GDPR Article 33 but adds a 72-hour notification to the GBA, with potential fines of up to €20 million or 4% of global turnover. Belgium also requires notification of breaches involving electronic communications networks under the 2022 amendment transposing the EECC, with the Belgian Institute for Postal Services and Telecommunications (BIPT) as a co-regulator."
  },
  {
    q: "How does Belgium regulate political microtargeting and elections?",
    a: "Following the 2018 Cambridge Analytica fallout, Belgium's 2018 Act Article 12 requires explicit consent for political profiling, and the GBA fined the Vlaams Belang party €60,000 in 2022 for using unlawfully obtained phone numbers. The Belgian Electoral Code (2020) further bans political microtargeting based on sensitive data within 30 days of elections."
  },
  {
    q: "What is Belgium's stance on cookies and dark patterns?",
    a: "The GBA's 2022 recommendation on dark patterns prohibits pre-ticked boxes, hidden 'reject' buttons, and consent fatigue tactics. The Belgian Data Protection Act Article 130 allows fines up to €1 million per violation for cookie violations, and the GBA fined several real estate websites a combined €150,000 in 2023 for non-compliant cookie walls."
  },
],
  'turkey': [
  {
    q: "What does Turkey's KVKK Law 6698 require for lawful processing?",
    a: "Turkey's Kişisel Verilerin Korunması Kanunu (KVKK, Law No. 6698, in force since April 2016) requires a legal basis from Article 5 — including explicit consent (açık rıza), contract necessity, or legitimate interest — for any processing. Unlike the GDPR, Turkish law treats consent as a 'declaration of intent' that must be in writing or electronic form and revocable at any time. The KVKK Board (Kişisel Verileri Koruma Kurulu) imposes administrative fines up to TRY 18 million (≈€530,000 / $575,000) for violations as of 2024."
  },
  {
    q: "Does Turkey require data localisation or registration of processing?",
    a: "Yes — Turkey's distinctive feature is mandatory data registration (VERBİS) for entities processing more than 50,000 records annually or with annual turnover above a threshold. Article 18 KVKK also requires localisation for processing sensitive data abroad: the Turkish Board must authorise the destination country, and certain sectoral laws (banking, telecom) impose stricter local storage rules. Non-compliance can trigger fines up to TRY 9 million (≈€265,000)."
  },
  {
    q: "What enforcement actions has the KVKK Board taken against big tech?",
    a: "The Turkish KVKK Board fined Meta TRY 4.8 million (≈€140,000) in 2022 and a further TRY 1.7 million in 2023 for unlawful data sharing between Instagram and Facebook, plus WhatsApp consent issues. The Board also fined TikTok TRY 5 million for data transfer violations. Turkey's breach notification rule (72-hour to KVKK under Article 13) has led to over 800 breach reports annually since 2020."
  },
  {
    q: "How does Turkey's KVKK compare to the GDPR on data subject rights?",
    a: "Turkey provides GDPR-aligned rights (access, rectification, erasure, portability, objection) under Articles 11-15 KVKK. Differences include a shorter erasure response period (30 days vs GDPR's 30-60 day range), no explicit automated decision-making prohibition in the original text, and narrower 'sensitive data' categories. The KVKK Board issued guidelines in 2023 clarifying that genetic and biometric data qualify as sensitive."
  },
],
  'switzerland': [
  {
    q: "What changed in Switzerland's revised FADP that entered into force in September 2023?",
    a: "The revised Federal Act on Data Protection (revFADP, in force 1 September 2023) modernised Switzerland's 1992 law to near-GDPR alignment. New features include mandatory DPO for large-scale processing (Article 10), a 72-hour breach notification rule to the FDPIC (Article 24), and explicit rights to data portability. Fines can reach CHF 250,000 (≈€260,000 / $290,000) for criminal violations, with criminal liability for executives."
  },
  {
    q: "What is the role of Switzerland's FDPIC?",
    a: "The Federal Data Protection and Information Commissioner (FDPIC, currently Adrian Lobsiger) supervises federal and cantonal processing. The FDPIC cannot directly impose administrative fines under the revFADP — unlike the GDPR — but can issue recommendations and refer cases to prosecutors. The FDPIC also oversees adequacy and is recognised as adequate by the EU since 2000, allowing free EU-Swiss data flows."
  },
  {
    q: "How does Switzerland handle cross-border data transfers?",
    a: "The revFADP Article 16 permits transfers to countries with 'adequate' protection — the EU/EEA, Andorra, and certain others recognised by the Federal Council. For non-adequate countries, Swiss controllers must use the Federal Council's model SCCs (adopted 2023) or BCRs, with mandatory transfer risk assessments post-Schrems II. The FDPIC's 2023 guidance treats the EU-US Data Privacy Framework as adequate for Switzerland automatically."
  },
  {
    q: "Does Switzerland require a Data Protection Officer under the revFADP?",
    a: "The revFADP Article 10 requires designation of a DPO only when controllers or processors conduct 'extensive profiling' or large-scale processing of sensitive data — narrower than the GDPR's criteria. The DPO must have expertise and report to top management, but cannot face dismissal for performing DPO duties. Switzerland's cantons can impose stricter DPO requirements, and several (Zurich, Geneva) have done so for public sector entities."
  },
],
  'norway': [
  {
    q: "How does Norway's Personal Data Act 2018 implement GDPR despite non-EU membership?",
    a: "Norway, as an EEA member, transposed the GDPR via the Personal Data Act 2018:15 (Personopplysningsloven), effective July 2018. The Act mirrors GDPR Articles 1-91 with EEA-specific adaptations such as references to EFTA Surveillance Authority oversight instead of the European Commission. Norway retains a separate healthcare-specific statute (Patient Records Act 2018) for medical data."
  },
  {
    q: "What is the role of Norway's Datatilsynet?",
    a: "The Datatilsynet (Norwegian Data Protection Authority) enforces the Act with powers to impose fines up to €10 million or 2% of global turnover — slightly below the GDPR maximums for certain infringements. Notable actions include a NOK 1.4 million (≈€125,000) fine against a municipality for unlawful CCTV in schools and a 2023 ruling against Grindr requiring it to stop sharing user data with advertising networks without explicit consent."
  },
  {
    q: "What is Norway's stance on cookies and behavioural advertising?",
    a: "The Datatilsynet was an early adopter of strict cookie enforcement, issuing in 2022 an enforcement notice against Grindr for unlawful sharing of precise location data with third-party adtech — the first European action against a dating app. Norway's Marketing Control Act also bans dark patterns, and the Datatilsynet has coordinated with Sweden and the Netherlands on joint adtech investigations since 2023."
  },
  {
    q: "How does Norway approach AI and facial recognition?",
    a: "The Datatilsynet's 2023 AI guidance prohibits real-time facial recognition in public spaces without specific statutory authorisation. Norway has suspended police use of live facial recognition pending legislative framework, and the Datatilsynet fined the Norwegian state railways NSB NOK 500,000 in 2022 for testing facial recognition ticketing without legal basis under Article 9 GDPR."
  },
],
  'russia': [
  {
    q: "What does Russia's Federal Law 152-FZ require for personal data processing?",
    a: "Russia's Federal Law No. 152-FZ 'On Personal Data' (in force since 2006, last amended 2022) requires operators to obtain consent (except in narrow legal-basis cases), designate a 'person responsible for personal data processing' (roughly a DPO), and maintain a register of processing with Roskomnadzor. Russian law treats all data subjects equally — there is no enhanced protection for children beyond general consent requirements."
  },
  {
    q: "What is Russia's data localisation requirement?",
    a: "Article 18(5) of 152-FZ, in force since September 2015, requires that the initial collection and storage of Russian citizens' personal data must occur in databases located physically in Russia. Foreign operators (e.g., LinkedIn, Twitter) have been blocked by Roskomnadzor for non-compliance. LinkedIn was blocked in November 2016 and remains inaccessible, while Meta/Facebook was officially blocked in March 2022 alongside Twitter."
  },
  {
    q: "What enforcement powers does Roskomnadzor have?",
    a: "Roskomnadzor (Federal Service for Supervision of Communications, Information Technology and Mass Media) can impose administrative fines under the Administrative Code Article 13.11 — up to RUB 6 million (≈€60,000 / $65,000) per violation for legal entities, doubled for repeat offences. In December 2021, Roskomnadzor fined Google RUB 7.2 billion (≈€85 million) for repeated failures to delete illegal content, Russia's largest data-related fine to date."
  },
  {
    q: "How does Russia's 2022 'foreign agents' law affect data protection?",
    a: "Following the 2022 amendments to Federal Law 255-FZ and 327-FZ, organisations designated 'foreign agents' (иностранный агент) face additional reporting obligations to the Ministry of Justice, including personal data of founders and donors. Roskomnadzor can require service providers to share user data with security services under SORM-2 surveillance framework. Several VPN providers withdrew from Russia after refusing to comply with data-sharing orders in 2022-2023."
  },
],
  'albania': [
  {
    q: "What is Albania's new Law 124/2024 on personal data protection?",
    a: "Albania's Law No. 124/2024 'On the Protection of Individuals in the Processing of Personal Data' entered into force in October 2024, replacing the 1999 law and aligning Albania with GDPR standards as part of EU accession reforms. It establishes the Information and Data Protection Commissioner (IDP) as the supervisory authority and introduces GDPR-equivalent fines up to ALL 30 million (≈€280,000 / $300,000) or 4% of annual turnover."
  },
  {
    q: "Does Albania require a Data Protection Officer under Law 124/2024?",
    a: "Yes — mirroring GDPR Article 37, Law 124/2024 Article 41 requires DPO appointment for public authorities, large-scale systematic monitoring, and large-scale processing of sensitive data. The DPO must have expert knowledge and report directly to top management. Albania's previous law required a 'Data Protection Officer' only for high-risk sectors; the 2024 law significantly expands this obligation."
  },
  {
    q: "What are Albania's rules on cross-border data transfers?",
    a: "Albania's Law 124/2024 permits transfers to countries with adequacy recognition by the Albanian IDP Commissioner — currently the EU, EEA, and Council of Europe Convention 108+ signatories. For non-adequate countries, controllers must use Albanian-model SCCs (issued 2024) or BCRs, plus transfer impact assessments. Albania is a party to Convention 108+ (modernised 2022), binding it to similar protections."
  },
  {
    q: "How does Albanian law handle data breach notification?",
    a: "Law 124/2024 Article 36 requires controllers to notify the IDP Commissioner within 72 hours of becoming aware of a personal data breach, with affected individuals notified without undue delay if high risk is involved. The previous 1999 law had no breach notification requirement, making this a major new compliance obligation. Failure to notify can trigger administrative fines up to ALL 10 million (≈€95,000)."
  },
],
  'andorra': [
  {
    q: "What is Andorra's Qualified Law 29/2021 on personal data protection?",
    a: "Andorra's Llei Qualificada 29/2021 ('Qualified Law') on Personal Data Protection entered into force in February 2022, replacing the 2003 law and aligning the principality with GDPR standards. It is called 'qualified' because under Andorra's Constitution, certain rights-related laws require a two-thirds parliamentary majority. The Andorran Data Protection Agency (APDA) enforces the law with fines up to EUR 1 million ($1.1 million) or 4% of annual turnover."
  },
  {
    q: "What is the role of the APDA in Andorra?",
    a: "The Andorran Data Protection Agency (Agència de Protecció de Dades d'Andorra, APDA) is the independent supervisory authority under Qualified Law 29/2021. The APDA can investigate, issue warnings, impose fines, and authorise international transfers. Andorra has been recognised as adequate by the EU since 2010 (Commission Decision 2010/625/EC), allowing personal data flows from the EU without additional safeguards."
  },
  {
    q: "What are Andorra's rules on data subject rights?",
    a: "Qualified Law 29/2021 Articles 15-21 grant data subjects access, rectification, erasure, restriction, portability, and objection rights, similar to GDPR Articles 15-21. The law also provides explicit rights regarding automated decision-making (Article 22) including profiling. APDA processed over 300 complaints in 2023, mainly involving banking and telecommunications sectors — significant given Andorra's status as a financial centre."
  },
  {
    q: "Does Andorra require data breach notification?",
    a: "Yes. Qualified Law 29/2021 Article 35 requires controllers to notify the APDA within 72 hours of becoming aware of a personal data breach, with affected individuals notified when high risk exists. The law applies extraterritorially to entities processing Andorran residents' data in Andorra — important for Andorran banks and digital service providers. Failure to notify can result in administrative fines up to EUR 300,000."
  },
],
  'ukraine': [
  {
    q: "What is Ukraine's Law 2297-VI on personal data protection?",
    a: "Ukraine's Law No. 2297-VI 'On Personal Data Protection' (in force since January 2011, last amended 2023) governs personal data processing. The Ukrainian Parliament Commissioner for Human Rights (Ombudsman) supervises enforcement through the Department for Personal Data Protection. Following Ukraine's EU candidate status (2022), the law is being aligned with the GDPR, with a major reform draft submitted to parliament in 2024."
  },
  {
    q: "What are Ukraine's data localisation and cross-border transfer rules?",
    a: "Article 8 of Law 2297-VI requires Ukrainian citizens' personal data transferred abroad to be protected at a level 'not lower' than in Ukraine. Transfers to non-adequate countries require explicit consent or contractual safeguards. Following Russia's 2022 invasion, Ukraine tightened data localisation for state registries, requiring storage on servers physically located in Ukraine with backup copies in EU member states for security reasons."
  },
  {
    q: "How does the Ukrainian Ombudsman enforce data protection during martial law?",
    a: "The Ukrainian Parliament Commissioner for Human Rights (Ombudsman, currently Dmytro Lubinets) enforces Law 2297-VI through inspections, mandatory state registration of data processing (Article 6), and administrative fines under Code of Administrative Offences Article 188-39 — up to UAH 8,500 (≈€190 / $210) for individuals, UAH 17,000 for officials. During martial law (since February 2022), the Ombudsman has issued guidance permitting some derogations for security-related processing."
  },
  {
    q: "How has the war affected Ukrainian data protection law?",
    a: "Following Russia's invasion, Ukraine adopted emergency amendments (2022-2023) allowing broader processing of personal data for national security, military needs, and identifying war crimes. The Diia mobile app became a major platform for citizen-state data exchange, processing ID documents and military registration. The Ombudsman issued guidance in 2023 requiring all war-related processing to maintain proportionality and post-war deletion, balancing security with Article 8 ECHR commitments."
  },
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
    q: "What are the maximum fines under Brazil's LGPD and who enforces them?",
    a: "Brazil's Lei Geral de Proteção de Dados (LGPD, Law No. 13,709/2018) is enforced by the Autoridade Nacional de Proteção de Dados (ANPD). The maximum administrative fine is 2% of the offending organization's revenue in Brazil, excluding taxes, capped at R$50 million (approximately US$10 million) per infraction. ANPD began issuing sanctioning fines only after August 1, 2021, when the sanctions provisions took effect, and has since levied significant penalties including a R$14.6 million fine against Serasa (reduced on appeal) and a R$16.6 million fine against TIM Brasil in 2023 for failing to respond to data subject requests."
  },
  {
    q: "Does Brazil's LGPD require appointing a Data Protection Officer?",
    a: "Yes. Article 41 of the LGPD requires every controller (natural person or legal entity) to appoint an 'encarregado' (Data Protection Officer), whose identity and contact information must be publicly disclosed. The encarregado is responsible for accepting communications from the ANPD and data subjects, providing further information, guiding employees and contractors, and executing other duties set by the controller. Small-sized processing agents are exempt under ANPD's Resolution No. 7/2021, and the role can be internal or external."
  },
  {
    q: "What makes Brazil's LGPD unique in terms of lawful bases for processing?",
    a: "The LGPD lists ten legal bases for processing personal data in Article 7 — including consent, contract, legal duty, public policy, studies by research entities, exercise of rights, life protection, public safety, and the unusual 'proteção do crédito' (credit protection) basis. This credit-protection basis is largely unique to Brazil and allows credit bureaus and financial institutions to process data for credit assessments without separate consent, reflecting the influence of Serasa/SPC-style credit scoring systems in Brazilian commerce."
  },
  {
    q: "What are Brazil's breach notification requirements under the LGPD?",
    a: "Article 48 of the LGPD requires the controller to communicate a security incident that may create risk or relevant harm to data subjects to both the ANPD and the affected data subject within a 'reasonable time' (prazo razoável). ANPD's Resolution No. 15/2024 later specified a 3-business-day deadline to notify the ANPD (with a possibility of extension) and requires a detailed incident report. Data subjects must be informed of the risks, measures taken, and recommended protective actions."
  },
],
  'canada': [
  {
    q: "How does Canada's fragmented federal-provincial data protection system work?",
    a: "Canada's privacy landscape is divided between the federal PIPEDA (Personal Information Protection and Electronic Documents Act), enforced by the Office of the Privacy Commissioner (OPC), and substantially-similar provincial laws — notably Quebec's Law 25 (formerly Bill 64), Alberta's Personal Information Protection Act (PIPA), and British Columbia's PIPA. PIPEDA applies to commercial activities across Canada except in provinces that have passed 'substantially similar' legislation; organizations subject to Quebec Law 25, Alberta PIPA, or BC PIPA are governed by those laws instead. Each province has its own privacy commissioner — Quebec's Commission d'accès à l'information (CAI), the Office of the Information and Privacy Commissioner of Alberta (OIPC Alberta), and the OIPC for British Columbia."
  },
  {
    q: "What are the maximum penalties under PIPEDA for knowingly breaching the law?",
    a: "Under section 16.1 of PIPEDA (added in 2018 by the Digital Privacy Act), knowing violations — including failing to report a breach involving a 'real risk of significant harm' (RROSH) or failing to maintain records of breaches — can result in fines up to CAD $100,000 per offence, prosecuted by summary conviction. Notably, the OPC itself cannot levy these fines; it must refer matters to the Public Prosecution Service of Canada, which is one reason PIPEDA enforcement has been criticized as weaker than the GDPR model."
  },
  {
    q: "What does Quebec's Law 25 add beyond PIPEDA?",
    a: "Quebec's Law 25 (passed September 22, 2021, with phased implementation through 2024) imposes requirements stricter than PIPEDA, including a mandatory Data Protection Officer designation (effective 2022), mandatory privacy impact assessments for projects involving personal information, mandatory incident notification to the CAI within a 'reasonable time' (with an industry benchmark of 72 hours), and new governance obligations around automated decision-making and de-identification. Maximum fines under Quebec's Act can reach CAD $25 million or 4% of worldwide turnover (whichever is greater) — penalties aligned with GDPR-style deterrence."
  },
  {
    q: "When must a Canadian organization report a data breach under PIPEDA?",
    a: "PIPEDA requires organizations to notify affected individuals and the OPC of any breach of security safeguards involving personal information that poses a 'real risk of significant harm' (RROSH) as soon as feasible after determining the breach poses such a risk, and to keep breach records. The RROSH assessment considers the sensitivity of the data and the probability of harm (e.g., identity theft, financial loss, humiliation). Alberta's PIPA has a similar notification regime, and Quebec's Law 25 additionally requires CAI notification even where harm may not be significant."
  },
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
    q: "Why is Argentina considered a 'GDPR-adequate' country and what does that mean?",
    a: "Argentina was the first Latin American country to receive an EU adequacy finding, granted by European Commission Decision C(2003)1731 of June 30, 2003, on the basis of Law No. 25,326 (2000) and its implementing Decree 1558/2001. This means personal data can flow from the EU/EEA to Argentina without additional safeguards such as Standard Contractual Clauses, making Argentina a common data-processing nearshore destination for European companies. The adequacy finding has been periodically reviewed, and Argentina has been updating its law through the pending Bill on the Protection of Personal Data (announced in 2022) to align more closely with the GDPR and ensure continued adequacy after the CJEU Schrems II ruling."
  },
  {
    q: "What is the 'habeas data' action in Argentina and how does it relate to data protection?",
    a: "Argentina's Constitution (Article 43, second paragraph) enshrines the 'habeas data' action, which allows any individual to file a judicial proceeding to access records containing their personal data held by public or private registries, learn of their use and disclosure, and demand rectification, updating, or destruction of inaccurate or unlawful data. Law 25,326 operationalizes habeas data procedurally (Articles 33-43), giving data subjects a direct judicial remedy that complements the administrative enforcement by the Agencia de Acceso a la Información Pública (AAIP). Habeas data actions are summary and free of charge, and have been used in notable cases against credit bureaus and online directories."
  },
  {
    q: "What fines can the AAIP impose under Argentina's Law 25,326?",
    a: "Under Law 25,326 (as amended) and Decree 1558/2001, the Agencia de Acceso a la Información Pública (AAIP) can impose sanctions including warnings, suspension from the Registry of Databases, fines ranging from ARS 1,001 to ARS 100,000 (adjusted annually by the AAIP's disposition, which has multiplied nominal figures substantially), and total or partial closure of files. In practice, the AAIP has applied fines in cases such as the 2019 sanction against Mercado Libre and cases against credit bureaus, although the static fine cap (not linked to revenue) has been criticized as insufficient deterrent for large companies, prompting reform proposals to introduce turnover-based fines."
  },
  {
    q: "Does Argentina require appointing a Data Protection Officer?",
    a: "Argentina introduced a DPO requirement through AAIP Disposition 9/2018 (effective 2019), which obliges certain entities — particularly those processing sensitive data at scale, public bodies, and those engaged in large-scale credit, financial, or health data processing — to designate a 'Responsable de Tratamiento de Datos Personales' or privacy officer. Unlike the GDPR's universal DPO threshold, Argentina's requirement is targeted: entities must self-assess whether they meet the criteria and register their DPO with the AAIP's National Registry of Personal Data Databases (RNPDP)."
  },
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
    q: "What is the maximum fine Colombia's SIC can impose under Statutory Law 1581 of 2012?",
    a: "Under Statutory Law 1581 of 2012 (Article 23), the Superintendencia de Industria y Comercio (SIC) can impose fines of up to 2,000 current legal monthly minimum wages (SMMLV — Salario Mínimo Legal Mensual Vigente). With the 2024 SMMLV at COP $1,300,000, this means a theoretical maximum fine of COP $2.6 billion (approximately US$650,000) per infraction, with fines being imposed per violation and cumulative across affected data subjects in some cases, allowing the SIC to reach higher aggregate totals in major enforcement actions."
  },
  {
    q: "What are some notable enforcement actions by Colombia's SIC?",
    a: "The SIC has actively enforced Statutory Law 1581, with notable sanctions including fines against Telefónica Móviles Colombia (Claro) for failing to safeguard customer data, sanctions against credit bureaus Datacrédito and CIFIN for unauthorized data processing, and a 2021 COP $62 million fine against Interbolsa. The SIC has also used its authority to suspend processing activities and require deletion of data, as in cases against direct marketing firms that processed data without lawful basis."
  },
  {
    q: "Does Colombia require registering databases with the SIC?",
    a: "Yes. Under Decree 1377 of 2013 (Articles 12-13), all public and private entities acting as data controllers must register their databases with the National Registry of Databases (Registro Nacional de Bases de Datos — RNBD) maintained by the SIC. Registration must be updated annually and includes details such as the controller's identity, the purpose of each database, whether sensitive data is processed, and the mechanisms available for data subjects to exercise their habeas data rights. Failure to register can result in sanctions under Article 23 of Law 1581."
  },
  {
    q: "What are the cross-border data transfer rules under Colombian law?",
    a: "Under Article 26 of Statutory Law 1581 of 2012 and Chapter VII of Decree 1377 of 2013, international transfers of personal data require the data subject's explicit, prior, and informed consent, unless an exception applies (such as transfers to financial or medical authorities for their statutory functions, transfers between related companies for internal purposes, or transfers to countries providing an adequate level of protection). The destination country is presumed adequate if it has a data protection authority comparable to Colombia's, but in practice the SIC evaluates adequacy on a case-by-case basis, and contracts with GDPR-style safeguards are commonly used to bridge the gap."
  },
],
  'peru': [
  {
    q: "What are the maximum fines Peru's ANPDP can impose under Law 29733?",
    a: "Under Law No. 29733 (Personal Data Protection Law, 2011, effective 2013) and its implementing regulation (Supreme Decree 003-2013-JUS), the National Authority for Personal Data Protection (ANPDP — Autoridad Nacional de Protección de Datos Personales), operating within the Ministry of Justice, can impose fines of up to 100 UIT (Unidad Impositiva Tributaria). With the 2024 UIT set at S/ 5,350, the maximum aggregate fine is approximately S/ 535,000 (about US$143,000), divided into three sanctioning tiers (minor, serious, and very serious infractions) ranging from 0.5 to 100 UIT."
  },
  {
    q: "Does Peru require a Data Protection Officer under Law 29733?",
    a: "Peru's framework does not impose a universal DPO requirement like the GDPR; instead, Law 29733 requires controllers to designate a 'persona designada' (designated person) responsible for handling data subject requests and serving as a contact point with the ANPDP. Public-sector entities and large-scale processors are de facto expected to have a designated privacy function, but the law does not prescribe specific qualifications or independence guarantees for this role as the GDPR does for DPOs."
  },
  {
    q: "What are Peru's rules for processing sensitive personal data?",
    a: "Under Article 7 of Law 29733, 'sensitive data' — defined to include biometric, genetic, health, sexual life, ideological/political opinions, union membership, and racial/ethnic data — may only be processed when explicitly authorized by the data subject in writing or when required by law for medical or health purposes by health professionals under professional secrecy. Unlike ordinary personal data, sensitive data cannot be processed based on implied consent, and the ANPDP can impose the highest-tier fines (up to 100 UIT) for unauthorized sensitive data processing."
  },
  {
    q: "How does Peru handle cross-border data transfers?",
    a: "Article 14 of Law 29733 requires that international transfers of personal data be made only to countries that provide an adequate level of protection, with adequacy determined by the ANPDP. In the absence of a formal adequacy list (Peru has not published a comprehensive country list like the EU's), transfers are commonly authorized through the data subject's explicit consent, contractual clauses incorporating Law 29733's principles, or binding corporate rules for intra-group transfers. The ANPDP has issued guidance (e.g., Directiva de Transferencias Internacionales) clarifying acceptable safeguards."
  },
],
  'uruguay': [
  {
    q: "Why is Uruguay considered GDPR-adequate and how does this affect data transfers?",
    a: "Uruguay was declared 'adequate' by the European Commission under Implementing Decision 2012/484/EU of August 21, 2012, making it the first South American country to receive this status on the basis of Law No. 18,331 (2008) and Decree No. 414/009. The adequacy finding, confirmed after a 2018 review, means personal data can flow freely from the EU/EEA to Uruguay without Standard Contractual Clauses or other safeguards — a key advantage for Uruguay's growing IT outsourcing and business process outsourcing sector. The Unidad Reguladora y de Control de Datos Personales (URCDP) is the supervisory authority."
  },
  {
    q: "What fines can Uruguay's URCDP impose under Law 18,331?",
    a: "Under Article 31 of Law 18,331, the Unidad Reguladora y de Control de Datos Personales (URCDP) can impose sanctions including warnings, fines of up to 2,000 Unidades Indexadas (UI) per infraction, suspension of database registration, and closure of files. With the UI indexed for inflation (one UI was approximately UYU 5.07 in early 2024, indexed to the consumer price index), the maximum fine reaches roughly UYU 10,000 (about US$250) — a relatively low amount that has been criticized as insufficient, prompting discussions in Uruguay's Congress (e.g., the pending 2022 reform bill) to introduce turnover-based fines aligned with the GDPR."
  },
  {
    q: "Does Uruguay's data protection law require a Data Protection Officer?",
    a: "Uruguay's Law 18,331 does not impose a universal GDPR-style DPO requirement, but Decree 414/009 requires controllers to designate a representative ('representante') before the URCDP for matters of personal data protection, with the representative's details published in the General Registry of Personal Data Protection maintained by the URCDP. The 2022 reform bill under consideration in Uruguay's General Assembly would strengthen this requirement to align more closely with the GDPR's DPO regime, including qualification, independence, and reporting duties."
  },
  {
    q: "What are Uruguay's rules on data breach notification?",
    a: "Unlike the GDPR's explicit 72-hour regime, Uruguay's Law 18,331 does not contain a specific breach notification provision, though Article 16 generally requires controllers to adopt security measures and notify the URCDP of significant security incidents. The URCDP has issued guidance recommending notification within a 'reasonable time' (with a 72-hour benchmark mirroring the GDPR) and the pending 2022 reform bill would formalize a 72-hour notification window to the URCDP and affected data subjects — a key step toward maintaining EU adequacy after the Schrems II judgment."
  },
],
  'ecuador': [
  {
    q: "When did Ecuador's LOPDP take effect and who enforces it?",
    a: "Ecuador's Ley Orgánica de Protección de Datos Personales (LOPDP) was published in the Official Registry on May 18, 2021, with most substantive obligations phased in over two years — becoming fully enforceable on May 18, 2023. The Superintendencia de Protección de Datos Personales (SPDP) was established as the independent supervisory authority, with the first Superintendent appointed in 2023, marking the first time Ecuador had a dedicated data protection regulator (previously, oversight was split between the Defensoría del Pueblo and the constitutional habeas data action)."
  },
  {
    q: "What are the maximum fines under Ecuador's LOPDP?",
    a: "Under Article 81 of the LOPDP, the Superintendencia de Protección de Datos Personales (SPDP) can impose fines of up to 1,000 unified basic salaries (salarios básicos unificados). With Ecuador's 2024 unified basic salary at US$460, this translates to a maximum fine of approximately US$460,000 per infraction — notably denominated in US dollars since Ecuador dollarized its economy. For repeat or very serious infractions, fines can reach up to 1,500 unified basic salaries (about US$690,000), and additional sanctions can include suspension of processing activities and database deletion orders."
  },
  {
    q: "Does Ecuador's LOPDP require a Data Protection Officer?",
    a: "Yes. Article 16 of the LOPDP requires controllers (and processors, where designated by the controller) to appoint a 'Delegado de Protección de Datos' (DPO) whose functions mirror the GDPR Article 39 role, including advising the controller, monitoring compliance, and serving as contact point with the SPDP and data subjects. The DPO requirement is mandatory for public entities and for private entities whose core activities involve large-scale or systematic processing of personal data (including sensitive data), and the DPO must be registered with the SPDP's public registry."
  },
  {
    q: "What is the constitutional habeas data action in Ecuador and how does it complement the LOPDP?",
    a: "Ecuador's Constitution (Article 20) recognizes the constitutional 'habeas data' action, allowing any individual to access databases containing their personal information, know its source, purpose, and recipients, and demand correction or deletion of inaccurate or unauthorized data. Article 87 of the LOPDP preserves this constitutional remedy as a complementary path to administrative enforcement by the SPDP, allowing data subjects to file a judicial habeas data action within 60 days of the controller's response (or 30 days of silence). Habeas data judgments can order immediate rectification and, in some cases, indemnification."
  },
],
  'panama': [
  {
    q: "Why are Panama's data protection fines denominated in US dollars?",
    a: "Panama's Law No. 81 of 2019 (effective March 2021) sets administrative fines in US dollars — from US$1,000 to US$100,000 per infraction — reflecting Panama's unique economic status as a dollarized economy (the Panamanian balboa is pegged 1:1 to the US dollar and US currency circulates as legal tender). This USD-denomination is distinctive in Latin America, where most data protection fines are tied to local indexed units or minimum wages, and it provides clarity for international businesses operating in Panama's large financial services and free-trade zones (Colón Free Zone, Panama Pacifico)."
  },
  {
    q: "Who enforces Panama's Law 81 of 2019?",
    a: "Law 81 of 2019 initially designated the Autoridad Nacional de Transparencia y Acceso a la Información (ANTAI) as the authority responsible for personal data protection oversight, with the law also contemplating the eventual creation of a dedicated Autoridad de Protección de Datos Personales. ANTAI's responsibilities include maintaining the registry of databases and codes of conduct, handling data subject complaints, and imposing sanctions under Article 53 of Law 81, though in practice enforcement has been limited due to ANTAI's broader transparency mandate and resource constraints."
  },
  {
    q: "Does Panama require a Data Protection Officer under Law 81?",
    a: "Yes. Article 12 of Law 81 of 2019 requires every data controller to designate a 'Encargado de Seguridad' (Security Officer) responsible for the security of personal data and ensuring compliance with the law, with the officer's identity and contact details registered with ANTAI. This role functions as a hybrid DPO/security officer and is mandatory regardless of the size of the controller (unlike the GDPR's risk-based thresholds), although small businesses can apply for simplified compliance under the regulatory decrees (Decreto Ejecutivo No. 285 of 2021)."
  },
  {
    q: "What are Panama's cross-border data transfer rules under Law 81?",
    a: "Article 41 of Law 81 permits international transfers of personal data only to countries that provide an 'adequate' level of protection, with adequacy determined by ANTAI based on the destination country's legislation, international commitments, and sectoral rules. Where the destination country is not deemed adequate, transfers may proceed based on the data subject's explicit consent, contractual clauses incorporating Law 81's principles, or binding corporate rules — mirroring the GDPR's transfer toolkit. Panama's status as a regional financial hub means the regime is particularly relevant for cross-border banking, insurance, and maritime sector transfers."
  },
],
  'jamaica': [
  {
    q: "When did Jamaica's Data Protection Act take effect and who enforces it?",
    a: "Jamaica's Data Protection Act, 2020 entered into force on December 1, 2023 (with phased commencement allowing for transition), making Jamaica one of the most recent Caribbean jurisdictions to implement comprehensive data protection legislation. The Act is enforced by the Information Commissioner, who heads the Office of the Information Commissioner (OIC) — an independent statutory body separate from the existing Access to Information Act regime. The first Information Commissioner was appointed in 2023, and the OIC has issued guidance on registration, breach notification, and codes of practice."
  },
  {
    q: "What are the maximum penalties under Jamaica's Data Protection Act?",
    a: "The Data Protection Act, 2020 imposes significant criminal and administrative penalties: controllers who knowingly or recklessly process personal data without lawful basis, fail to register with the OIC (where required), or breach notification duties can face fines up to JMD $5 million (approximately US$32,000) or imprisonment for up to 5 years (Summary conviction), or fines up to JMD $100 million (about US$640,000) on indictment. For breaches of the duty to notify the OIC and data subjects of a personal data breach within 72 hours (where feasible), penalties include fines up to JMD $1 million or 12 months' imprisonment on summary conviction."
  },
  {
    q: "Does Jamaica require a Data Protection Officer?",
    a: "Yes — Jamaica's regime is unusual in the Caribbean for its relatively broad DPO requirement. Under Section 12 of the Data Protection Act, every data controller must designate a 'Data Protection Officer' (or equivalent) responsible for advising the controller on compliance, monitoring internal data protection practices, and serving as the contact point with the OIC and data subjects. There is no size-based exemption (unlike the GDPR's threshold), though the Act allows a Data Protection Officer to be an existing employee or external contractor, and public sector bodies must designate DPOs separately."
  },
  {
    q: "What is Jamaica's breach notification regime under the Data Protection Act?",
    a: "Section 36 of the Data Protection Act, 2020 requires controllers to notify the Information Commissioner of a personal data breach within 72 hours of becoming aware of it (where the breach is likely to result in a risk to the rights and freedoms of data subjects). Where the breach is likely to result in a high risk to those rights, controllers must also notify affected data subjects without undue delay, communicating the nature of the breach, the likely consequences, and the measures taken or proposed. Failure to notify can trigger fines of up to JMD $1 million or imprisonment for up to 12 months on summary conviction, or up to JMD $5 million / 5 years on indictment."
  },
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
    q: "What are the maximum penalties under South Africa's POPIA, and how has the Information Regulator enforced them?",
    a: "Section 107 of the Protection of Personal Information Act 4 of 2013 (POPIA) permits administrative fines up to ZAR 10 million, while criminal offences under section 100 carry imprisonment of up to 10 years, a fine, or both. The Information Regulator imposed its first major administrative fine of ZAR 5 million on Dis-Chem Pharmacies in July 2023 for failing to implement adequate safeguards during a data breach affecting roughly 3.6 million records, and it has since issued enforcement notices against Liberty Holdings and the Department of Justice and Constitutional Development."
  },
  {
    q: "Does POPIA require the appointment of a Data Protection Officer?",
    a: "POPIA uses the term 'Information Officer' rather than DPO, building on the Promotion of Access to Information Act (PAIA). Under the 2018 POPIA Regulations, every private body must designate and register an Information Officer (and any deputy) with the Information Regulator, submit an annual compliance report, and serve as the contact point with the regulator. Public bodies rely on their PAIA-designated Information Officers, who must also discharge POPIA obligations and may delegate functions to deputy Information Officers."
  },
  {
    q: "How does POPIA regulate cross-border transfers of personal information?",
    a: "Section 72 of POPIA prohibits the transfer of personal information to a foreign third party unless the recipient is subject to a law, binding corporate rule, or contract that provides an 'adequate' level of protection, or unless one of the limited exceptions applies (consent, contract performance, public interest, or legal claim). The Information Regulator has not yet published an 'adequate countries' list, so most South African exporters rely on contractual safeguards, GDPR adequacy, or data subject consent. Section 72 also extends to juristic persons (companies), reflecting POPIA's broader scope compared to the GDPR."
  },
  {
    q: "What is the breach notification deadline under POPIA?",
    a: "Section 22 of POPIA requires responsible parties to notify the Information Regulator and affected data subjects 'as soon as reasonably possible' after discovering a compromise of personal information where there is a reasonable likelihood of harm. The Regulations require notification using the prescribed form, including the nature of the breach, the Identity/contact details of the responsible party, and steps taken or planned to mitigate. Although POPIA does not specify a fixed 72-hour deadline like the GDPR, the Information Regulator has signalled that undue delay could itself constitute an interference with data subject rights."
  }
],
  'kenya': [
  {
    q: "What was the Oppo Kenya enforcement, and what fines can the ODPC impose?",
    a: "In May 2023, the Office of the Data Protection Commissioner (ODPC) fined Oppo Kenya KES 5 million (approximately USD 35,000) for processing customer personal data without consent and failing to implement adequate security measures — one of the ODPC's most prominent enforcement actions to date. Under section 63 of the Data Protection Act 2019, the ODPC may impose administrative fines of up to KES 5 million, or in the case of undertakings with annual turnover above KES 5 million, up to 1% of annual turnover, whichever is lower."
  },
  {
    q: "Is appointment of a Data Protection Officer mandatory in Kenya?",
    a: "Yes, section 24 of the Data Protection Act 2019 requires every data controller and data processor — irrespective of size — to appoint a Data Protection Officer (DPO) who must be registered with the ODPC. The DPO must have expert knowledge of data protection law and practice, may be a staff member or a contracted service provider, and is statutorily protected from dismissal or penalty for performing their functions. They serve as the contact point with the ODPC and with data subjects exercising their rights."
  },
  {
    q: "What are the data controller registration requirements in Kenya?",
    a: "Section 18 of the Data Protection Act 2019, operationalised by the Data Protection (General) Regulations 2021, requires data controllers and processors above prescribed thresholds to register with the ODPC. Registration is mandatory for entities with annual turnover above KES 5 million or those processing data above defined volume thresholds, with annual renewal. Operating without registration is an offence carrying fines up to KES 5 million or imprisonment up to 10 years, or both."
  },
  {
    q: "How does Kenya regulate international transfers of personal data?",
    a: "Section 50 of the Data Protection Act 2019 permits cross-border transfers only where the recipient is subject to a law, binding scheme, or contract providing comparable safeguards, or where the data subject has consented, or under limited exceptions such as contract performance, public interest, or legal claims. The Data Protection (General) Regulations 2021 require controllers to notify the ODPC of recurring transfers and to conduct a Transfer Impact Assessment before transferring data to countries without recognised adequate protection."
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
    q: "What are the maximum penalties under Ghana's Data Protection Act 2012?",
    a: "Section 145 of the Data Protection Act 2012 (Act 843) imposes a fine of up to 250 penalty units (approximately GHS 3,000) or imprisonment for up to two years, or both, for processing personal data without registration. More serious offences — such as selling personal data, unauthorised disclosure, or breach of security obligations — carry fines up to 5,000 penalty units (approximately GHS 60,000) or imprisonment of up to 10 years. The Data Protection Commission may also impose administrative penalties under its 2023 compliance directives."
  },
  {
    q: "Is appointment of a Data Protection Officer mandatory in Ghana?",
    a: "Yes, section 28 of the Data Protection Act 2012 requires every data controller and processor — regardless of size or sector — to appoint a personal data protection officer (sometimes called the data protection supervisor), who must be registered with the Data Protection Commission (DPC). The DPO is responsible for ensuring compliance, liaising with the Commission, and serving as the point of contact for data subjects. The DPO can be a staff member or an external consultant, and their contact details must be publicly available."
  },
  {
    q: "What is the registration requirement for data controllers in Ghana?",
    a: "Section 18 of the Data Protection Act 2012 requires all data controllers — public, private, and non-profit — to register with the Data Protection Commission before processing personal data. Registration must be renewed annually and the register is public, with categories including data controller type, purpose of processing, and intended recipients. Operating without registration is an offence under section 145 carrying fines up to GHS 3,000 or imprisonment up to two years."
  },
  {
    q: "Does Ghana restrict cross-border transfers of personal data?",
    a: "Section 98 of the Data Protection Act 2012 prohibits the transfer of personal data outside Ghana unless the recipient country is subject to a law or binding contract that provides an adequate level of protection, or unless one of the exceptions applies (consent, contract performance, public interest, legal claim). The DPC has not yet published an adequacy list, so exporters typically rely on contractual safeguards. The Commission has discretion to prohibit specific transfers where it identifies undue risk to data subjects."
  }
],
  'morocco': [
  {
    q: "What is the status of EU adequacy for Morocco under Law 09-08?",
    a: "Although Morocco's Law 09-08 (enacted in 2009) is partially modelled on the EU's former Directive 95/46/EC and has been recognised by the European Commission as providing an 'adequate' framework in certain EU-Morocco bilateral instruments, Morocco has not received a standalone GDPR adequacy decision under Article 45. Transfers from the EU to Morocco therefore typically rely on Standard Contractual Clauses, Binding Corporate Rules, or derogations under Article 49 GDPR. The Commission Nationale de Contrôle de la Protection des Données à Caractère Personnel (CNDP) continues to advocate for a full adequacy assessment."
  },
  {
    q: "Does Morocco require the appointment of a Data Protection Officer?",
    a: "Article 23 of Law 09-08 requires every data controller — public or private — to appoint a 'correspondant à la protection des données' (internal correspondent / DPO), who must be approved and registered with the CNDP. The DPO must be of Moroccan nationality or hold a residence permit, must have relevant expertise, and serves as the contact point with the CNDP and data subjects. The CNDP can refuse the appointment of a DPO if it considers the candidate lacks the necessary qualifications."
  },
  {
    q: "How does Morocco's CNDP authorisation vs declaration system work?",
    a: "Law 09-08 distinguishes between two compliance regimes: a 'declaration' regime for standard processing (made via the CNDP's online portal before processing begins) and a prior 'authorisation' regime for sensitive processing — including biometric data, genetic data, health data, and certain automated processing for public security. The CNDP issues authorisations following a review that may include consultation with the relevant sectoral regulator, and publishes decisions in the Official Gazette. Processing without the required declaration or authorisation is an offence."
  },
  {
    q: "What are the penalties for violations of Morocco's Law 09-08?",
    a: "Article 51 of Law 09-08 imposes imprisonment of one month to one year and/or a fine of MAD 2,000–200,000 for offences such as processing without declaration or authorisation, unauthorised disclosure of personal data, or unlawful collection. More serious offences — particularly processing sensitive data without consent — attract penalties at the upper end of the scale. The CNDP can also issue formal warnings, suspend processing operations, and refer cases to the public prosecutor."
  }
],
  'tanzania': [
  {
    q: "When did Tanzania's Personal Data Protection Act 2022 come into force, and what penalties apply?",
    a: "The Personal Data Protection Act, 2022 was published in the Government Gazette on 28 April 2023 and most provisions commenced on 1 May 2023, establishing the Personal Data Protection Commission (PDPC). Under section 86, the PDPC may impose administrative fines of up to TZS 5 million or 5% of the data controller's annual turnover for the preceding financial year, whichever is greater. Criminal offences — including unauthorised processing of sensitive data — carry imprisonment of up to seven years or fines up to TZS 5 million, or both."
  },
  {
    q: "Is appointment of a Data Protection Officer mandatory in Tanzania?",
    a: "Yes, section 32 of the Personal Data Protection Act 2022 requires every data controller and data processor — public or private — to appoint a Data Protection Officer (DPO) registered with the PDPC. The DPO must possess expert knowledge of data protection law and practice, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with the Commission and with data subjects exercising their rights."
  },
  {
    q: "How does Tanzania regulate cross-border transfers of personal data?",
    a: "Section 26 of the Personal Data Protection Act 2022 prohibits the transfer of personal data outside Tanzania unless the recipient country provides an 'adequate' level of protection — assessed by the PDPC — or unless one of the exceptions applies (consent, contract performance, public interest, legal claim, or vital interests of the data subject). Where the destination country is not on the PDPC's adequacy list, the controller must rely on contractual safeguards approved by the PDPC or seek prior authorisation. Transfers to non-adequate countries without authorisation attract the Act's maximum penalties."
  },
  {
    q: "What are the data subject rights under Tanzania's Personal Data Protection Act 2022?",
    a: "Part IV of the Act confers a comprehensive set of data subject rights, including the right to be informed, the right of access, the right to rectification, the right to erasure, the right to object to processing (including for direct marketing), and the right not to be subject to a decision based solely on automated processing. Data subjects may lodge complaints with the PDPC, which has authority to investigate, mediate, and impose administrative penalties. Controllers must respond to access requests within 30 days."
  }
],
  'uganda': [
  {
    q: "What are the maximum penalties under Uganda's Data Protection and Privacy Act 2019?",
    a: "Section 89 of the Data Protection and Privacy Act 2019 (Act 3 of 2019) provides for fines up to UGX 4.8 million (approximately USD 1,300) or 2% of the data controller's annual gross revenue, whichever is greater, for unauthorised processing or breach of security obligations. Certain offences — including unauthorised disclosure of personal data — also carry imprisonment of up to three years or a fine of UGX 4.8 million, or both. The Personal Data Protection Office (PDPO) can also issue compliance notices and suspension orders."
  },
  {
    q: "Does Uganda require the appointment of a Data Protection Officer?",
    a: "Yes, section 12 of the Data Protection and Privacy Act 2019 requires every data controller and data processor to appoint a Data Protection Officer (DPO) registered with the PDPO. The DPO may be a staff member or external contractor, must possess expert knowledge of data protection, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with the PDPO, data subjects, and other controllers, and must oversee compliance, impact assessments, and breach notifications."
  },
  {
    q: "What is the registration requirement for data controllers in Uganda?",
    a: "Section 8 of the Data Protection and Privacy Act 2019 requires data controllers and processors to register with the Personal Data Protection Office (PDPO) before processing personal data, with renewal periods determined by the PDPO. Registration categories depend on the volume of data and the sector, and registration details are published in a public register maintained by the PDPO. Operating without registration is an offence under section 89, attracting fines of up to UGX 4.8 million or 2% of annual gross revenue, or imprisonment up to three years."
  },
  {
    q: "How does Uganda regulate cross-border transfers of personal data?",
    a: "Section 10 of the Data Protection and Privacy Act 2019 prohibits the transfer of personal data outside Uganda unless the recipient country has adequate data protection laws, the data subject has consented, or one of the exceptions applies (contract performance, public interest, legal claim). The PDPO has not yet published an adequacy list, so most exporters rely on contractual safeguards or data subject consent. Unauthorised transfers attract the same penalties as unauthorised processing — up to 2% of annual turnover or imprisonment up to three years."
  }
],
  'zambia': [
  {
    q: "When did Zambia's Data Protection Act No. 3 of 2021 commence, and what penalties apply?",
    a: "The Data Protection Act No. 3 of 2021 was assented to by President Edgar Lungu on 29 March 2021 and commenced on 1 November 2021, establishing the Data Protection Commission (DPC). Under section 99, criminal offences — including unauthorised processing of sensitive data, breach of security, and unlawful disclosure — carry imprisonment of up to 10 years or a fine of up to ZMW 10 million (approximately USD 380,000), or both. The DPC can also impose administrative fines and issue compliance notices."
  },
  {
    q: "Is appointment of a Data Protection Officer mandatory in Zambia?",
    a: "Yes, section 24 of the Data Protection Act No. 3 of 2021 requires every data controller and data processor — public or private — to appoint a Data Protection Officer (DPO) registered with the DPC. The DPO must have expert knowledge of data protection, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They are responsible for compliance monitoring, breach notification, and serving as the contact point with the Commission and data subjects."
  },
  {
    q: "How does Zambia regulate cross-border transfers of personal data?",
    a: "Section 56 of the Data Protection Act No. 3 of 2021 prohibits the transfer of personal data outside Zambia unless the recipient country provides an 'adequate' level of protection as determined by the DPC, or unless one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the DPC's adequacy list, exporters must rely on contractual safeguards approved by the Commission. Unauthorised cross-border transfers constitute a criminal offence under section 99, attracting fines up to ZMW 10 million or imprisonment up to 10 years."
  },
  {
    q: "What is the breach notification deadline under Zambia's Data Protection Act?",
    a: "Section 27 of the Act requires data controllers to notify the DPC of any personal data breach within 72 hours of becoming aware of it, and to communicate the breach to affected data subjects without undue delay where it is likely to result in a risk to their rights and freedoms. The notification must include the nature of the breach, the categories and approximate number of data subjects and records concerned, the likely consequences, and the measures taken or proposed. Failure to notify is an offence under section 99."
  }
],
  'ethiopia': [
  {
    q: "When was Ethiopia's Personal Data Protection Proclamation 1321/2024 adopted, and what is its scope?",
    a: "The Personal Data Protection Proclamation No. 1321/2024 was approved by the House of Peoples' Representatives on 14 May 2024 and published in the Official Gazette, marking Ethiopia's first comprehensive data protection law. The Proclamation applies to all processing of personal data carried out in Ethiopia, and to controllers or processors established outside Ethiopia that process personal data of data subjects located in Ethiopia where the processing relates to offering goods or services or monitoring behaviour. It is modelled on the GDPR, with elements reflecting Ethiopia's continental commitments under the African Union Malabo Convention."
  },
  {
    q: "Who is the supervisory authority for data protection in Ethiopia?",
    a: "The Proclamation designates the Ethiopian Communications Authority (ECA) as the supervisory authority responsible for monitoring and enforcing compliance, supported by a dedicated Personal Data Protection Directorate established within the ECA. The ECA's powers include maintaining the public register of data controllers and processors, issuing binding decisions, imposing administrative fines, approving DPO appointments, and authorising cross-border transfers. The ECA also works in cooperation with the National Intelligence and Security Service and the Information Network Security Administration (INSA) on cybersecurity matters."
  },
  {
    q: "Does Ethiopia require the appointment of a Data Protection Officer?",
    a: "Yes, the Proclamation requires data controllers and processors of 'significant importance' — a threshold to be defined by the ECA's implementing regulations — to appoint a Data Protection Officer (DPO). The DPO must have expert knowledge of data protection law, must report to the highest level of management, and may not be dismissed or penalised for performing their duties. Smaller entities are not strictly required to appoint a DPO but must designate a contact person for the ECA and data subjects."
  },
  {
    q: "How does Ethiopia regulate cross-border transfers of personal data?",
    a: "The Proclamation permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the ECA, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the ECA's adequacy list, exporters must rely on appropriate safeguards — including Standard Contractual Clauses or Binding Corporate Rules — approved by the ECA. Transfers in the public interest require specific authorisation, and unauthorised transfers attract administrative fines and possible criminal prosecution."
  }
],
  'angola': [
  {
    q: "What penalties apply under Angola's Law 22/11 on Personal Data Protection?",
    a: "Law 22/11 of 17 June 2011 provides for administrative fines of up to AOA 100 million (approximately USD 110,000) for serious violations by data controllers or processors. Criminal offences — including unauthorised disclosure of personal data and unlawful cross-border transfer — also carry imprisonment of up to two years or fines. The Agência de Proteção de Dados (APD) has authority to issue compliance notices, suspend processing operations, and impose administrative penalties proportionate to the severity of the offence and the controller's turnover."
  },
  {
    q: "Does Angola impose data localisation requirements under Law 22/11?",
    a: "Yes, Article 9 of Law 22/11 imposes a strict data localisation requirement — personal data of Angolan residents must be stored on servers physically located in Angola, unless the controller obtains prior authorisation from the APD for cross-border storage. The APD grants authorisation only where the recipient country provides an adequate level of protection or where contractual safeguards are in place. This localisation requirement has been a major compliance challenge for international groups operating in Angola, particularly in the banking and telecoms sectors."
  },
  {
    q: "Does Angola require the appointment of a Data Protection Officer?",
    a: "Article 17 of Law 22/11 requires every data controller — public or private — to designate a person responsible for personal data protection (sometimes called the 'encarregado de proteção de dados' or DPO), who must be registered with the APD and serve as the contact point with the regulator and data subjects. The DPO must have appropriate expertise, may be a staff member or external contractor, and is responsible for ensuring compliance, monitoring internal practice, and overseeing breach notification."
  },
  {
    q: "What is the registration requirement for data controllers in Angola?",
    a: "Article 16 of Law 22/11 requires data controllers to register their processing operations with the APD's National Register of Personal Data Processing before processing begins, unless an exemption applies. Registration covers the controller's identity, the purposes of processing, the categories of data subjects and personal data, the recipients, and the intended cross-border transfers. The register is public and the APD can refuse registration where it identifies that processing would violate the law."
  }
],
  'benin': [
  {
    q: "What is the Benin Digital Code 2017 and how does it regulate data protection?",
    a: "The Digital Code (Act No. 2017-20 of 26 April 2017) consolidates Benin's data protection framework into a single law, replacing the former 2004 data protection regime. The Code is modelled on the GDPR and EU's Convention 108, and covers electronic communications, cybersecurity, e-commerce, and personal data protection. It established the Agence de Protection des Données Personnelles (APDP) as the supervisory authority, with broad powers to authorise processing, conduct investigations, and impose administrative penalties."
  },
  {
    q: "What are the penalties under Benin's Digital Code 2017?",
    a: "The Digital Code imposes administrative fines of up to XOF 100 million (approximately USD 165,000) for serious violations by data controllers or processors. Criminal offences — including unauthorised processing, unlawful disclosure, and breach of security — also carry imprisonment of one to five years and fines of XOF 1–10 million. The APDP can issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Benin require the appointment of a Data Protection Officer?",
    a: "Yes, the Digital Code requires every data controller — public or private — to appoint a Data Protection Officer (DPO), known in French as the 'correspondant à la protection des données', who must be registered with the APDP. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the APDP and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "How does Benin regulate cross-border transfers of personal data?",
    a: "The Digital Code permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the APDP, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the APDP's adequacy list, exporters must rely on contractual safeguards approved by the APDP — typically Standard Contractual Clauses based on EU models. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'burkina-faso': [
  {
    q: "What is Burkina Faso's Law 001-2021/AN and how does it update the previous 2004 framework?",
    a: "Law 001-2021/AN on the Protection of Personal Data was adopted on 26 January 2021 and published in the Official Gazette on 1 March 2021, replacing the 2004 Law 010-2004/AN. The 2021 law modernises Burkina Faso's regime by aligning with the GDPR, expanding data subject rights, introducing breach notification obligations, and strengthening the powers of the Commission de l'Informatique et des Libertés (CIL). It also incorporates the African Union's Malabo Convention principles and updates rules on cross-border transfers, automated decision-making, and direct marketing."
  },
  {
    q: "What are the penalties under Burkina Faso's Law 001-2021/AN?",
    a: "Article 156 of Law 001-2021/AN provides for administrative fines of up to XOF 100 million (approximately USD 165,000) for serious violations, with criminal penalties including imprisonment of one to five years and fines of XOF 1–10 million for offences such as unauthorised processing, unlawful disclosure, and breach of security. The CIL can also issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Burkina Faso require the appointment of a Data Protection Officer?",
    a: "Article 49 of Law 001-2021/AN requires every data controller — public or private — to appoint a Data Protection Officer (DPO), referred to as the 'correspondant à la protection des données personnelles', who must be registered with the CIL. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the CIL and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "What is the role of Burkina Faso's CIL?",
    a: "The Commission de l'Informatique et des Libertés (CIL), restructured under the 2021 law, is the supervisory authority responsible for monitoring compliance, authorising processing operations (particularly for sensitive data), maintaining the public register of controllers, and imposing administrative fines. The CIL also has investigative powers, can issue compliance notices, and may refer criminal cases to the public prosecutor. It works with sectoral regulators — including the Telecommunications and Postal Regulator (ARCEP) — and represents Burkina Faso in regional data protection cooperation."
  }
],
  'cameroon': [
  {
    q: "What is Cameroon's Law 2024/017 and when was it enacted?",
    a: "Law No. 2024/017 of 26 December 2024 on the Protection of Personal Data was enacted in December 2024, replacing the 2010 framework (Law 2010/012). The 2024 law modernises Cameroon's regime by aligning with the GDPR and the African Union Malabo Convention, expanding data subject rights, introducing mandatory breach notification, and establishing the National Commission for the Protection of Personal Data (CNILP) as the supervisory authority. Implementation regulations are being developed throughout 2025."
  },
  {
    q: "What are the penalties under Cameroon's Law 2024/017?",
    a: "Law 2024/017 provides for administrative fines imposed by the CNILP of up to XAF 100 million (approximately USD 165,000) for serious violations, and criminal penalties including imprisonment of one to five years and fines of XAF 1–10 million for offences such as unauthorised processing, unlawful disclosure of personal data, and breach of security obligations. The CNILP can also issue compliance notices, suspend processing operations, and refer cases to the public prosecutor."
  },
  {
    q: "Does Cameroon require the appointment of a Data Protection Officer?",
    a: "Law 2024/017 requires every data controller — public or private — to appoint a Data Protection Officer (DPO), referred to in French as the 'délégué à la protection des données', who must be registered with the CNILP. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the Commission and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "How does Cameroon regulate cross-border transfers of personal data under Law 2024/017?",
    a: "Law 2024/017 permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the CNILP, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the CNILP's adequacy list, exporters must rely on contractual safeguards — typically Standard Contractual Clauses based on EU models — approved by the Commission. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'senegal': [
  {
    q: "What are the penalties under Senegal's Law 2008-12 on Data Protection?",
    a: "Law 2008-12 of 25 January 2008 imposes criminal penalties — including imprisonment of one month to five years and fines of XOF 100,000–10 million (approximately USD 165–16,500) — for offences such as unauthorised processing, unlawful disclosure of personal data, and breach of security obligations. The Commission des Données Personnelles (CDP) can also issue compliance notices, suspend processing operations, and impose administrative fines. The law was supplemented in 2016 by Decree 2016-973 which established the CDP as a fully functioning independent authority."
  },
  {
    q: "Does Senegal require the appointment of a Data Protection Officer?",
    a: "Article 28 of Law 2008-12 requires every data controller — public or private — to appoint a 'correspondant à la protection des données' (DPO), who must be registered with the CDP. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the Commission and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "How does Senegal regulate cross-border transfers of personal data?",
    a: "Article 50 of Law 2008-12 permits cross-border transfers of personal data only where the recipient country provides an 'adequate' level of protection as determined by the CDP, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the CDP's adequacy list, exporters must rely on contractual safeguards approved by the Commission. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  },
  {
    q: "What is the role of Senegal's CDP?",
    a: "The Commission des Données Personnelles (CDP), established by Decree 2016-973 of 30 November 2016, is the supervisory authority responsible for monitoring compliance, authorising processing operations (particularly for sensitive data), maintaining the public register of controllers, and imposing administrative fines. The CDP has investigative powers, can issue compliance notices, and may refer criminal cases to the public prosecutor. It also represents Senegal in regional cooperation through the Network of African Data Protection Authorities (RAIPDC)."
  }
],
  'cote-divoire': [
  {
    q: "What is Côte d'Ivoire's Law 2013-450 and which regulator supervises it?",
    a: "Law 2013-450 of 19 December 2013 on the Protection of Personal Data is the principal data protection statute, modelled on the EU's Directive 95/46/EC and the OECD Privacy Guidelines. The supervisory authority is the Personal Data Protection Authority — operating within the broader Telecommunications and ICT Regulatory Authority (ARTCI) — through a dedicated Personal Data Protection Committee (Comité d'Experts pour la Protection des Données, CE-PD). The CE-PD has authority to authorise processing, conduct investigations, and impose administrative penalties."
  },
  {
    q: "What are the penalties under Côte d'Ivoire's Law 2013-450?",
    a: "Law 2013-450 imposes administrative fines of up to XOF 100 million (approximately USD 165,000) for serious violations, alongside criminal penalties including imprisonment of one to five years and fines of XOF 1–10 million for offences such as unauthorised processing, unlawful disclosure, and breach of security obligations. The ARTCI/CE-PD can also issue compliance notices, suspend processing operations, and refer cases to the public prosecutor."
  },
  {
    q: "Does Côte d'Ivoire require the appointment of a Data Protection Officer?",
    a: "Article 31 of Law 2013-450 requires every data controller — public or private — to appoint a 'correspondant à la protection des données' (DPO), who must be registered with the CE-PD. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the Authority and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "How does Côte d'Ivoire regulate cross-border transfers of personal data?",
    a: "Article 78 of Law 2013-450 permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the CE-PD, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the CE-PD's adequacy list, exporters must rely on contractual safeguards approved by the Authority — typically Standard Contractual Clauses based on EU models. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'tunisia': [
  {
    q: "What changes did Tunisia's 2024 reform introduce to the 2004 data protection framework?",
    a: "Organic Act 2024-54 of 23 September 2024 substantially amended the original Organic Act 2004-63 of 27 July 2004 on the Protection of Personal Data, aligning Tunisian law more closely with the GDPR. The 2024 reform expanded data subject rights (including the right to portability and to object to automated decision-making), introduced mandatory breach notification within 72 hours, strengthened the powers of the Instance Nationale de Protection des Données Personnelles (INPDP), and added specific rules on cross-border transfers, sensitive data, and children's data."
  },
  {
    q: "What are the penalties under Tunisia's data protection law?",
    a: "The reformed Organic Act imposes administrative fines of up to TND 1 million (approximately USD 320,000) for serious violations, alongside criminal penalties including imprisonment of one to five years and fines of TND 1,000–50,000 for offences such as unauthorised processing, unlawful disclosure, and breach of security. The INPDP can also issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Tunisia require the appointment of a Data Protection Officer?",
    a: "Yes, the reformed Organic Act requires every data controller — public or private — to appoint a 'délégué à la protection des données' (DPO), who must be registered with the INPDP. The DPO must have appropriate expertise, may be a staff member or external contractor, and serves as the contact point with the Authority and data subjects. They are responsible for ensuring compliance, monitoring internal practice, conducting impact assessments, and overseeing breach notification."
  },
  {
    q: "How does Tunisia regulate cross-border transfers of personal data?",
    a: "The reformed Organic Act permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the INPDP, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the INPDP's adequacy list, exporters must rely on contractual safeguards approved by the Authority — typically Standard Contractual Clauses based on EU models. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'botswana': [
  {
    q: "What is Botswana's Data Protection Act 2024 and how does it differ from the previous 2018 law?",
    a: "The Data Protection Act 2024 was assented to by President Mokgweetsi Masisi in February 2024, replacing the Data Protection Act 2018 (which had not yet entered into force). The 2024 Act modernises Botswana's framework by aligning with the GDPR, the African Union Malabo Convention, and the SADC Model Law on Data Protection. It establishes the Information and Data Protection Commission (IDPC) as the supervisory authority with broader enforcement powers and introduces mandatory breach notification, expanded data subject rights, and explicit rules on cross-border transfers."
  },
  {
    q: "What are the penalties under Botswana's Data Protection Act 2024?",
    a: "The 2024 Act imposes administrative fines of up to BWP 1 million (approximately USD 75,000) for serious violations, alongside criminal penalties including imprisonment of up to five years or fines of up to BWP 1 million for offences such as unauthorised processing, unlawful disclosure, and breach of security. The IDPC can also issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Botswana require the appointment of a Data Protection Officer?",
    a: "Yes, the 2024 Act requires every data controller — public or private — to appoint a Data Protection Officer (DPO), who must be registered with the IDPC. The DPO must have expert knowledge of data protection law and practice, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with the Commission and with data subjects exercising their rights."
  },
  {
    q: "How does Botswana regulate cross-border transfers of personal data?",
    a: "The 2024 Act permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the IDPC, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the IDPC's adequacy list, exporters must rely on contractual safeguards approved by the Commission. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'zimbabwe': [
  {
    q: "What is Zimbabwe's Cyber and Data Protection Act 2021, and how does it combine cyber and data protection?",
    a: "The Cyber and Data Protection Act 2021 (Act 12 of 2021) was assented to by President Mnangagwa on 1 December 2021 and commenced in 2022, combining cybersecurity regulation and data protection in a single statute. The Act designates the Postal and Telecommunications Regulatory Authority of Zimbabwe (POTRAZ) as the data protection authority, with responsibility for monitoring compliance, authorising processing, and imposing administrative penalties. It is modelled on the GDPR and the African Union Malabo Convention, and includes provisions on cybercrime, electronic communications, and digital evidence."
  },
  {
    q: "What are the penalties under Zimbabwe's Cyber and Data Protection Act 2021?",
    a: "Section 19 of the Act imposes administrative fines of up to USD 5,000 (Zimbabwe uses multi-currency regime) or imprisonment of up to 10 years, or both, for offences such as unauthorised processing of personal data, unlawful disclosure, and breach of security. The Act also criminalises specific cyber-related offences — including unauthorised access, data interference, and computer-related fraud — with maximum sentences of 10–35 years' imprisonment. POTRAZ can also issue compliance notices, suspend processing, and impose additional administrative penalties."
  },
  {
    q: "Does Zimbabwe require the appointment of a Data Protection Officer?",
    a: "Yes, section 12 of the Act requires every data controller — public or private — to appoint a Data Protection Officer (DPO), who must be registered with POTRAZ. The DPO must have expert knowledge of data protection, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with POTRAZ, data subjects, and other controllers, and must oversee compliance, impact assessments, and breach notifications."
  },
  {
    q: "How does Zimbabwe regulate cross-border transfers of personal data?",
    a: "Section 16 of the Act permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by POTRAZ, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the POTRAZ adequacy list, exporters must rely on contractual safeguards approved by the Authority. Unauthorised cross-border transfers constitute a criminal offence under section 19, attracting fines or imprisonment up to 10 years."
  }
],
  'seychelles': [
  {
    q: "What is Seychelles' Data Protection Act 2023 and when did it commence?",
    a: "The Data Protection Act 2023 was enacted on 28 July 2023, replacing the earlier Data Protection Act 2003 and aligning Seychelles' regime with the GDPR and the African Union Malabo Convention. The Act modernises the framework by expanding data subject rights (including rights of access, rectification, erasure, portability, and objection to automated decision-making), introducing mandatory breach notification, and strengthening the powers of the Information Commissioner as the supervisory authority. Implementation commenced in phases throughout 2024."
  },
  {
    q: "What are the penalties under Seychelles' Data Protection Act 2023?",
    a: "The 2023 Act imposes administrative fines of up to SCR 1 million (approximately USD 75,000) for serious violations by data controllers or processors. Criminal offences — including unauthorised processing, unlawful disclosure, and breach of security — also carry imprisonment of up to five years and fines of up to SCR 500,000. The Information Commissioner can issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Seychelles require the appointment of a Data Protection Officer?",
    a: "Yes, the 2023 Act requires every data controller — public or private — to appoint a Data Protection Officer (DPO), who must be registered with the Information Commissioner. The DPO must have expert knowledge of data protection law and practice, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with the Commissioner and with data subjects exercising their rights."
  },
  {
    q: "How does Seychelles regulate cross-border transfers of personal data?",
    a: "The 2023 Act permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the Information Commissioner, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). Where the destination is not on the Commissioner's adequacy list, exporters must rely on contractual safeguards approved by the Authority. Transfers in the public interest require specific authorisation, and unauthorised transfers attract both administrative fines and criminal penalties."
  }
],
  'mauritius': [
  {
    q: "Does Mauritius have EU adequacy, and what is the legal basis for it?",
    a: "Yes — the European Commission adopted an adequacy decision for Mauritius on 12 December 2018 under Article 45 of the GDPR, recognising the Data Protection Act 2017 (Act 25 of 2017) as providing an essentially equivalent level of personal data protection to the EU. The adequacy decision permits personal data transfers from the EU/EEA to Mauritius without additional contractual safeguards. Mauritius is one of only a few African jurisdictions with full GDPR adequacy, alongside the United Kingdom, and is reviewed periodically by the European Commission."
  },
  {
    q: "What are the penalties under Mauritius' Data Protection Act 2017?",
    a: "Section 45 of the Data Protection Act 2017 provides for administrative fines of up to MUR 1 million (approximately USD 22,000) for serious violations by data controllers or processors. Criminal offences — including unauthorised processing, unlawful disclosure, and breach of security — also carry imprisonment of up to five years. The Data Protection Commissioner (DPC) can also issue compliance notices, suspend processing operations, and impose both administrative and disciplinary sanctions on the controller's representatives."
  },
  {
    q: "Does Mauritius require the appointment of a Data Protection Officer?",
    a: "Yes, section 22 of the Data Protection Act 2017 requires every data controller — public or private — to appoint a Data Protection Officer (DPO), who must be registered with the Data Protection Office (DPO). The DPO must have expert knowledge of data protection law and practice, may be a staff member or external contractor, and is statutorily protected from dismissal or penalty for performing their duties. They serve as the contact point with the DPC and with data subjects exercising their rights."
  },
  {
    q: "How does Mauritius regulate cross-border transfers of personal data?",
    a: "Section 41 of the Data Protection Act 2017 permits cross-border transfers only where the recipient country provides an 'adequate' level of protection as determined by the DPC, or where one of the exceptions applies (consent, contract performance, public interest, legal claim). The DPC maintains an adequacy list, and Mauritius itself benefits from EU adequacy — which simplifies transfers in both directions. Where the destination is not adequate, exporters must rely on contractual safeguards approved by the Commissioner."
  }
],

  // =========================================================
  // OCEANIA COUNTRY FAQs
  // =========================================================
  'australia': [
  {
    q: "What are the 13 Australian Privacy Principles (APPs) and which entities must comply with them?",
    a: "The 13 Australian Privacy Principles (APPs), set out in Schedule 1 of the Privacy Act 1988 (Cth), commenced on 12 March 2014 and replaced the earlier National Privacy Principles and Information Privacy Principles. The APPs govern the collection, use, disclosure, storage, and cross-border transfer of personal information by APP entities — including most private sector organisations with annual turnover above AUD 3 million, all Commonwealth government agencies, and certain smaller entities (e.g., health service providers, traders in personal information). The Office of the Australian Information Commissioner (OAIC) enforces the APPs."
  },
  {
    q: "What is the Notifiable Data Breaches (NDB) scheme in Australia?",
    a: "The NDB scheme under Part IIIC of the Privacy Act 1988 commenced on 22 February 2018 and requires APP entities to notify the OAIC and affected individuals of 'eligible data breaches' — those likely to result in serious harm to individuals whose personal information is involved. Entities must notify as soon as practicable after becoming aware of an eligible breach, normally within 30 days of forming a suspicion. Failure to notify is an 'interference with privacy' attracting civil penalties of up to AUD 50 million per breach for serious or repeated interferences."
  },
  {
    q: "What changes did the Privacy and Other Legislation Amendment Act 2024 introduce?",
    a: "The Privacy and Other Legislation Amendment Act 2024 (passed in November 2024) introduces a statutory tort for serious invasions of privacy — commencing no later than 10 June 2026 — allowing individuals to sue for actionable invasions such as misuse or unauthorised disclosure of private information. The 2024 reforms also strengthened the OAIC's powers to investigate and enforce, introduced a Children's Online Privacy Code (binding on social media and other online services targeting children), created new criminal offences for malicious doxxing, and restricted foreign disclosure of personal information deemed contrary to public interest."
  },
  {
    q: "What are the maximum civil penalties for serious or repeated privacy breaches in Australia?",
    a: "Following the Privacy Legislation Amendment (Enforcement and Other Measures) Act 2022 (commenced 17 December 2022), the maximum civil penalty for serious or repeated interferences with privacy is the greater of AUD 50 million, 30% of the entity's adjusted turnover during the breach period, or three times the benefit obtained from the conduct. Prior to these amendments, the maximum was AUD 2.22 million. The OAIC has used these expanded powers in actions against Optus (2022 data breach) and Medibank (2022 data breach), although the latter matter was also the subject of separate regulatory action."
  }
],
  'new-zealand': [
  {
    q: "What are the 13 Information Privacy Principles (IPPs) under New Zealand's Privacy Act 2020?",
    a: "The Privacy Act 2020 (which commenced 1 December 2020, replacing the Privacy Act 1993) sets out 13 Information Privacy Principles (IPPs) governing the collection, use, disclosure, storage, and cross-border transfer of personal information. IPPs 1–4 govern collection, IPPs 5–8 govern storage and access, IPPs 9–10 govern use, IPPs 11–12 govern disclosure (including cross-border disclosure), and IPP 13 governs unique identifiers. The Office of the Privacy Commissioner (OPC) enforces the IPPs and may issue compliance notices binding on agencies."
  },
  {
    q: "How does New Zealand's IPP 12 regulate cross-border disclosures?",
    a: "IPP 12 — unique to the Privacy Act 2020 — requires that, before an agency discloses personal information to a person or entity in another country, it must take 'reasonable steps' to ensure the recipient is subject to comparable privacy protections, or obtain the individual's authorisation, or otherwise satisfy one of the limited exceptions. This replaced the previous regime where the disclosing agency was deemed to hold the information and remained liable. IPP 12 is particularly significant for cloud service arrangements and offshore business process outsourcing."
  },
  {
    q: "What is New Zealand's mandatory breach notification scheme?",
    a: "Part 6 of the Privacy Act 2020 introduced a mandatory breach notification scheme — requiring agencies to notify the OPC and affected individuals of any privacy breach that has caused or is likely to cause 'serious harm' as soon as practicable after becoming aware of the breach. Failure to notify a notifiable privacy breach is an infringement offence carrying a fine of up to NZD 10,000 for individuals. The OPC has published detailed guidance on assessing 'serious harm' and the notification threshold, with particular focus on breaches involving sensitive data such as health, financial, and biometric information."
  },
  {
    q: "Does New Zealand require agencies to appoint a Privacy Officer?",
    a: "Yes — section 203 of the Privacy Act 2020 requires every 'agency' (a broad term covering public and private sector organisations) to have at least one Privacy Officer responsible for ensuring the agency's compliance with the Act. The Privacy Officer handles data subject access requests, manages breach notifications, liaises with the OPC, and develops internal privacy policies. Unlike the GDPR's DPO role, the New Zealand Privacy Officer need not be independent of the agency's operational structure, but they must be identifiable and contactable."
  }
],
  'papua-new-guinea': [
  {
    q: "Does Papua New Guinea currently have a dedicated data protection law?",
    a: "No — Papua New Guinea does not yet have a dedicated data protection statute. The Data Protection Bill, drafted with assistance from international partners, has been in development since 2018 and is expected to be tabled in Parliament in 2025, though no firm date has been announced. In the absence of a specific law, privacy protection relies on Section 49 of the National Constitution (right to privacy of person and property), common law, the Cybercrime Code Act 2016, and sector-specific rules such as those issued by the Bank of Papua New Guinea and the National Information and Communications Technology Authority (NICTA)."
  },
  {
    q: "What is the expected approach of PNG's draft Data Protection Bill?",
    a: "Based on the consultation drafts circulated in 2022 and 2023, the Data Protection Bill is expected to follow a GDPR-influenced model with provisions on lawful processing, consent, data subject rights (access, rectification, erasure, objection), mandatory breach notification, and cross-border transfer safeguards. The Bill is expected to establish a supervisory authority — likely within NICTA or as a standalone body — and to provide for administrative fines. Implementation is likely to involve a phased commencement period to allow public and private sector entities time to build compliance capacity."
  },
  {
    q: "What privacy protections currently apply in Papua New Guinea pending enactment of the Bill?",
    a: "Pending the Data Protection Bill's enactment, privacy protections in PNG are fragmented. Section 49 of the National Constitution guarantees the right to privacy of person, home, and property. The Cybercrime Code Act 2016 criminalises unauthorised access, data interference, and certain forms of misuse of personal information. Sector-specific rules — including NICTA's consumer protection regulations and the Bank of PNG's prudential guidelines on customer information — impose data security obligations on telecommunications providers and financial institutions. Common law actions for breach of confidence also remain available."
  },
  {
    q: "How should organisations operating in PNG prepare for the anticipated Data Protection Act?",
    a: "Organisations operating in PNG should anticipate a GDPR-influenced regime and begin building compliance capacity — including data mapping, privacy policies, consent mechanisms, breach response procedures, and appointment of a designated privacy contact. Particular attention should be paid to sectoral rules already in force (telecoms, banking, health) and to the Cybercrime Code Act 2016's criminal penalties for unauthorised data access. Engaging with NICTA and monitoring the Department of Information and Communications Technology's consultations on the Bill is advisable, as the final framework may include phased timelines for compliance."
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
