import type { EvidenceId } from './evidence';

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  domain?: string;
  tier: 'primary' | 'secondary';
  summary?: string;
  highlights: Array<{
    text: string;
    evidence?: EvidenceId;
  }>;
}

export const experienceList: ExperienceItem[] = [
  {
    id: 'cognizant-ai-sdet',
    organization: 'Cognizant',
    role: 'AI-Augmented SDET',
    period: 'Jan 2026 – Present',
    location: 'Bengaluru, India',
    domain: 'IoT domain: tolling back-office middleware platform',
    tier: 'primary',
    summary:
      'Part of a Cognizant team building automation that is delivered to the client, who runs it on their real application.',
    highlights: [
      {
        text: 'Part of the team that built, and now maintains, an agent-driven, loosely coupled automation framework that delivers test scripts on demand for REST API and event-driven workflows (Apache Kafka testing in progress).',
        evidence: 'in-progress',
      },
      {
        text: 'Independently building a pipeline of four AI agents toward a semi-autonomous, agent-driven QA automation framework (generator built and in use; reviewer, distribution, and GitHub agents in progress).',
        evidence: 'in-progress',
      },
      {
        text: 'Independently built the Jira-epic-to-E2E generator agent with token-efficient workflows running on company-provided LLM CLIs with no paid API keys (~20–30 min with Claude CLI; ~30–40 min with GitHub Copilot CLI vs ~2 days manual AI-assisted effort; WireMock-validated).',
        evidence: 'client-delivered',
      },
      {
        text: 'Designed a config-driven scenario library so new agencies are onboarded through configuration alone.',
      },
      {
        text: 'Contributed to Grafana dashboards linked to GitHub Actions runs for live execution monitoring.',
      },
    ],
  },
  {
    id: 'cognizant-qa-automation',
    organization: 'Cognizant',
    role: 'QA Automation Engineer',
    period: 'Jul 2024 – Dec 2025',
    location: 'Bengaluru, India',
    domain: 'Communications domain',
    tier: 'primary',
    highlights: [
      {
        text: 'Sole QA for 3 of the project’s 4 applications: API, database, integration, regression, smoke, sanity, and E2E testing using REST APIs, SQL, and Postman, with Datadog for application health and QMetry for traceability.',
      },
      {
        text: 'Wrote manual test cases in Zephyr and reviewed and modified AI-generated cases in QMetry.',
      },
      {
        text: 'Owned sprint and release testing, gave QA sign-off on each release, and ran bi-weekly defect triage—with zero escalations across releases.',
        evidence: 'production-releases',
      },
      {
        text: 'Co-developed with the team a Java Selenium BDD framework (Cucumber, TestNG, Maven, POM), cutting regression execution from 40 hours to 5.5 hours (~86% faster), compressing the release testing cycle from 5 working days to 1.5 working days (~3.5 days saved per release; ~90 days/year), and reaching 65% automation coverage (400+ of 700+ regression cases).',
        evidence: 'production-releases',
      },
      {
        text: 'Worked with senior engineers to set up GitHub Actions CI/CD pipelines with automated quality gates.',
      },
      {
        text: 'Received the Rising Star Award (Q1 2026) from Cognizant’s Quality Engineering & Assurance (QEA) Communications unit at its all-India town hall for delivery excellence.',
      },
    ],
  },
  {
    id: 'cognizant-intern',
    organization: 'Cognizant',
    role: 'GenC Intern (campus-placed)',
    period: 'Jan 2024 – May 2024',
    location: 'Coimbatore, India',
    tier: 'primary',
    highlights: [
      {
        text: 'Built Java BDD scripts (Selenium, Cucumber) and performed manual functional and regression testing under mentorship.',
      },
    ],
  },
  {
    id: 'sutherland',
    organization: 'Sutherland Global Services',
    role: 'Chat Support Agent',
    period: 'Oct 2023 – Dec 2023',
    location: 'India',
    tier: 'secondary',
    highlights: [
      {
        text: 'Customer chat support role while awaiting Cognizant onboarding.',
      },
    ],
  },
];
