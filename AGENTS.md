# AGENTS.md

## Commands

- `pnpm install` / `pnpm start` (dev server) / `pnpm build`
- Run `pnpm lint` (Oxlint, warnings fail) and `pnpm format:check` (Oxfmt) before submitting changes. Use `pnpm format` to format `src/`.
- `pnpm test` runs `ng test` (Vitest + jsdom). For the post-implementation gate, use the `test-code` skill.
- `pnpm preview` builds and runs `wrangler dev` locally.
- `pnpm deploy` builds and publishes to production via `wrangler deploy`. Run it only when the user asks.

## Infrastructure & Recovery

- `terraform/` manages only this repository's GitHub `main` branch protection ruleset (`Protect main branch`). State is stored in Cloudflare R2 (`neko3cs-terraform-state`, key `portfolio-site/terraform.tfstate`).
- `neko3cs.net` zone-wide settings, DNS records, and Redirect Rules are managed separately in `neko3cs/neko3csnet-infra` — do not add a Cloudflare provider or manage them here.
- For disaster recovery, Terraform commands (`init` / `plan` / `apply` / `import`), and short-lived token handling, follow `docs/recovery.md`. Never run `terraform apply` without explicit user confirmation.

## Gotchas

- Never add `public/_redirects`. `/* /index.html 200` is judged an infinite redirect loop and `wrangler deploy` fails. The SPA fallback comes from `not_found_handling: single-page-application` in `wrangler.jsonc` (see 333d9a1).
- jsdom has no `IntersectionObserver`, and `src/app/app.ts` uses it for scroll reveal. Specs that render `App` must stub it (see `src/app/app.spec.ts`).
- Dependencies with native install scripts do not build until listed under `allowBuilds` in `pnpm-workspace.yaml`.
