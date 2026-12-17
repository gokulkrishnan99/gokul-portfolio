import { ArrowLeft } from 'lucide-react';
import { ActionButton } from '../../components/ui/Button';
import { VerdictPill } from '../../components/ui/VerdictPill';

export function NotFoundPage() {
  return (
    <div className="bg-ledger-grid py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <div className="surface-card rounded-3xl p-8 sm:p-12">
          <div className="flex justify-center">
            <VerdictPill label="404 · ROUTE NOT FOUND" tone="fail" />
          </div>
          <h1 className="fluid-page-title mt-5">Page not found</h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            The requested URL does not match any prerendered route on this portfolio. Use the links
            below to return to verified pages.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ActionButton to="/" variant="primary">
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Return Home</span>
            </ActionButton>
            <ActionButton to="/projects" variant="secondary">
              <span>Explore Case Studies</span>
            </ActionButton>
            <ActionButton to="/contact" variant="ghost">
              <span>Contact</span>
            </ActionButton>
          </div>
        </div>
      </div>
    </div>
  );
}
