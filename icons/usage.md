# Planriva icon system v0.3 — website adapter

The shared native 16px registry matches the IFC Studio adapter. Old 24px masters remain in v0.2; new concepts have native 16px only. The CSS adapter is scoped to the currently deployed review DOM at the inspected bundle index-Bjmou-iI.js. Do not copy its positional selectors into a new implementation: the centered scroll narrative should use explicit intent IDs (floor-plan, bim-model, group-elements, properties, discrepancy, evidence, trace) attached to real stages, not decorative graphic badges. No automated acceptance from this branch.

## Existing review mapping
- `.appSteps>button:nth-child(1)` → `floor-plan`
- `.appSteps>button:nth-child(2)` → `discrepancy`
- `.appSteps>button:nth-child(3)` → `evidence`
- `.appSteps>button:nth-child(4)` → `trace`
- `.choiceButtons>button:nth-child(1)` → `clarify`
- `.choiceButtons>button:nth-child(2)` → `keep-review`
- `.drawingToggle` → `floor-plan`
- `.evidenceList>div:nth-child(1)>dt` → `revision`
- `.evidenceList>div:nth-child(2)>dt` → `evidence`

No new capabilities, no new CTAs, no changes to React handlers or source/model geometry. Request clarification and Keep for review are distinct; neither is an Accept change. Labels and chosen state remain visible. CSS masks are decorative, inherit currentColor, are supported by modern Chromium/WebKit, and are omitted on unsupported renderers. For a source rebuild prefer a trusted inline SVG component over positional selectors. The historical wordmark dot and p. badge are visually suppressed in the legacy review, following AGENTS.md. Do not ship other historical style changes. Preserve numbers on desktop, hide redundant step numbers in narrow supported layouts. Verify actual website at 320/390/768/1440, keyboard and reduced motion, and the final decision/restart paths before publishing. No change to the centered-model motion direction. Branch preview, not production release.
