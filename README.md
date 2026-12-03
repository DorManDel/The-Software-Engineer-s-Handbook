# Engineering Codex — The Software Engineer's Handbook

A source-traceable, expandable software engineering guide from university foundations to professional practice, with interactive educational labs.

**Status: Milestone 0.1 feature preview.** The public-safe curriculum and source inventory is imported, a browser-first learning shell is running, and the Terminal Academy and C Memory Explorer are instructional prototypes—not full language/operating-system emulators.

## Run locally

Python built-in server (no frontend dependencies):

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

PowerShell:

```powershell
py -m http.server 8000
# Open http://localhost:8000
```

Tests:

```bash
node --test tests/*.test.mjs
python3 scripts/validate.py
cc -std=c17 -Wall -Wextra -Wpedantic -Werror pilot/labs/pointer_demo.c -o /tmp/pointer_demo
/tmp/pointer_demo
```

## First preview features

- **Home:** responsive, accessible navigation for the emerging handbook.
- **Degree Explorer:** all **56 schedule entries** from the published Shenkar four-year B.Sc. curriculum, with year filters and search. Entries are not 56 unique courses and not evidence of personal completion.
- **Terminal Academy:** in-memory, allowlisted command simulator for Ubuntu/Linux and PowerShell, including modeled `wsl -l -v` and `wsl` transitions. Three guided missions use virtual filesystem-state checks rather than guessing based on typed text. No arbitrary code execution and no real WSL integration.
- **C Memory Explorer:** interactive symbolic pointer/value lesson with code preview and quiz.
- **Source Registry:** public sources with provenance; private Drive references stay out of the site.

## Educational architecture

`data/public` contains public sources and official curriculum only. `schemas/` defines the planned content types: evidence, course, topic, assignment and lab. `pilot/` contains an initial MDX chapter skeleton, C17 sample and lab design. `src/terminal-engine.mjs` isolates simulation from browser rendering so its behavior can be tested without a DOM.

**Boundary:** the Engineering Codex owns educational content. Private `ProjectContextManager` (PCM) owns project handoffs/decisions/tasks. Cross-link via immutable repo refs and reviewed metadata, never by exposing PCM catalogs or private academic records.

## Important limitations

1. This static web app has no runtime backend, accounts, language interpreter, integrated local WSL or cloud shell.
2. Simulated terminal files are reset with the session; commands are a curated subset and may differ from full Bash or PowerShell behavior.
3. The C memory addresses are illustrative; they are not machine addresses.
4. Public source links are metadata references, not permission to redistribute course PDFs or copy third-party teaching material.
5. The pilot C chapter is a draft requiring full technical review, reference checks, beginner tests and device testing before a production release.

## Interactive learning labs

See [Lab Standard](docs/LAB_STANDARD.md) and [Lab Decisions](docs/LAB_DECISIONS.md) for the proposed reusable teaching and visual contract. The K-Means lab is available at `labs/kmeans/`; the new `labs/clustering/` preview covers DBSCAN, HAC, Bisecting K-Means and Buckshot with live synthetic datasets. Earlier supervised Applied ML topics are backlog items.

## Progress & next steps

See `docs/PILOT_PLAN.md`, `docs/PCM_INTEGRATION.md`, and `docs/TERMINAL_ACADEMY.md`. The next learning module expands the virtual shell with process concepts (`fork`/`exec`/FDs) as *visual state machines*, followed by a controlled optional local companion for real WSL practice.

## GitHub Pages publishing

The public web app is configured for publishing from `main` using `.github/workflows/pages.yml`.
Deployment packages an explicit allowlist via `python3 scripts/build_pages.py`
into `_site/`; it does **not** publish the repository root, course PDFs,
unreviewed draft assignments, `docs/`, `pilot/` or private source registries.

**One-time owner setup:** In repository **Settings → Pages → Build and deployment**,
choose **Source: GitHub Actions**. The deployment workflow runs after a push to
`main` (or can be dispatched manually). No custom domain is required.

The default public Pages URL is expected to be:
`https://dormandel.github.io/The-Software-Engineer-s-Handbook/`.
Treat this as a proposed URL until GitHub Pages reports a successful deployment.

For a local equivalent of the published artifact:

```bash
python3 scripts/validate.py
node --test tests/*.test.mjs
python3 scripts/build_pages.py
cd _site
python3 -m http.server 8000
```
