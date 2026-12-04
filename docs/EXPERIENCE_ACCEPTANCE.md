# Planriva interactive experience — acceptance gate

Current Framer draft: https://framer.com/projects/JdP37IdQucGT7QTnyN0r
Original case: https://contra.com/p/sNvMRMog-planriva-making-architectural-decisions-reviewable
Interaction reference: https://tympanus.net/codrops/2026/10/12/heron-ai/
Brand rules: ../AGENTS.md

## Source and art direction

- All scenes must share one dimensionally consistent project; original project visuals are preferred over synthetic substitutes.
- Synthetic geometry is a functional fixture, not evidence of architectural-grade production rendering or a live BIM integration.
- Original Contra cover and video poster were imported into Framer; frame-level visual inspection and source geometry validation remain blocked.
- Wordmark only, no terminal punctuation, no decorative icons, no generic visual placeholders.
- Art direction must be judged on actual rendered composition, linework, materials, spatial consistency and purposeful motion against the reference, not compilation.

## Interaction gates

| ID | Criterion | Current evidence |
| --- | --- | --- |
| EXP-01 | Plan, model and layers retain the same source geometry | Implemented in code; visual/geometry review pending |
| EXP-02 | Desktop scroll changes chapter and layer spacing reversibly | Implemented; live browser test pending |
| EXP-03 | Selection reveals matching issues; touch can exit inspection mode | Implemented; pointer/touch testing pending |
| EXP-04 | Revision divider responds to drag and accessible range input | Implemented; pointer/touch/keyboard testing pending |
| EXP-05 | Focus selected issue; restore full drawing; toggle services independently | Implemented; interaction testing pending |
| EXP-06 | Decisions retain sources; reset and export behave correctly | Implemented; end-to-end testing pending |
| EXP-07 | Reduced motion, keyboard navigation, focus, contrast and readable controls | Implemented in part; manual accessibility audit pending |
| EXP-08 | Desktop 1200px and tablet 810px full-page layout | Framer returns measured frames; visual inspection blocked |
| EXP-09 | Mobile 390px and 320px, touch, no clipping or overflow | BLOCKED: 390px canvas reports 200px height; 320px not tested |
| EXP-10 | No unverified technical claims or misleading source labels | Source labels present; final copy review pending |
| EXP-11 | Professional architectural quality and brand fidelity | NOT ACCEPTED; source media imported but not visually inspected |
| EXP-12 | Approval and release | Not published; manual approval required |

## Evidence

2026-12-04: code diagnostics reported zero errors. Desktop canvas: 1200 × 5505. Tablet: 810 × 3074. Phone: 390 × 200 (unexpected placeholder). These measurements do not establish rendered quality or working interactions.

Do not mark acceptance gates passed without the specified evidence. Do not publish until visual and interaction QA, mobile sizing, and user approval are complete.

## Superseding direction — centered architectural film (4 December 2026)

The preceding workbench implementation has been superseded on the Framer homepage. Retain the prior criteria as history; verify the new scroll-driven experience separately. Six scenes: design intent, structure and explicit group consolidation, source-backed property assignment, architect review, dimensioned plan, and review record. The same illustrative geometry interpolates from axonometric projection to orthographic plan. Local merge/undo, property apply/undo, review decisions, JSON and SVG export are implemented in code; actual browser execution has not been verified. No native BIM edits are performed. Source asset fidelity and architectural quality remain unaccepted.

New hard gates: centered model dominates every scene; no split-screen workbench or repeated cards; no geometry substitution across scroll; manual approval cannot be triggered by scrolling; final output distinguishes source-backed, applied and unresolved states. Visual/motion review at all sizes and export validation are required. Latest diagnostics: zero errors; desktop 1200 × 6922, tablet 810 × 7340, phone 390 × 200 (still BLOCKED). Not published.
