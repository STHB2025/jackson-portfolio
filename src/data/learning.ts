export type AlisonCourse = {
  title: string;
  completed: string;
  focus: 'hospitality' | 'financial-markets';
};

export const alisonCourses: AlisonCourse[] = [
  { title: 'Understanding Forex Swing Trading', completed: '20 October 2024', focus: 'financial-markets' },
  { title: 'Day Trading Strategies', completed: '25 September 2024', focus: 'financial-markets' },
  { title: 'Trendline Analysis for Stock Market Investing', completed: '24 September 2024', focus: 'financial-markets' },
  { title: 'Diploma in Hospitality Management', completed: '9 June 2023', focus: 'hospitality' },
  { title: 'Market Analysis: Price Pattern Trading', completed: '29 May 2023', focus: 'financial-markets' },
  { title: 'Master the MetaTrader Platform', completed: '28 May 2023', focus: 'financial-markets' },
];

export type DevelopmentRecord = {
  kind: string;
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
  sourceHref?: string;
  sourceLabel?: string;
};

export const developmentRecords: DevelopmentRecord[] = [
  {
    kind: 'Business development & digital strategy',
    title: 'Arno Deep',
    detail: 'Business Development & Digital Strategy. The public company listing identifies Innocent Jackson in this role.',
    href: '/work/arno-deep/',
    linkLabel: 'Explore Arno Deep',
    sourceHref: 'https://www.linkedin.com/company/arno-deep-pty-ltd/',
    sourceLabel: 'View public company listing',
  },
  {
    kind: 'Founder',
    title: 'Senior Tech Hub',
    detail: 'A founder-led project focused on making everyday technology support clearer and more approachable.',
    href: '/work/senior-tech-hub/',
    linkLabel: 'Explore Senior Tech Hub',
  },
  {
    kind: 'Community involvement',
    title: 'Investec Developer Community',
    detail: 'Community involvement connected to programmable banking, APIs and fintech.',
    sourceHref: 'https://investec.gitbook.io/programmable-banking-community-wiki/community/investec-developers-qrious-puzzle-challenge',
    sourceLabel: 'View public community activity',
  },
];

export const practicalRecords: DevelopmentRecord[] = [
  {
    kind: 'Hospitality leadership & operations',
    title: 'Guest service and hospitality operations',
    detail: 'Portfolio experience across hotel operations, guest relations, front-of-house support, bartending, beverage service and events.',
    href: '/hospitality/',
    linkLabel: 'Explore hospitality experience',
  },
  {
    kind: 'Education programme',
    title: 'Tech Tips Africa',
    detail: 'Practical digital learning and online-safety guidance for everyday technology users.',
    href: '/work/tech-tips-africa/',
    linkLabel: 'Explore Tech Tips Africa',
  },
  {
    kind: 'Technology prototype',
    title: 'PayGuard',
    detail: 'A prototype exploring family review flows with simulated transactions and approval states. It is not connected to a live bank.',
    href: '/work/payguard-prototype/',
    linkLabel: 'Explore the prototype',
  },
];
