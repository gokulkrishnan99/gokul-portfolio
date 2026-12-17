import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Cpu,
  FileCode2,
  FlaskConical,
  Globe,
  PackageCheck,
  ShieldCheck,
} from 'lucide-react';
import { EVIDENCE_SPECS, type EvidenceId, type VerdictTone } from '../../data/evidence';

interface EvidenceBadgeProps {
  type: EvidenceId;
  className?: string;
  compact?: boolean;
}

const TONE_STYLES: Record<
  VerdictTone,
  { color: string; backgroundColor: string; borderColor: string }
> = {
  pass: {
    color: 'var(--pass-fg)',
    backgroundColor: 'var(--pass-bg)',
    borderColor: 'var(--pass-border)',
  },
  info: {
    color: 'var(--info-fg)',
    backgroundColor: 'var(--info-bg)',
    borderColor: 'var(--info-border)',
  },
  warn: {
    color: 'var(--warn-fg)',
    backgroundColor: 'var(--warn-bg)',
    borderColor: 'var(--warn-border)',
  },
  fail: {
    color: 'var(--fail-fg)',
    backgroundColor: 'var(--fail-bg)',
    borderColor: 'var(--fail-border)',
  },
  neutral: {
    color: 'var(--neutral-fg)',
    backgroundColor: 'var(--neutral-bg)',
    borderColor: 'var(--neutral-border)',
  },
};

function renderBadgeIcon(id: EvidenceId) {
  const props = { className: 'h-3.5 w-3.5 shrink-0', 'aria-hidden': true as const };
  switch (id) {
    case 'production-releases':
      return <ShieldCheck {...props} />;
    case 'client-delivered':
      return <PackageCheck {...props} />;
    case 'saved-page':
      return <FileCode2 {...props} />;
    case 'live-site':
      return <Globe {...props} />;
    case 'simulated':
      return <Cpu {...props} />;
    case 'mock-llm':
      return <FlaskConical {...props} />;
    case 'real-model':
      return <AlertCircle {...props} />;
    case 'in-progress':
      return <Clock {...props} />;
    case 'ci-result':
      return <CheckCircle2 {...props} />;
  }
}

export function EvidenceBadge({ type, className = '', compact = false }: EvidenceBadgeProps) {
  const spec = EVIDENCE_SPECS[type];
  const style = TONE_STYLES[spec.tone];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-mono-label text-[11px] font-medium uppercase leading-none ${
        compact ? 'px-2 py-1' : 'px-2.5 py-1.5'
      } ${className}`}
      style={style}
      title={`${spec.label}: ${spec.meaning}`}
      data-evidence={spec.id}
    >
      {renderBadgeIcon(spec.id)}
      <span>{spec.label}</span>
    </span>
  );
}
