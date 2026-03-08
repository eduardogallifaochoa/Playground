# Manual Verification Checklist

## Core app behavior
- [ ] App loads in browser without console errors.
- [ ] Default dataset is selected on first load.
- [ ] Controls are disabled during dataset loading, then re-enabled after completion/failure.
- [ ] Switching dataset updates:
  - [ ] summary panel
  - [ ] all 3 insight cards
  - [ ] Ask Montgomery context/answers
  - [ ] Why this matters section
- [ ] Rapid dataset switching does not produce stale/mixed content from prior selections.

## Insight quality and constraints
- [ ] Exactly 3 insight cards are rendered for each supported dataset.
- [ ] Insight evidence matches visible dataset metrics.
- [ ] No chart section appears in core MVP.

## Ask Montgomery behavior
- [ ] Prompt buttons return immediate deterministic responses.
- [ ] Free-text questions with supported intents return relevant answers.
- [ ] Unsupported questions return clear fallback guidance.
- [ ] No claim of full NLP or live AI is shown.
- [ ] Ask panel shows a truthful loading/limited-context message when data is not ready.

## Data transparency
- [ ] Source note is visible for selected dataset.
- [ ] Fallback sample usage is explicitly labeled.
- [ ] No text implies all values are fully real-time or fully official extracts.

## UX and accessibility basics
- [ ] Text contrast is readable.
- [ ] Layout works on desktop and mobile viewport widths.
- [ ] Buttons and inputs are keyboard accessible.
- [ ] Visible focus ring appears when tabbing through selector, prompt buttons, input, and Ask button.
- [ ] `aria-busy` toggles correctly during load transitions.

## Documentation alignment
- [ ] README matches implemented features.
- [ ] `pitch.md`, `demo-script.md`, and `prd.md` reflect current scope.
- [ ] Stretch items are listed as not implemented.

## Known gaps (fill after final review)
- [ ] Browser interaction was not executed in this environment, so click-path validation is pending.
- [ ] Data values are partially fallback sample values and not a complete direct export from Montgomery portal tables.
