# Contributing

Thanks for helping build this catalog of IC design tooling for agent builders.

## What belongs here

Resources that help an IC design agent understand a design, use engineering tools, check results, or learn from working examples: parsers, simulators, synthesis and physical design tools, PDKs, reference designs, analog/RF tools, and agent integrations. A project does not need to use AI or describe itself as agentic. Research code and half-finished projects are welcome when their maturity is noted.

## Adding a resource

1. Copy `templates/resource.md` to `resources/<direction>/<id>.md`. The `id` must be a lowercase hyphen slug and match the filename; the direction must exist in `data/taxonomy.json`.
2. Fill the JSON metadata comment:
   - `tags`: at least two, from the fixed vocabulary in `data/taxonomy.json`.
   - `types`: tool / library / framework / pdk / design / research / benchmark.
   - `interfaces`: how an agent can call it — cli, tcl, python, cpp, rust, shared-library, gui, data.
   - `license`: verified SPDX-style string (e.g. `Apache-2.0`, `MIT / Apache-2.0`, `MIT-style (UC Berkeley)`).
   - `access`: `open`, `academic` (restricted/academic kits such as ASAP7), or `commercial`.
   - `links`: HTTPS primary sources; kinds are `repository`, `source`, `docs`, `paper`.
   - `summary`: exactly two one-line strings, English then Simplified Chinese.
   - `related` / `also_in`: cross-references to existing ids / secondary directions.
3. Write the `## English` and `## 简体中文` sections: concrete capabilities, agent-facing interfaces and I/O formats, verified limitations. Keep both languages aligned. Do not edit the `<!-- resource:start -->` block; it is generated.
4. Regenerate and validate:

```sh
python3 scripts/catalog.py
python3 scripts/catalog.py --check
python3 -m unittest discover -s tests
git diff --check
```

## Repository metadata

GitHub stars, push times, and archived flags are snapshots in `data/repo-stats.json`, refreshed with `python3 scripts/catalog.py --refresh` (uses `GITHUB_TOKEN`/`GH_TOKEN` or a local `gh` login when available). Failed refreshes keep the previous snapshot and record the attempt. Missing data is not zero. Counts reflect attention and maintenance activity, not tool quality.

## Experiment notes

Personal run records (commands, environments, results, pitfalls) go in `notes/`, one topic per file named `tool-topic.md`. These are editorial content, not generated, and may later be distilled into agent skills.

## Website

The bilingual website in `site/` is generated from the same resource files:

```sh
cd site
npm install
npm run dev      # local dev server (exports data first)
npm run build    # typecheck + build + prerender all pages
npm test         # verify the prerendered build
```

For GitHub Pages builds set `SITE_BASE=/awesome-ic-design-tooling/` and `SITE_URL=https://fengchuimailang.github.io/awesome-ic-design-tooling/`. Deployment runs automatically via `.github/workflows/deploy-website.yml` when resources, data, scripts, or site files change on `main`.

## Style

- Link primary sources; do not copy third-party documentation or code.
- Attribute performance claims to their source; distinguish vendor reports from independent evaluation.
- Keep descriptions factual and concise; update existing entries when a project changes substantially.
- Use Conventional Commit-style subjects, e.g. `docs: add ngspice resource`.
