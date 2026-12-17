/// <reference types="vite/client" />

interface ResumeMeta {
  available: boolean;
  url: string | null;
  sizeBytes: number;
  sizeLabel: string;
}

declare const __BUILD_DATE__: string;
declare const __RESUME_META__: ResumeMeta;
