import type { EvidenceId } from './evidence';

export type AgentStatus = 'built' | 'in-progress';

export interface PipelineAgent {
  order: number;
  name: string;
  status: AgentStatus;
  statusLabel: string;
  role: string;
}

export interface ValidationCheck {
  index: number;
  id: string;
  label: string;
  detail: string;
}

export interface HealTriageResultRow {
  result: string;
  detail: string;
  evidence: EvidenceId[];
}

export const SIX_VALIDATION_CHECKS: ValidationCheck[] = [
  {
    index: 1,
    id: 'single-match',
    label: 'Single match',
    detail: 'Candidate selector resolves to exactly one DOM node (count === 1).',
  },
  {
    index: 2,
    id: 'visible',
    label: 'Visible',
    detail: 'Target element is rendered and visible in the layout tree.',
  },
  {
    index: 3,
    id: 'enabled',
    label: 'Enabled',
    detail: 'Control is not disabled and can receive user interaction.',
  },
  {
    index: 4,
    id: 'clickable',
    label: 'Clickable',
    detail: 'Element is unobstructed and passes actionability hit-testing.',
  },
  {
    index: 5,
    id: 'action-works',
    label: 'Action works',
    detail: 'Executing the intended interaction completes without error.',
  },
  {
    index: 6,
    id: 'page-state',
    label: 'Page state as expected',
    detail: 'Post-action assertion confirms expected application state.',
  },
];

export const agenticPipelineProject = {
  slug: 'agentic-qa-pipeline',
  route: '/projects/agentic-qa-pipeline',
  title: 'Agentic QA Pipeline',
  subtitle: 'Jira-Epic-to-E2E Test Generation & Four-Agent Automation Pipeline',
  category: 'Sanitized Professional Case Study · IoT Domain (Tolling Back-Office Middleware)',
  badges: ['client-delivered', 'in-progress'] as EvidenceId[],
  stack: [
    'Claude CLI',
    'GitHub Copilot CLI',
    'Java / BDD Framework',
    'WireMock',
    'Allure',
    'GitHub Actions',
    'Grafana',
    'Config-Driven Scenario Library',
  ],
  summary:
    'A single terminal command converts a Jira epic into a validated, compiled, and executed E2E test script on WireMock stubs in ~20–30 minutes (Claude CLI) or ~30–40 minutes (GitHub Copilot CLI)—down from ~2 days of manual AI-assisted effort.',
  framingParagraph:
    'This is professional work done by a Cognizant team. The automation framework is a team effort. The agents described here are built independently by me. Scripts are validated on WireMock stubs and delivered to the client, who runs them on their real application. No client code is sent to an LLM. Client details are omitted by design.',
  problem:
    'Writing end-to-end test scripts across many user journeys took about 2 days per script, even for engineers working with AI assistance. Repetitive wiring across scenarios, agency variations, and framework conventions created a bottleneck before tests could reach execution.',
  engineeringChallenge:
    'Automate E2E script creation without exposing client application code to external LLMs, without relying on paid API keys, and without letting unverified generated code enter the team repository.',
  approach:
    'Pair a loosely coupled, config-driven team automation framework with an independently built pipeline of four specialized AI agents. Generation relies on structured markdown guideline files and WireMock stub validation so every script compiles, integrates, and executes before review.',
  generatorFlow: [
    'Single terminal command with Jira epic key',
    'Fetch and parse Jira epic data',
    'Generate E2E code via company-provided LLM CLI (reading markdown guidelines)',
    'Validate against framework architecture',
    'Compile & integrate into suite',
    'Run test against WireMock stubs & produce Allure report',
  ],
  agents: [
    {
      order: 1,
      name: 'Code generator agent',
      status: 'built' as AgentStatus,
      statusLabel: 'Built & in use',
      role: 'Converts a Jira epic into a validated, compiled, and executed E2E script with an Allure report from one terminal command.',
    },
    {
      order: 2,
      name: 'Code reviewer agent',
      status: 'in-progress' as AgentStatus,
      statusLabel: 'In progress',
      role: 'Checks code quality, duplicate code, and architecture standards, raising a pull request only when all quality gates pass.',
    },
    {
      order: 3,
      name: 'Code distribution agent',
      status: 'in-progress' as AgentStatus,
      statusLabel: 'In progress',
      role: 'Handles downstream distribution of validated automation artifacts within the four-agent pipeline.',
    },
    {
      order: 4,
      name: 'GitHub agent',
      status: 'in-progress' as AgentStatus,
      statusLabel: 'In progress',
      role: 'Coordinates repository and pull-request workflow steps at the end of the four-agent pipeline.',
    },
  ] satisfies PipelineAgent[],
  keyDesignDecisions: [
    {
      title: 'Token efficiency via markdown guidelines',
      detail:
        'Agents read concise markdown guideline files instead of re-scanning the entire codebase on every run.',
    },
    {
      title: 'No paid API keys',
      detail:
        'Runs on company-provided LLM CLIs (Claude CLI and GitHub Copilot CLI), switching provider and model by task.',
    },
    {
      title: 'WireMock stub validation',
      detail:
        'Scripts are validated against WireMock stubs so neither a live client environment nor client application code is needed or sent to an LLM.',
    },
    {
      title: 'Config-driven scenario library',
      detail:
        'New agencies are onboarded through configuration alone, keeping test logic reusable and decoupled.',
    },
    {
      title: 'Quality gates before code leaves the pipeline',
      detail:
        'Compilation, architecture checks, stub execution, and planned automated review gates run before a pull request is raised.',
    },
  ],
  results: [
    {
      label: 'Claude CLI turnaround',
      value: '~20–30 minutes',
      comparison: 'vs ~2 days of manual effort by engineers working with AI assistance',
      evidence: 'client-delivered' as EvidenceId,
    },
    {
      label: 'GitHub Copilot CLI turnaround',
      value: '~30–40 minutes',
      comparison: 'vs ~2 days of manual effort by engineers working with AI assistance',
      evidence: 'client-delivered' as EvidenceId,
    },
  ],
  resultsNote: 'Typical observed ranges, owner-reported; not a controlled benchmark.',
  limitations: [
    'Timings were observed on user-journey scripts in one project and are owner-reported rather than a controlled benchmark.',
    'Client-side execution results on the real application are run by the client and are not measured by me.',
    'Of the four-agent pipeline, the code generator is built and in use while the code reviewer, code distribution, and GitHub agents remain in progress.',
  ],
  whatILearned: [
    'Architectural guidelines written specifically for agents reduce token usage and structural drift more reliably than broad codebase context windows.',
    'Separating generation from deterministic verification—compilation, stub execution, and review gates—keeps LLM speed usable in team repositories.',
    'Decoupling agency configuration from test implementation allows new onboarding with configuration changes instead of duplicated scripts.',
  ],
};

export const healTriageProject = {
  slug: 'healtriage-qa',
  route: '/projects/healtriage-qa',
  title: 'HealTriage-QA: AI-Assisted Test Failure Triage and Self-Healing Framework',
  shortTitle: 'HealTriage-QA',
  category: 'Personal Engineering Project · Open Source',
  badges: ['saved-page', 'live-site', 'mock-llm', 'simulated', 'ci-result'] as EvidenceId[],
  repositoryUrl: 'https://github.com/gokulkrishnan99/HealTriage-QA',
  stack: [
    'Python',
    'Playwright',
    'Pytest',
    'FastAPI',
    'Model Context Protocol (MCP)',
    'GitHub Actions',
    'OpenTelemetry',
    'Prometheus / Grafana (configs as code)',
  ],
  summary:
    'A Python and Playwright framework exploring how far AI can safely automate test failure triage, locator repair, risk-based test selection, and user-story test drafting—enforcing six browser validation gates so wrong fixes are never applied.',
  honestyStatement:
    'Built to explore how far AI can be trusted with test maintenance. Developed with AI coding assistants; I reviewed the code and verified every result by running it.',
  problem:
    'UI and E2E test suites break frequently on minor DOM and locator shifts, forcing engineers to manually inspect stack traces, classify failures, and patch selectors.',
  engineeringChallenge:
    'Naive AI self-healing can silently pass broken tests by binding to the wrong element (false positives). The core challenge is maximizing safe repair and triage assistance while maintaining zero wrong fixes.',
  proposedSolution:
    'Combine a rules-first failure classifier (7 root-cause categories), AI-assisted locator repair proposals, risk-based test selection, and user-story test drafting behind deterministic browser validation gates and git-diff patch review for low-confidence cases.',
  systemArchitecture: [
    'Rules-first failure classifier covering 7 root-cause categories before invoking LLM triage.',
    'Self-healing locator proposal engine paired with six mandatory Playwright browser validation checks.',
    'Low-confidence fallback that emits a git-diff patch for human review rather than mutating test files directly.',
    'Risk-based test selector driven by code-change signals.',
    'Test generation from user stories, exposed alongside a read-only MCP server and CLI.',
    'FastAPI service layer, OpenTelemetry tracing, and Prometheus/Grafana configurations defined as code (not run live).',
  ],
  validationPrinciple:
    'AI suggestions are never applied directly. Each proposed locator fix must pass six browser checks before acceptance; low-confidence cases are written as a git-diff patch for review.',
  validationChecks: SIX_VALIDATION_CHECKS,
  resultsTable: [
    {
      result: '86.7% locator repair on 120 injected breakages, zero wrong fixes',
      detail: 'Measured across 120 injected DOM/locator breakages on saved HTML pages.',
      evidence: ['saved-page'],
    },
    {
      result: '110 of 110 plausible-but-wrong mock-LLM answers rejected',
      detail:
        'All adversarial plausible-but-wrong locator proposals were blocked by the validation gate.',
      evidence: ['mock-llm'],
    },
    {
      result:
        'Same 42 cases: 92.9% (saved pages) vs 61.9% (live SauceDemo), zero wrong fixes in both runs',
      detail: 'Direct comparison between saved static snapshots and live React demo execution.',
      evidence: ['saved-page', 'live-site'],
    },
    {
      result: 'Classifier held-out accuracy: 71.4% rules only',
      detail: 'Deterministic rules-first classification across 7 root-cause categories.',
      evidence: ['saved-page'],
    },
    {
      result:
        'Classifier accuracy with mock LLM: 94.3% (pipeline validation; real-model runs not yet measured)',
      detail:
        'End-to-end triage pipeline check using a mock model; live LLM accuracy remains unmeasured.',
      evidence: ['mock-llm', 'real-model'],
    },
    {
      result:
        'Risk-based selection: 97.6% recall, 73.1% test time saved, on a simulated 64-commit history',
      detail: 'Computed over a simulated 64-commit repository history.',
      evidence: ['simulated'],
    },
    {
      result: '94 unit tests, 86.5% coverage; CI runs lint, strict type checks, unit tests',
      detail: 'Automated GitHub Actions verification on the codebase.',
      evidence: ['ci-result'],
    },
  ] satisfies HealTriageResultRow[],
  liveSiteLimitation:
    'Of the 16 abstentions in the live run, 15 were side effects of the breakage-injection tool on the React app, and 1 was a genuine limit of the approach.',
  limitations: [
    'Of the 16 abstentions in the live SauceDemo run, 15 were side effects of the breakage-injection tool on the React app and 1 was a genuine limit of the approach.',
    'Real-model LLM runs for classification and repair are not yet measured; pipeline numbers (94.3% classifier accuracy, 110/110 wrong-answer rejection) used a mock LLM.',
    'Risk-based selection recall and time-saved figures (97.6% / 73.1%) were computed on a simulated 64-commit history.',
    'Prometheus and Grafana dashboards are included as configuration files in code and were not run live.',
  ],
  lessonsLearned: [
    'Abstaining safely when validation gates fail is more valuable in CI than aggressive auto-healing that risks false passes.',
    'Comparing saved-page benchmarks against a live React site exposed instrumentation side effects that static snapshots hid.',
    'Rules-first classification handles a majority of predictable failures deterministically before any model call is needed.',
  ],
};
