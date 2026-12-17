export type EvidenceId =
  | 'production-releases'
  | 'client-delivered'
  | 'saved-page'
  | 'live-site'
  | 'simulated'
  | 'mock-llm'
  | 'real-model'
  | 'in-progress'
  | 'ci-result';

export type VerdictTone = 'pass' | 'info' | 'warn' | 'fail' | 'neutral';

export interface EvidenceSpec {
  id: EvidenceId;
  label: string;
  shortLabel: string;
  tone: VerdictTone;
  meaning: string;
  usedFor: string;
}

export const EVIDENCE_SPECS: Record<EvidenceId, EvidenceSpec> = {
  'production-releases': {
    id: 'production-releases',
    label: 'Production releases',
    shortLabel: 'Production releases',
    tone: 'pass',
    meaning: 'Measured on real releases of a production-oriented project.',
    usedFor: 'Communications-domain project',
  },
  'client-delivered': {
    id: 'client-delivered',
    label: 'Client-delivered',
    shortLabel: 'Client-delivered',
    tone: 'info',
    meaning:
      'Built by the Cognizant team and delivered to the client, who runs it on their real application. Owner-side validation used WireMock stubs. Not measured in the client production environment.',
    usedFor: 'IoT-domain project',
  },
  'saved-page': {
    id: 'saved-page',
    label: 'Saved-page',
    shortLabel: 'Saved-page',
    tone: 'info',
    meaning: 'Personal-project experiment executed on saved HTML pages.',
    usedFor: 'HealTriage-QA',
  },
  'live-site': {
    id: 'live-site',
    label: 'Live-site',
    shortLabel: 'Live-site',
    tone: 'pass',
    meaning: 'Personal-project experiment against a live public demo site.',
    usedFor: 'HealTriage-QA',
  },
  simulated: {
    id: 'simulated',
    label: 'Simulated',
    shortLabel: 'Simulated',
    tone: 'warn',
    meaning: 'Computed on simulated data or commit history.',
    usedFor: 'HealTriage-QA',
  },
  'mock-llm': {
    id: 'mock-llm',
    label: 'Mock LLM',
    shortLabel: 'Mock LLM',
    tone: 'warn',
    meaning: 'Pipeline validated with a deterministic mock model, not a real LLM.',
    usedFor: 'HealTriage-QA',
  },
  'real-model': {
    id: 'real-model',
    label: 'Real model',
    shortLabel: 'Real model',
    tone: 'neutral',
    meaning:
      'Measured with a real LLM. Currently none: shown as "not yet measured" wherever relevant.',
    usedFor: 'HealTriage-QA',
  },
  'in-progress': {
    id: 'in-progress',
    label: 'In progress',
    shortLabel: 'In progress',
    tone: 'warn',
    meaning: 'Engineering work currently underway and not yet complete.',
    usedFor: 'Agents, Apache Kafka testing',
  },
  'ci-result': {
    id: 'ci-result',
    label: 'CI result',
    shortLabel: 'CI result',
    tone: 'pass',
    meaning: 'Observed from automated continuous integration runs.',
    usedFor: 'HealTriage-QA test suite',
  },
};

export const EVIDENCE_LEGEND_ORDER: EvidenceId[] = [
  'production-releases',
  'client-delivered',
  'saved-page',
  'live-site',
  'simulated',
  'mock-llm',
  'real-model',
  'in-progress',
  'ci-result',
];
