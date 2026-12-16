# Machine Learning Labs / R0.1 review
Status: preview branch, no owner approval or deployment yet.

## Scope and teaching contract
Reuse LAB_STANDARD.md and the existing K-Means lab. The ML catalog is a single entrance from the existing Handbook. New labs use the shared dark theme and native, accessible controls, and keep computation separate from view. Use Hebrew explanations, English identifiers, diagrams and code, with optional glossary and enrichment. Every lab must cover what, why, process, worked example, complexity/trade-offs, code mapping, verification and limitations.

SVM: five-step linear geometric walkthrough (data and possible separators, perpendicular distance, midpoint, maximum margin, canonical notation). The exploration varies unit-normal angle and offset and evaluates signed distances. XOR illustrates a manual feature lift to z=x1*x2. This is a deliberately small synthetic example, not a general SVM solver or the private exercise. The original private study visuals remain in the owner's source files. No personal identifiers, course PDFs, classmates' work or private submission solutions enter the public repository.

## Backfill order (proposed)
- Existing: K-Means (preserve and review integration; no rewrite).
- R0.1: SVM preview and ML catalog.
- R0.2: KNN (distance/neighbor ranking, voting, K; compare time/space cost) and HAC (Single/Complete linkage, dendrogram).
- R0.3: EM/GMM (responsibility, means, variances, iteration) and DBSCAN (epsilon, minPts, core/border/noise).
- R0.4: Naive Bayes (priors and conditional probabilities), Decision Trees (entropy and information gain), Version Space (S/G bounds).
- Review other course topics against actual course materials before adding catalog items. No assertion of completeness or personal course completion.

## Claude handoff
1. Work from the review branch after checking existing PRs and LAB_STANDARD.md. Do not change main, publish, or rewrite existing labs without approval.
2. Review SVM independently: math, numerical edge cases, keyboard, mobile, RTL/LTR, navigation and browser console. Run node --test tests/*.test.mjs and python3 scripts/validate.py; python3 scripts/build_pages.py.
3. Propose separate feature branches for KNN and HAC, using the shared CSS and pure engine modules. Add deterministic tests and catalog registration. No duplicate CSS or separate apps; do not mark a lab ready before functional tests pass.
4. Keep each PR small and point to related decisions. Report exact commit/PR, tested behavior and limitations.
5. Domain deployment is a future task: review public content, merge with owner approval, verify existing GitHub Pages build, then decide a domain path/subdomain with owner (e.g. handbook.dormandel.com). Configure DNS and HTTPS only after approval; verify links and mobile layout. No domain settings changed.

## Acceptance
- Existing K-Means, terminal and degree pages remain intact.
- SVM five steps, manual angle/offset, reset, glossary, quiz, XOR tab work on desktop/mobile.
- Numeric examples independently tested; controls and accessible names verified.
- Explicit allowlist includes only public assets; no private coursework.
- Owner review required before merge or launch.
