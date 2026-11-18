# Hostinger deployment release marker

> Historical release request (2026-10-11). This is not the status of the current checkout or evidence of deployment. The 2026-10-23 Tema 7 changes and pending release gates are recorded in `TEMA7_REVIEW_2026-10-23.md`; that review does not authorize or trigger a deployment.

## Release target

Deploy the current `main` branch to the ForceX Formación Hostinger application.

This file is a **release marker**, not a deployment mechanism. A commit to GitHub does not by itself prove that Hostinger has pulled or activated the new build.

## Included learner-facing release

- Temas 1–6 remain available in the shared ForceX study system.

## Tema 7 — Derecho Civil

- Tema 7 is available through **20 web blocks (7.1–7.20)** in the current `main` branch.
- Blocks 7.14–7.20 cover majority/emancipation and the opening system of support measures for persons with disabilities, including voluntary measures, preventive powers, de facto guardianship and curatorship.
- Routes `/app/temario/tema-7/7-14` through `/app/temario/tema-7/7-20` must be served by production.
- `/app/temario/tema-7/7-20` must render the current canonical Tema 7 content and navigation.
- The Tema 7 index must expose the blocks included in `lib/tema7/part20.ts`.
- ForceX semantic highlighting, review sections and checkpoint questions must remain intact.

## Deployment acceptance criteria

The Hostinger deployment is accepted only when all of the following are true:

1. Hostinger is serving a build from the current `main` commit or a later explicitly approved commit.
2. `/app/temario/tema-7` opens successfully.
3. Navigation reaches blocks 7.14, 7.15, 7.16, 7.17, 7.18, 7.19 and 7.20.
4. `/app/temario/tema-7/7-20` returns the current learner-facing block rather than a 404 or an older release.
5. The production build preserves the shared ForceX layout and mobile behavior.
6. GitHub build validation for the release commit completes successfully.

## Repository state vs production state

GitHub Actions validates build and UI regression. The current workflow does **not** itself contain a Hostinger deployment step. Production must therefore be triggered or connected from Hostinger (or through an explicitly configured deployment integration) and then verified against the acceptance criteria above.

Release requested: 2026-10-11.
Target branch: `main`.
