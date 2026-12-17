import type { EvidenceId } from './evidence';

export type MetricScope = 'team' | 'individual' | 'personal-project';

export interface MetricEntry {
  id: string;
  group: 'professional' | 'personal';
  subGroup: 'A1' | 'A2' | 'A3' | 'B1';
  value: string;
  label: string;
  context: string;
  secondaryContext?: string;
  evidence: EvidenceId;
  secondaryEvidence?: EvidenceId;
  scope: MetricScope;
  scopeLabel: string;
  source: string;
  link?: string;
  linkLabel?: string;
}

export const metrics: MetricEntry[] = [
  // Group A1: Communications-domain project (3 separate measurements — never merged)
  {
    id: 'comm-regression-time',
    group: 'professional',
    subGroup: 'A1',
    value: '40 hrs → 5.5 hrs',
    label: 'Regression execution time (~86% faster)',
    context:
      'Regression execution across 4 applications dropped from 40 hours to 5.5 hours via a Java Selenium BDD framework co-developed with the team.',
    evidence: 'production-releases',
    scope: 'team',
    scopeLabel: 'Team (co-developed framework)',
    source: 'Cognizant · Communications-domain project',
  },
  {
    id: 'comm-release-cycle',
    group: 'professional',
    subGroup: 'A1',
    value: '5 days → 1.5 days',
    label: 'Release testing cycle (~3.5 days saved/release)',
    context:
      'End-to-end release testing cycle compressed from 5 working days to 1.5 working days across production-oriented releases.',
    secondaryContext: 'About 90 QA days saved per year across releases.',
    evidence: 'production-releases',
    scope: 'team',
    scopeLabel: 'Team (co-developed framework)',
    source: 'Cognizant · Communications-domain project',
  },
  {
    id: 'comm-automation-coverage',
    group: 'professional',
    subGroup: 'A1',
    value: '65% coverage',
    label: '400+ of 700+ regression cases automated',
    context:
      'Co-developed Java Selenium BDD suite (Cucumber, TestNG, Maven, POM) automated 400+ out of 700+ regression test cases.',
    evidence: 'production-releases',
    scope: 'team',
    scopeLabel: 'Team (co-developed framework)',
    source: 'Cognizant · Communications-domain project',
  },

  // Group A2: Communications-domain project (sole QA)
  {
    id: 'comm-zero-escalations',
    group: 'professional',
    subGroup: 'A2',
    value: '0 escalations',
    label: 'Across releases for 3 of 4 applications',
    context:
      'Owned sprint and release testing, bi-weekly defect triage, and final QA sign-off as sole QA for 3 of the project’s 4 applications.',
    evidence: 'production-releases',
    scope: 'individual',
    scopeLabel: 'Individual (sole QA on 3 of 4 apps)',
    source: 'Cognizant · Communications-domain project',
  },

  // Group A3: IoT-domain project
  {
    id: 'iot-epic-to-e2e',
    group: 'professional',
    subGroup: 'A3',
    value: '~20–30 min / ~30–40 min',
    label: 'Jira epic → working, executed E2E script (vs ~2 days)',
    context:
      '~20–30 minutes with Claude CLI and ~30–40 minutes with GitHub Copilot CLI, versus ~2 days of manual effort by engineers working with AI assistance.',
    secondaryContext:
      'Validated on WireMock stubs and delivered to the client, who runs scripts on their real application. Client application code is never sent to an LLM. Typical observed ranges, owner-reported; not a controlled benchmark.',
    evidence: 'client-delivered',
    scope: 'individual',
    scopeLabel: 'Individual (agent) within a team framework',
    source: 'Cognizant · IoT-domain project (tolling back-office middleware)',
    link: '/projects/agentic-qa-pipeline',
    linkLabel: 'Read sanitized case study',
  },

  // Group B: Personal project evidence (HealTriage-QA)
  {
    id: 'ht-locator-repair',
    group: 'personal',
    subGroup: 'B1',
    value: '86.7% repaired',
    label: '120 injected breakages · zero wrong fixes',
    context:
      'Self-healing locator repair rate across 120 injected breakages on saved HTML pages; deterministic validation gates prevented any false fix.',
    evidence: 'saved-page',
    scope: 'personal-project',
    scopeLabel: 'Personal project benchmark',
    source: 'HealTriage-QA',
    link: '/projects/healtriage-qa',
    linkLabel: 'Inspect HealTriage-QA results',
  },
  {
    id: 'ht-gate-rejection',
    group: 'personal',
    subGroup: 'B1',
    value: '110 / 110 rejected',
    label: 'Plausible-but-wrong mock-LLM fixes blocked',
    context:
      'Every plausible-but-wrong locator suggestion produced by the mock LLM was rejected by the six browser validation checks.',
    evidence: 'mock-llm',
    scope: 'personal-project',
    scopeLabel: 'Personal project benchmark',
    source: 'HealTriage-QA',
    link: '/projects/healtriage-qa',
    linkLabel: 'See validation gates',
  },
  {
    id: 'ht-saved-vs-live',
    group: 'personal',
    subGroup: 'B1',
    value: '92.9% → 61.9%',
    label: 'Same 42 cases: saved pages vs live SauceDemo',
    context:
      'Zero wrong fixes in both runs. Of the 16 abstentions in the live run, 15 were side effects of the breakage-injection tool on the React app, and 1 was a genuine limit of the approach.',
    evidence: 'saved-page',
    secondaryEvidence: 'live-site',
    scope: 'personal-project',
    scopeLabel: 'Personal project benchmark',
    source: 'HealTriage-QA',
    link: '/projects/healtriage-qa',
    linkLabel: 'Read limitation analysis',
  },
  {
    id: 'ht-risk-selector',
    group: 'personal',
    subGroup: 'B1',
    value: '97.6% recall',
    label: '73.1% test time saved (64-commit history)',
    context: 'Risk-based test selector benchmarked on a simulated 64-commit history.',
    evidence: 'simulated',
    scope: 'personal-project',
    scopeLabel: 'Personal project simulation',
    source: 'HealTriage-QA',
    link: '/projects/healtriage-qa',
    linkLabel: 'View case study',
  },
  {
    id: 'ht-classifier',
    group: 'personal',
    subGroup: 'B1',
    value: '71.4% / 94.3%',
    label: 'Failure classifier: rules-only vs mock LLM',
    context:
      'Rules-first classifier across 7 root-cause categories: 71.4% on held-out set with rules only; 94.3% pipeline validation with mock LLM. Real-model runs not yet measured.',
    evidence: 'mock-llm',
    secondaryEvidence: 'real-model',
    scope: 'personal-project',
    scopeLabel: 'Personal project benchmark',
    source: 'HealTriage-QA',
    link: '/projects/healtriage-qa',
    linkLabel: 'View case study',
  },
];
