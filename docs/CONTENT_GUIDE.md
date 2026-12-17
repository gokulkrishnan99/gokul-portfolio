# Content & Maintenance Guide

All portfolio copy, metrics, certifications, and project case studies live in typed TypeScript modules under `src/data/`. Components render strictly from these data files.

## 1. Data Modules (`src/data/`)

| File                         | Controls                                                                                                            |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `src/data/profile.ts`        | Name, role headline/subhead, location, remote readiness, email, social links, spoken languages, `photo`             |
| `src/data/metrics.ts`        | Single source of truth for all Group A (Cognizant) and Group B (HealTriage-QA) metrics, scopes, and evidence badges |
| `src/data/evidence.ts`       | EvidenceBadge labels, icons, semantic tones, and plain-text legend definitions                                      |
| `src/data/experience.ts`     | Professional timeline (Cognizant roles, GenC Intern, secondary earlier entry)                                       |
| `src/data/projects.ts`       | Case studies for `agentic-qa-pipeline` and `healtriage-qa`, plus the 6 browser validation checks                    |
| `src/data/skills.ts`         | 7 categorized technical skill groups with `usedIn` links and `in-progress` Kafka tag                                |
| `src/data/certifications.ts` | Certifications and verified Credly credential URLs                                                                  |
| `src/data/awards.ts`         | Honors and awards with verified URLs                                                                                |
| `src/data/education.ts`      | Degrees (and `visible: false` entries omitted from public rendering)                                                |
| `src/data/config.ts`         | Feature flags (`enterpriseCaseStudy`), build-time experience label, resume metadata                                 |

## 2. Supplying a Public-Safe Resume PDF

Currently, `public/resume/Gokulakrishnan_K_Resume_Public.pdf` is **not** present, so the site safely displays a `"View LinkedIn profile"` CTA instead of a dead download link.

Before placing a PDF at `public/resume/Gokulakrishnan_K_Resume_Public.pdf`, verify that it:

1. **Removes** your personal phone number and notice period.
2. **Updates** the outdated `8–10 minutes` E2E timing to the approved figures (`~20–30 minutes` with Claude CLI, `~30–40 minutes` with GitHub Copilot CLI vs `~2 days` manual AI-assisted effort).
3. **Separates** release testing cycle (`5 working days → 1.5 working days`) from regression execution (`40 hours → 5.5 hours`).
4. **Omits** confidential client industry or business descriptions (use domain names only).
5. **Never** copy `private/resume-source.pdf` into `public/`.

Once placed at `public/resume/Gokulakrishnan_K_Resume_Public.pdf`, run `npm run build` — Vite automatically detects the file, reads its size, and renders the accessible `Download Resume (PDF · XX KB)` button.

## 3. Adding a Profile Photograph (Optional)

1. Place an optimized portrait image (AVIF or WebP, e.g. `public/images/profile.webp`).
2. Set `photo: '/images/profile.webp'` in `src/data/profile.ts`.
3. When `photo` is `null`, the site renders the typographic `GK` verification mark (`MonogramMark.tsx`).

## 4. Toggling the Sanitized Professional Case Study

Set `features.enterpriseCaseStudy` in `src/data/config.ts` to `false` if you need to unpublish `/projects/agentic-qa-pipeline` (e.g., pending employer review). The prerenderer and sitemap automatically exclude the route when `false`.

## 5. Regenerating the Static Open Graph Image

If you update the hero headline or branding, run:

```bash
npm run build:og
```

This regenerates `public/images/og-image.png` at `1200×630`.
