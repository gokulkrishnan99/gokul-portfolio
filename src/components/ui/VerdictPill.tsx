import { CheckCircle2, AlertTriangle, XCircle, MinusCircle } from 'lucide-react';
import type { VerdictTone } from '../../data/evidence';

interface VerdictPillProps {
  label: string;
  tone: VerdictTone;
  className?: string;
}

const STYLES: Record<VerdictTone, { color: string; bg: string; border: string }> = {
  pass: { color: 'var(--pass-fg)', bg: 'var(--pass-bg)', border: 'var(--pass-border)' },
  fail: { color: 'var(--fail-fg)', bg: 'var(--fail-bg)', border: 'var(--fail-border)' },
  warn: { color: 'var(--warn-fg)', bg: 'var(--warn-bg)', border: 'var(--warn-border)' },
  info: { color: 'var(--info-fg)', bg: 'var(--info-bg)', border: 'var(--info-border)' },
  neutral: {
    color: 'var(--neutral-fg)',
    bg: 'var(--neutral-bg)',
    border: 'var(--neutral-border)',
  },
};

export function VerdictPill({ label, tone, className = '' }: VerdictPillProps) {
  const s = STYLES[tone];
  const Icon =
    tone === 'pass'
      ? CheckCircle2
      : tone === 'fail'
        ? XCircle
        : tone === 'warn'
          ? AlertTriangle
          : MinusCircle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-label text-[11px] font-medium uppercase ${className}`}
      style={{ color: s.color, backgroundColor: s.bg, borderColor: s.border }}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
