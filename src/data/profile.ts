export interface ProfileData {
  fullName: string;
  displayName: string;
  monogram: string;
  roleTitle: string;
  heroHeadline: string;
  heroSubhead: string;
  heroSupport: string;
  location: string;
  timezone: string;
  workModes: string;
  preferredLocations: string[];
  remoteReadiness: string;
  currentOrganization: string;
  startDateLabel: string;
  email: string;
  links: {
    linkedin: string;
    github: string;
    credly: string;
  };
  photo: string | null;
  photoFallback?: string | null;
  avatar?: string | null;
  avatarFallback?: string | null;
  coreStackSummary: string[];
  aboutHeadline: string;
  aboutPreview: string[];
  aboutExtended: string[];
  versatilityNote: string;
  spokenLanguages: Array<{ language: string; proficiency: string }>;
}

export const profile: ProfileData = {
  fullName: 'K Gokulakrishnan',
  displayName: 'Gokulakrishnan',
  monogram: 'GK',
  roleTitle: 'SDET & AI-Augmented Test Automation Engineer',
  heroHeadline: 'Autonomy isn’t a prompt — it’s an architecture.',
  heroSubhead: 'K Gokulakrishnan — SDET & AI-Augmented Test Automation Engineer.',
  heroSupport:
    'I build AI-assisted QA frameworks and engineer the agentic layer on top — giving them governed autonomy to turn requirements into runtime-verified suites, self-heal breakages, and block bad AI output before a pull request.',
  location: 'Bengaluru, India',
  timezone: 'IST (UTC+5:30)',
  workModes: 'Remote · Hybrid · On-site',
  preferredLocations: ['Bengaluru', 'Coimbatore', 'Kochi', 'Chennai'],
  remoteReadiness: 'Open to Remote, Hybrid & On-site · US / UK / GCC overlap',
  currentOrganization: 'Cognizant',
  startDateLabel: 'July 2024',
  email: 'k.gokul.krishnan.1999@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/gokul-krishnan-062004220/',
    github: 'https://github.com/gokulkrishnan99',
    credly: 'https://www.credly.com/users/gokulakrishnan-k.5da0f100',
  },
  photo: '/images/profile.webp',
  photoFallback: '/images/profile.jpg',
  avatar: '/images/profile-avatar.webp',
  avatarFallback: '/images/profile-avatar.jpg',
  coreStackSummary: [
    'Java',
    'Selenium',
    'REST Assured',
    'Playwright',
    'Python',
    'GitHub Actions',
    'AI Agents',
  ],
  aboutHeadline: 'Clean test architectures underneath. Governed agentic autonomy on top.',
  aboutPreview: [
    'I engineer AI-ready automation frameworks in Java and Python—and build the autonomous agent layer over them to turn specs into verified code, self-heal failures, and guard pull requests.',
    'My approach is grounded in production ownership: delivering multi-application enterprise releases with zero escalations and cutting regression cycles by 86% (40h to 5.5h). Building on that foundation, I design token-efficient Maker–Checker AI agents that convert Jira epics into sandboxed, WireMock-verified E2E suites in minutes with zero client-code exposure, alongside MCP-backed self-healing pipelines proven on held-out benchmarks (86.7% healed, 110/110 plausible hallucinations blocked, zero wrong fixes).',
    'An Anthropic Claude Certified Architect (Professional) and Cognizant Rising Star Award recipient, I focus on one standard: agents that prove their work at runtime—or abstain before shipping a bad fix.',
  ],
  aboutExtended: [
    'I engineer AI-ready automation frameworks in Java and Python—and build the autonomous agent layer over them to turn specs into verified code, self-heal failures, and guard pull requests.',
    'My approach is grounded in production ownership: delivering multi-application enterprise releases with zero escalations and cutting regression cycles by 86% (40h to 5.5h). Building on that foundation, I design token-efficient Maker–Checker AI agents that convert Jira epics into sandboxed, WireMock-verified E2E suites in minutes with zero client-code exposure, alongside MCP-backed self-healing pipelines proven on held-out benchmarks (86.7% healed, 110/110 plausible hallucinations blocked, zero wrong fixes).',
    'An Anthropic Claude Certified Architect (Professional) and Cognizant Rising Star Award recipient, I focus on one standard: agents that prove their work at runtime—or abstain before shipping a bad fix.',
  ],
  versatilityNote:
    'Delivered quality engineering across two distinct domains—Communications and IoT (tolling back-office middleware)—adapting automation strategy, tooling, and validation gates to each system.',
  spokenLanguages: [
    { language: 'English', proficiency: 'Professional working proficiency' },
    { language: 'Malayalam', proficiency: 'Native' },
    { language: 'Tamil', proficiency: 'Fluent' },
    { language: 'Hindi', proficiency: 'Intermediate' },
  ],
};
