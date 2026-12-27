export const learningCategories = [
  { id: 'academic', title: 'Academic Education', intro: 'Formal academic history belongs here when the qualification details and supporting record are ready to share.' },
  { id: 'qualifications', title: 'Professional Qualifications', intro: 'Professional credentials are kept distinct from short courses and practical experience.' },
  { id: 'hospitality', title: 'Hospitality and Service Excellence', intro: 'Service and operations experience provides practical context for customer experience and business work.' },
  { id: 'business', title: 'Business Development and Leadership', intro: 'Venture and project work brings together relationships, service development and practical execution.' },
  { id: 'technology', title: 'Technology, Digital Skills and AI', intro: 'Selected digital learning sits alongside practical technology and education projects.' },
  { id: 'markets', title: 'Financial Markets and Trading Education', intro: 'Completed additional study in financial markets, trading strategies and market analysis.' },
  { id: 'practice', title: 'Independent Learning and Practical Projects', intro: 'Project work is shown as applied practice, separate from formal qualifications.' },
] as const;

export type LearningRecord = {
  category: string;
  kind: string;
  title: string;
  provider: string;
  detail: string;
  completed?: string;
  href?: string;
  linkLabel?: string;
  sourceHref?: string;
  sourceLabel?: string;
};

export const learningRecords: LearningRecord[] = [
  {
    category: 'academic', kind: 'Records note', title: 'Academic education records', provider: 'Supporting details not on file',
    detail: 'No academic transcript or education record was available in the reviewed portfolio files. Academic details can be added when the exact award and supporting record are available.',
  },
  {
    category: 'qualifications', kind: 'Records note', title: 'Professional qualification records', provider: 'Supporting documents not on file',
    detail: 'No professional qualification documents were available for this review. This section keeps formal credentials separate from completed short courses and experience.',
  },
  {
    category: 'hospitality', kind: 'Applied experience', title: 'Hospitality and service excellence in practice', provider: 'Hotel, concierge, bar and café operations',
    detail: 'The existing portfolio describes practical experience across guest service, hotel operations, concierge support, bartending and café operations. This is applied experience, not a course or qualification.',
    href: '/hospitality/', linkLabel: 'Explore hospitality experience',
  },
  {
    category: 'business', kind: 'Business development and digital strategy', title: 'Arno Deep', provider: 'Business Development & Digital Strategy',
    detail: 'The public Arno Deep company listing identifies Innocent Jackson in this role. Project work connects brand development, digital presence and business support.',
    href: '/work/arno-deep/', linkLabel: 'Explore Arno Deep',
    sourceHref: 'https://www.linkedin.com/company/arno-deep-pty-ltd/', sourceLabel: 'View public company listing',
  },
  {
    category: 'business', kind: 'Applied practice', title: 'Business development through venture work', provider: 'Selected portfolio projects',
    detail: 'Project work connects customer experience, partnerships, brand development and practical service presentation.',
    href: '/work/', linkLabel: 'Explore selected work',
  },
  {
    category: 'markets', kind: 'Learning focus', title: 'Financial markets and trading education', provider: 'Additional short-course study',
    detail: 'Completed Alison courses are listed in the dedicated course section. They are additional learning, not professional financial qualifications or evidence of investment expertise.',
  },
  {
    category: 'technology', kind: 'Course completion', title: 'Graphic Design Essentials', provider: 'Canva', completed: '23 March 2025',
    detail: 'Course completion notice recorded in the available review evidence. An original certificate image was not available.',
  },
  {
    category: 'technology', kind: 'Course completion', title: 'AI in the Classroom', provider: 'Canva', completed: '19 March 2025',
    detail: 'Course completion notice recorded in the available review evidence. An original certificate image was not available.',
  },
  {
    category: 'technology', kind: 'Founder and applied practice', title: 'Senior Tech Hub', provider: 'Founder · Digital inclusion and everyday technology education',
    detail: 'A practical project focused on making everyday technology support clearer and more approachable.',
    href: '/work/senior-tech-hub/', linkLabel: 'Explore Senior Tech Hub',
  },
  {
    category: 'technology', kind: 'Community contribution', title: 'Investec Developer Community', provider: 'Contributor',
    detail: 'Community learning and participation connected to programmable banking, APIs and fintech.',
    sourceHref: 'https://investec.gitbook.io/programmable-banking-community-wiki/community/investec-developers-qrious-puzzle-challenge', sourceLabel: 'View public community activity',
  },
  {
    category: 'markets', kind: 'Completed course', title: 'Understanding Forex Swing Trading', provider: 'Alison', completed: '20 October 2024',
    detail: 'Additional learning in financial markets and trading strategies. This course is not presented as a professional financial qualification.',
  },
  {
    category: 'markets', kind: 'Completed course', title: 'Day Trading Strategies', provider: 'Alison', completed: '25 September 2024',
    detail: 'Additional learning in trading strategies. This course is not presented as a professional financial qualification.',
  },
  {
    category: 'markets', kind: 'Completed course', title: 'Trendline Analysis for Stock Market Investing', provider: 'Alison', completed: '24 September 2024',
    detail: 'Additional learning in market analysis. This course is not presented as a professional financial qualification.',
  },
  {
    category: 'hospitality', kind: 'Completed course', title: 'Diploma in Hospitality Management', provider: 'Alison', completed: '9 June 2023',
    detail: 'Completed Alison course, presented here with the title and date supplied. This portfolio does not have a certificate image to display.',
  },
  {
    category: 'markets', kind: 'Completed course', title: 'Market Analysis: Price Pattern Trading', provider: 'Alison', completed: '29 May 2023',
    detail: 'Additional learning in financial markets and market analysis. This course is not presented as a professional financial qualification.',
  },
  {
    category: 'markets', kind: 'Completed course', title: 'Master the MetaTrader Platform', provider: 'Alison', completed: '28 May 2023',
    detail: 'Additional learning about a trading platform. This course is not presented as a professional financial qualification.',
  },
  {
    category: 'practice', kind: 'Practical project', title: 'Tech Tips Africa', provider: 'Digital learning and online safety',
    detail: 'Educational content work that turns everyday technology topics into clear, practical guidance.',
    href: '/work/tech-tips-africa/', linkLabel: 'Explore Tech Tips Africa',
  },
  {
    category: 'practice', kind: 'Prototype', title: 'PayGuard', provider: 'Fintech concept and interface prototype',
    detail: 'A prototype exploring family review flows with simulated transactions and approval states; it is not connected to a live bank.',
    href: '/work/payguard-prototype/', linkLabel: 'Explore the prototype',
  },
];
