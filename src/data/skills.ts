import type { EvidenceId } from './evidence';

export interface SkillItem {
  name: string;
  evidence?: EvidenceId;
}

export interface SkillCategory {
  id: string;
  title: string;
  items: SkillItem[];
  usedIn?: {
    label: string;
    to: string;
  };
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    items: [{ name: 'Java' }, { name: 'Python' }, { name: 'SQL' }],
    usedIn: { label: 'Both case studies', to: '/projects' },
  },
  {
    id: 'test-automation',
    title: 'Test Automation',
    items: [
      { name: 'Selenium' },
      { name: 'Playwright' },
      { name: 'Cucumber' },
      { name: 'TestNG' },
      { name: 'Pytest' },
      { name: 'REST Assured' },
      { name: 'Postman' },
      { name: 'WireMock' },
    ],
    usedIn: { label: 'Impact & HealTriage-QA', to: '/projects/healtriage-qa' },
  },
  {
    id: 'ai-agentic',
    title: 'AI & Agentic Engineering',
    items: [
      { name: 'AI Agents' },
      { name: 'Agent Skills' },
      { name: 'Claude Code' },
      { name: 'Claude CLI' },
      { name: 'GitHub Copilot CLI' },
      { name: 'Claude Agent SDK' },
      { name: 'Model Context Protocol' },
      { name: 'Prompt Engineering' },
    ],
    usedIn: { label: 'Agentic QA Pipeline', to: '/projects/agentic-qa-pipeline' },
  },
  {
    id: 'framework-architecture',
    title: 'Framework Architecture',
    items: [
      { name: 'BDD' },
      { name: 'Page Object Model' },
      { name: 'Hybrid Frameworks' },
      { name: 'Data-Driven Frameworks' },
      { name: 'Configuration-Driven Frameworks' },
      { name: 'API Test Automation' },
    ],
    usedIn: { label: 'Experience & Agentic QA', to: '/#experience' },
  },
  {
    id: 'cicd-observability',
    title: 'CI/CD & Observability',
    items: [
      { name: 'GitHub Actions' },
      { name: 'Maven' },
      { name: 'Git' },
      { name: 'Allure' },
      { name: 'Grafana' },
      { name: 'Datadog' },
    ],
    usedIn: { label: 'Professional delivery', to: '/#impact' },
  },
  {
    id: 'tools-methodologies',
    title: 'Tools & Methodologies',
    items: [
      { name: 'Jira' },
      { name: 'QMetry' },
      { name: 'Zephyr' },
      { name: 'Agile/Scrum' },
      { name: 'MySQL' },
    ],
    usedIn: { label: 'QA delivery', to: '/#experience' },
  },
  {
    id: 'messaging',
    title: 'Messaging',
    items: [{ name: 'Apache Kafka (event-driven testing)', evidence: 'in-progress' }],
    usedIn: { label: 'IoT-domain framework', to: '/projects/agentic-qa-pipeline' },
  },
];
