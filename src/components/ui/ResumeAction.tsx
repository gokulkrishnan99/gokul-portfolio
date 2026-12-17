import { ArrowUpRight, Download } from 'lucide-react';
import { siteConfig } from '../../data/config';
import { profile } from '../../data/profile';
import { ActionButton } from './Button';

interface ResumeActionProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  compact?: boolean;
  resumeOverride?: {
    available: boolean;
    url: string | null;
    sizeLabel: string;
  };
}

export function ResumeAction({
  variant = 'secondary',
  compact = false,
  resumeOverride,
}: ResumeActionProps) {
  const resume = resumeOverride ?? siteConfig.resume;

  if (resume.available && resume.url) {
    const sizeText = resume.sizeLabel ? ` (PDF, ${resume.sizeLabel})` : ' (PDF)';
    return (
      <ActionButton
        href={resume.url}
        external={false}
        download="Gokulakrishnan_K_Resume.pdf"
        variant={variant}
        ariaLabel={`Download Resume${sizeText}`}
        className={compact ? 'px-3.5 py-2 text-xs' : undefined}
      >
        <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Download Resume</span>
        {!compact && resume.sizeLabel ? (
          <span className="font-mono-label text-[11px] opacity-80">PDF · {resume.sizeLabel}</span>
        ) : null}
      </ActionButton>
    );
  }

  return (
    <ActionButton
      href={profile.links.linkedin}
      external
      variant={variant}
      ariaLabel="View LinkedIn profile (opens in a new tab)"
      className={compact ? 'px-3.5 py-2 text-xs' : undefined}
    >
      <span>View LinkedIn profile</span>
      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
    </ActionButton>
  );
}
