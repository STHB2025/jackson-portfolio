export type RecordLink = {
  href: string;
  label: string;
};

export type LearningItem = {
  kind: string;
  title: string;
  institution?: string;
  period?: string;
  status?: string;
  detail?: string;
  credentialId?: string;
  expires?: string;
  links?: RecordLink[];
};

export const academicRecords: LearningItem[] = [
  {
    kind: 'Academic education',
    title: 'Cambridge O Level',
    detail: 'Subjects: English, Food and Nutrition, Integrated Science, Geography, History, Accounts, Mathematics, Human and Social Biology.',
  },
  {
    kind: 'Academic programme',
    title: 'Executive MBA',
    institution: 'Quantic School of Business and Technology',
    period: 'August 2024 to Present',
    status: 'In Progress',
    detail: 'Business Administration and Management, General. Studies focused on innovative business strategies, leadership, entrepreneurship, and foundational business and technology management.',
  },
];

export const trainingRecords: LearningItem[] = [
  {
    kind: 'Professional training',
    title: 'Certificate in Computer Skills',
    institution: 'Appeltech Communication and Computer Training College',
    period: '2005 to 2006',
    detail: 'Microsoft Word, Microsoft Excel, Microsoft Outlook, Microsoft PowerPoint, Internet and Email.',
  },
  {
    kind: 'Professional training',
    title: 'Certificate in Call Centre Inbound and Outbound',
    institution: 'Appeltech Communication and Computer Training College',
    period: '2005 to 2006',
    detail: 'Customer Service, Stress Management, Telephone Etiquette and Communication Skills.',
  },
  {
    kind: 'Computer skills credential',
    title: 'International Computer Driving Licence (ICDL)',
    period: '2005',
  },
  {
    kind: 'University short course · Completed',
    title: 'STU-110: African Artificial Intelligence (AI) Masterclass',
    institution: 'University of South Africa (UNISA)',
    period: 'January 2025',
    status: 'Completed · 29 course activities · 100%',
    detail: 'Practical learning in artificial intelligence tools and techniques, prompt design and integrating AI into applications. Activities included AI projects, collaborative learning and AI prompt engineering challenges.',
  },
];

export const digitalLiteracyAchievements: LearningItem[] = [
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Water: Foundational Terms',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'January 2025',
    detail: 'Foundational digital literacy terminology, internet and technology terms, and interactive learning activities.',
  },
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Millet: Basic Navigation',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'January 2025',
    detail: 'Lesson 02 of STU-300.',
  },
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Digital Literacy Introduction',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'February 2025',
    detail: 'Introduction to digital platforms, online safety, communication tools and basic technical functions. Builds a foundation for helping seniors and others become more confident with technology.',
  },
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Sorghum: Productivity Applications',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'February 2025',
    detail: 'Lesson 03 of STU-300: Microsoft 365, document editing, document creation and practical digital productivity.',
  },
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Sugar: Content Sharing',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'February 2025',
    detail: 'Lesson 04 of STU-300: types of content, sharing through OneDrive, copyright, and legal and ethical considerations of content sharing.',
  },
  {
    kind: 'STU-300 · Digital literacy achievement',
    title: 'Maize: Communication and Collaboration',
    institution: 'University of South Africa / Universiteit van Suid-Afrika · myStudentSkillsHub',
    period: 'February 2025',
    detail: 'Lesson 05 of STU-300: Microsoft Teams, communication, collaboration tools, group projects and 21st-century skills.',
  },
];

export const professionalCertifications: LearningItem[] = [
  {
    kind: 'Professional certification',
    title: 'LinkedIn Content and Creative Design Certification',
    institution: 'LinkedIn',
    period: 'Issued June 2026',
    expires: 'June 2028',
    credentialId: 'oxbjjy4tc2ow',
    links: [{ href: 'https://verify.skilljar.com/c/oxbjjy4tc2ow', label: 'Verify credential' }],
  },
  {
    kind: 'Professional certification',
    title: 'Graphic Design Essentials',
    institution: 'Canva',
    period: 'Issued March 2025',
    credentialId: '7c748c',
    links: [{ href: 'https://www.canva.com/designschool/certification-award/7c748c07-1f81-40e6-a3ab-e660f89bddb0', label: 'Verify credential' }],
  },
  {
    kind: 'Professional certification',
    title: 'AI in the Classroom',
    institution: 'Canva',
    period: 'Issued March 2025',
    credentialId: '601cb9',
  },
  {
    kind: 'Professional certification',
    title: 'Coffee Excellence',
    institution: 'Hausbrandt Trieste 1892 S.p.A.',
    period: 'Issued November 2018',
    links: [{ href: 'https://drive.google.com/file/d/1ZKs2d4oBJfuHQRSF6L-bhJaEylZ-Z3MU/view', label: 'View certificate file' }],
  },
];

export const alisonCourses: LearningItem[] = [
  { kind: 'Completed course', title: 'Understanding Forex Swing Trading', institution: 'Alison', period: '20 October 2024', detail: 'Additional learning in financial markets and trading strategies.' },
  { kind: 'Completed course', title: 'Day Trading Strategies', institution: 'Alison', period: '25 September 2024', detail: 'Additional learning in trading strategies.' },
  { kind: 'Completed course', title: 'Trendline Analysis for Stock Market Investing', institution: 'Alison', period: '24 September 2024', detail: 'Additional learning in market analysis.' },
  { kind: 'Completed course', title: 'Diploma in Hospitality Management', institution: 'Alison', period: '9 June 2023', detail: 'Completed Alison course.' },
  { kind: 'Completed course', title: 'Market Analysis: Price Pattern Trading', institution: 'Alison', period: '29 May 2023', detail: 'Additional learning in financial markets and market analysis.' },
  { kind: 'Completed course', title: 'Master the MetaTrader Platform', institution: 'Alison', period: '28 May 2023', detail: 'Additional learning about a trading platform.' },
];

export const practicalRecords: LearningItem[] = [
  {
    kind: 'Founder · Digital inclusion and everyday technology',
    title: 'Senior Tech Hub',
    detail: 'Founder-led work helping seniors, families and first-time users build confidence with everyday digital tools.',
    links: [{ href: '/work/senior-tech-hub/', label: 'Explore Senior Tech Hub' }],
  },
  {
    kind: 'Business development and digital strategy',
    title: 'Arno Deep',
    detail: 'Business Development & Digital Strategy.',
    links: [
      { href: '/work/arno-deep/', label: 'Explore Arno Deep' },
      { href: 'https://www.linkedin.com/company/arno-deep-pty-ltd/', label: 'View public company listing' },
    ],
  },
  {
    kind: 'Investec Developer Community',
    title: 'Community contributor',
    detail: 'Contributor involvement in community learning around programmable banking, APIs and fintech.',
    links: [{ href: 'https://investec.gitbook.io/programmable-banking-community-wiki/community/investec-developers-qrious-puzzle-challenge', label: 'View public community activity' }],
  },
  {
    kind: 'Hospitality leadership and operations',
    title: 'Guest service and hospitality operations',
    detail: 'Portfolio experience across hotel operations, guest relations, front-of-house support, bartending, beverage service and events.',
    links: [{ href: '/hospitality/', label: 'Explore hospitality experience' }],
  },
  {
    kind: 'Education programme · Digital learning and online safety',
    title: 'Tech Tips Africa',
    detail: 'Practical digital learning and online-safety guidance for everyday technology users.',
    links: [{ href: '/work/tech-tips-africa/', label: 'Explore Tech Tips Africa' }],
  },
  {
    kind: 'Technology prototype · Simulated flows',
    title: 'PayGuard',
    detail: 'A prototype exploring family review flows with simulated transactions and approval states. It is not connected to a live bank or presented as a production-ready product.',
    links: [{ href: '/work/payguard-prototype/', label: 'Explore the prototype' }],
  },
];

