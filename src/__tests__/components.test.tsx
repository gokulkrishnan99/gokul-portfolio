import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { ThemeToggle } from '../components/navigation/ThemeToggle';
import { EvidenceBadge } from '../components/ui/EvidenceBadge';
import { EvidenceLegend } from '../components/ui/EvidenceLegend';
import { ResumeAction } from '../components/ui/ResumeAction';

describe('Core UI components', () => {
  it('renders EvidenceBadge with both icon and label text', () => {
    const { container } = render(<EvidenceBadge type="production-releases" />);
    expect(screen.getByText('Production releases')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('renders plain-text EvidenceLegend without requiring hover', () => {
    render(<EvidenceLegend />);
    expect(screen.getByRole('heading', { name: 'Evidence Legend' })).toBeInTheDocument();
    expect(
      screen.getByText(/Built by the Cognizant team and delivered to the client/i),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Pipeline validated with a deterministic mock model/i),
    ).toBeInTheDocument();
  });

  it('renders LinkedIn fallback when public resume PDF is absent', () => {
    render(
      <MemoryRouter>
        <ResumeAction resumeOverride={{ available: false, url: null, sizeLabel: '' }} />
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: /View LinkedIn profile/i });
    expect(link).toHaveAttribute('href', 'https://www.linkedin.com/in/gokul-krishnan-062004220/');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders accessible download link when public resume PDF is present', () => {
    render(
      <MemoryRouter>
        <ResumeAction
          resumeOverride={{
            available: true,
            url: '/resume/Gokulakrishnan_K_Resume_Public.pdf',
            sizeLabel: '142 KB',
          }}
        />
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: /Download Resume \(PDF, 142 KB\)/i });
    expect(link).toHaveAttribute('download', 'Gokulakrishnan_K_Resume.pdf');
    expect(link).toHaveAttribute('href', '/resume/Gokulakrishnan_K_Resume_Public.pdf');
  });

  it('toggles theme and handles restricted localStorage gracefully', async () => {
    const user = userEvent.setup();
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    document.documentElement.dataset.theme = 'dark';
    render(<ThemeToggle />);

    const btn = screen.getByRole('button', { name: /Switch to light theme/i });
    await user.click(btn);
    expect(document.documentElement.dataset.theme).toBe('light');

    setItemSpy.mockRestore();
  });
});
