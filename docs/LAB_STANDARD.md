# Interactive Learning Lab Standard (v1)
Status: proposed baseline for review; 2026-12-01.
Applies to Engineering Codex labs across all courses.

## Learning contract
- Start with What / Why / How / How much / When: problem, purpose, mechanism, inputs and outputs, dimensions/units, cost or trade-offs when relevant, and use cases.
- Explain the idea before syntax. Use one small worked example and one realistic example; label illustrative vs measured data. Map steps to actual code, variables and types.
- Provide a short guided path: goal → example → interactive steps → explanation → verification → recap. Keep deeper material optional.
- Show state transitions, data structures, formulas and their effects where useful. Every interaction should teach something, not merely decorate.
- Give a few guided questions, hints, feedback and an explanation of the answer. Do not make completion of a submission depend on a lab.
- Include a compact glossary, preferably native collapsible details/summary closed by default, and a data-structure reference when appropriate. Link shared concepts instead of duplicating large explanations.
- State assumptions, limitations, sources and reproducibility settings. Distinguish simulation, real execution and precomputed output.

## Visual and interaction contract
- Follow the existing Codex design system: dark surfaces, purple accents, restrained yellow highlights, consistent type, spacing, buttons and semantic colors. Reuse approved shell/components; do not introduce an unrelated visual theme.
- Use responsive desktop and mobile layouts, clear hierarchy, accessible contrast, keyboard/touch controls, visible focus, reduced motion and text alternatives. Do not encode information only by color.
- Show the current step, input, output and relevant code together where space permits; stack on small screens. Provide reset, previous/next and deterministic presets where appropriate.
- Keep English code/identifiers and diagrams; support Hebrew explanations and RTL where used, with LTR code and matrices. Avoid unnecessary scroll and visual clutter.
- Separate simulation logic from rendering for new substantial labs. Prefer shared components and testable pure functions; do not refactor existing working labs merely to comply with v1.

## Repository and publication contract
- New lab: labs/<topic-slug>/index.html or existing modular equivalent; stable relative URLs; navigation registration and explicit scripts/build_pages.py allowlist entry.
- Include concise metadata: course/topic, learning goals, public references, assumptions, demo/test cases, version and review state.
- Source → evidence → learning design → implementation → tests → review → publish. Work on feature/development branches and use PRs. Do not bypass owner approval or publish private coursework, solutions restricted by instructors, student IDs or private PCM material.
- Verify numerical examples, deterministic cases, reset, navigation, keyboard/mobile behavior, and Pages build. Run existing repository checks. Confirm deployed URL before using it as an active submission link.
- Log decisions and checkpoints in reviewable repository docs; PCM receives only approved checkpoint metadata per docs/PCM_INTEGRATION.md. Public lessons must not depend on PCM at runtime.

## Definition of done
A beginner can explain the mechanism, follow a small example, inspect inputs/outputs, and answer a short question; sources and limitations are clear; behavior and layout are verified; the owner approves and deployment is confirmed.

## Backlog (not implemented)
| Topic | Proposed lab |
|---|---|
| Naive Bayes | Play Tennis conditional probabilities, priors, posterior and prediction |
| Version Space | Candidate Elimination, S/G boundaries and hypothesis-space diagram |
| Decision Trees | Entropy, information gain, split selection and tree growth |
| K-Means | Existing lab; maintain initialization, distance, assignment, updates and convergence; add collapsible glossary |
| Future course topics | Apply the contract where a meaningful interactive example exists |

Keep the first version small: finish the academic task first; build a focused reusable lab, not a separate large project for every exercise.

## Clustering preview (2026-12-03)
`labs/clustering/` adds four modes: DBSCAN with an inspectable neighborhood and queue, HAC with three linkage options, Bisecting K-Means with SSE selection, and Buckshot with sample → HAC → centroid → Lloyd steps. Public synthetic fixtures only. Review and browser/device checks remain required before publication.
