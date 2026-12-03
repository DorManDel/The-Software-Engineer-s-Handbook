# Learning lab decisions
Status: owner requested direction; implementation details proposed for review.

| ID | Decision | Reason | Status |
|---|---|---|---|
| LAB-001 | Create focused reusable interactive labs when learning a new substantial mechanism; backfill earlier topics. | Preserve learning beyond individual assignments. | Direction requested |
| LAB-002 | Use a common learning and visual contract, including What/Why/How/How much/When and examples. | Consistency and intuitive explanation. | Proposed v1 details |
| LAB-003 | Keep glossary and advanced details collapsible by default in web labs. | Reduce clutter while keeping reference material available. | Direction requested |
| LAB-004 | Preserve existing Codex theme and separate public educational material from private assignments and PCM. | Consistency, privacy and maintainability. | Existing boundary retained |
| LAB-005 | Publish through reviewable PRs and explicit Pages allowlist, verify live URLs. | Avoid accidental publication and broken links. | Existing process retained |
| LAB-006 | K-Means is the first Applied ML lab; Naive Bayes, Version Space and Decision Trees are backlog candidates. | Reuse earlier learning without delaying submissions. | Proposed order |

See [Interactive Learning Lab Standard](LAB_STANDARD.md) for acceptance criteria. No PCM synchronization is implied by this file.

## Clustering preview checkpoint (2026-12-03)
LAB-007 (proposed): use a single shared clustering explorer for DBSCAN, HAC, Bisecting K-Means and Buckshot. Keep existing K-Means unchanged. Small synthetic fixture and two arcs enable comparisons; the DBSCAN convention counts the point itself. Use a separate pure engine and UI, explicit publication allowlist, and test fixtures. Review pending; no PCM sync implied.
