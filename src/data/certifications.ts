export interface CertificationItem {
  id: string;
  name: string;
  code?: string;
  issuer: string;
  issuedDate: string;
  url?: string;
}

export const certifications: CertificationItem[] = [
  {
    id: 'ccar-p',
    name: 'Claude Certified Architect, Professional',
    code: 'CCAR-P',
    issuer: 'Anthropic',
    issuedDate: 'Oct 2026',
    url: 'https://www.credly.com/earner/earned/badge/2d636bda-cb58-4605-9948-e33db97893c3',
  },
  {
    id: 'cca-f',
    name: 'Claude Certified Architect, Foundations',
    code: 'CCA-F',
    issuer: 'Anthropic',
    issuedDate: 'May 2026',
    url: 'https://www.credly.com/earner/earned/badge/595b33c2-fe79-4068-94dd-378341ece16b',
  },
  {
    id: 'aws-cp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    issuedDate: 'Aug 2026',
    url: 'https://www.credly.com/earner/earned/badge/5edf657d-5195-42d9-8944-082829c99473',
  },
  {
    id: 'cognizant-selenium',
    name: 'Cognizant Certified Selenium Practitioner',
    issuer: 'Cognizant',
    issuedDate: 'Nov 2025',
    url: undefined,
  },
];
