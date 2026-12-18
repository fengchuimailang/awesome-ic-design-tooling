# Repository Guidelines

## Project Structure

This repository is a curated resource catalog for building IC design agents, not an installable software package. `README.md` is the English landing page and `README_zh.md` its Simplified Chinese counterpart; both are generated from bilingual resource files in `resources/<direction>/<id>.md`. Direction indexes group resources by access class (open source / academic / commercial), then alphabetically. `resources/tags/` provides tag indexes. `data/taxonomy.json` defines the fixed vocabulary (directions, tags, types, interfaces, access); `data/repo-stats.json` holds GitHub snapshots. `scripts/catalog.py` renders the catalog using only the Python standard library. `notes/` holds personal experiment records (command sequences, pitfalls) that may later become agent skills. `templates/resource.md` is the resource template; see `CONTRIBUTING.md` for the metadata schema. `LICENSE` covers original repository content; linked resources retain their own terms.

## Website

`site/` is a Vite + React + Tailwind bilingual static site. `scripts/export_site.py` exports the same validated records to `site/src/generated/catalog.json` (gitignored); `npm run build` in `site/` typechecks, builds, and prerenders all pages (SSR). Use `SITE_BASE` (must start and end with `/`) and `SITE_URL` for GitHub Pages builds. `.github/workflows/deploy-website.yml` deploys `site/dist` to Pages; `validate-catalog.yml` checks the Markdown catalog. After resource edits, regenerate the Markdown catalog first, then rebuild the site.

## Development and Validation

No dependency installation is required. After editing resource metadata or descriptions, regenerate and validate:

```sh
python3 scripts/catalog.py
python3 scripts/catalog.py --check
python3 -m unittest discover -s tests
git diff --check
```

Use `python3 scripts/catalog.py --refresh` only when a network refresh of repository statistics is intended; failures preserve successful snapshots. Review both language indexes together: headings and entries must correspond, links must point to verified primary sources, and descriptions must be concise and factual. Local links are checked in tests; external links still require editorial review.

## Style and Naming

Use Markdown with ATX headings and tables for generated indexes. Edit resource JSON metadata comments and the English/Chinese editorial sections; never hand-edit generated indexes or the `<!-- resource:start -->` managed block. Keep one canonical file per resource, one primary direction, at least two fixed-vocabulary tags, and non-empty interfaces/license/access fields; use `also_in` and `related` for cross-references. Record interfaces as the agent-facing entry points (cli, tcl, python, cpp, rust, shared-library, gui, data). Verify license strings against the source repository; mark non-manufacturable or restricted kits with access `academic` and vendor tools with `commercial` plus the `commercial` tag. Personal experiment results belong in `notes/`, not in resource descriptions. Preserve the exact filename `README_zh.md`.

## Contribution Guidelines

Add resources that help an IC design agent understand designs, call tools, check results, or learn from runnable examples; AI branding is not required. Include a stable primary link, verified license, interface forms, and known maturity or access limitations. Do not copy third-party documentation or code; link and describe concisely. Keep English and Simplified Chinese content aligned. Recent history uses Conventional Commit-style subjects, e.g. `docs: add bilingual tooling resource`.
