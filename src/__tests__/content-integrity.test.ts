import { describe, expect, it } from 'vitest';
import { awards } from '../data/awards';
import { certifications } from '../data/certifications';
import { educationList } from '../data/education';
import { EVIDENCE_SPECS } from '../data/evidence';
import { experienceList } from '../data/experience';
import { metrics } from '../data/metrics';
import { profile } from '../data/profile';
import { agenticPipelineProject, healTriageProject } from '../data/projects';

const FORBIDDEN_PATTERNS = [
  /8\s*[–-]\s*10\s*min/i,
  /\+91[\s-]?\d{10}/,
  /\b[6-9]\d{9}\b/,
  /notice\s*period/i,
  /60\s*days/i,
  /career\s+break/i,
];

describe('Content integrity and privacy constraints', () => {
  it('excludes forbidden strings from all public data modules', () => {
    const publicBundle = JSON.stringify({
      profile,
      metrics,
      experienceList,
      certifications,
      awards,
      visibleEducation: educationList.filter((e) => e.visible),
      agenticPipelineProject,
      healTriageProject,
    });

    for (const pattern of FORBIDDEN_PATTERNS) {
      expect(publicBundle).not.toMatch(pattern);
    }
  });

  it('ensures every metric entry carries valid evidence, scope, and source', () => {
    for (const item of metrics) {
      expect(EVIDENCE_SPECS[item.evidence]).toBeDefined();
      expect(['team', 'individual', 'personal-project']).toContain(item.scope);
      expect(item.source.length).toBeGreaterThan(3);
    }
  });

  it('keeps career break hidden from public education entries', () => {
    const hidden = educationList.filter((e) => !e.visible);
    expect(hidden.length).toBe(1);
    expect(hidden[0]?.id).toBe('career-break-note');
  });

  it('keeps release testing cycle and regression execution as separate Group A1 metrics', () => {
    const a1 = metrics.filter((m) => m.subGroup === 'A1');
    expect(a1).toHaveLength(3);
    expect(a1.map((m) => m.id)).toEqual([
      'comm-regression-time',
      'comm-release-cycle',
      'comm-automation-coverage',
    ]);
  });

  it('matches extracted PDF certification URLs and omits unverified internal links', () => {
    expect(certifications.find((c) => c.id === 'ccar-p')?.url).toBe(
      'https://www.credly.com/earner/earned/badge/2d636bda-cb58-4605-9948-e33db97893c3',
    );
    expect(certifications.find((c) => c.id === 'cca-f')?.url).toBe(
      'https://www.credly.com/earner/earned/badge/595b33c2-fe79-4068-94dd-378341ece16b',
    );
    expect(certifications.find((c) => c.id === 'aws-cp')?.url).toBe(
      'https://www.credly.com/earner/earned/badge/5edf657d-5195-42d9-8944-082829c99473',
    );
    expect(certifications.find((c) => c.id === 'cognizant-selenium')?.url).toBeUndefined();
  });

  it('sets default 4-agent pipeline status accurately (1 built, 3 in-progress)', () => {
    expect(agenticPipelineProject.agents).toHaveLength(4);
    expect(agenticPipelineProject.agents[0]?.status).toBe('built');
    expect(agenticPipelineProject.agents[1]?.status).toBe('in-progress');
    expect(agenticPipelineProject.agents[2]?.status).toBe('in-progress');
    expect(agenticPipelineProject.agents[3]?.status).toBe('in-progress');
  });
});
