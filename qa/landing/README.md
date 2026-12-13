# Landing scorecard

Benchmark: Linear's public hero and section system (left-aligned text on a
shared container grid, flat product mock, restrained type).
Method: self-scored from browser screenshots (desktop 1916px + mobile 390px)
and DOM checks, 2026-12-13. Not blind-judged — treat as directional.

Baseline: user rating 6.5/10 at session start.

| Area | Before | After | Main fault fixed |
| --- | ---: | ---: | --- |
| Hero type & layout | 6 | 9 | Centered 600-weight stack → left-aligned Inter 500, forced line break, contributor pill on the buttons row |
| Mock realism | 5 | 8.5 | Browser chrome, 3° tilt, rainbow pills, cartoon avatars, floating toast → flat app window, neutral labels, initials, one thin run strip |
| Section rhythm | 6 | 8.5 | Mixed header styles → one SectionHeader system (index rule, 500-weight titles), proof strip promoted to a real title + stats row |
| Richness & interactivity | 6 | 8 | Text-only sections → provider-logo strip (real @kumi/icons marks), quiet catalog filter tabs, verified-open FAQ accordion, license spec rows |
| Mobile (390px) | 6.5 | 8.5 | Strip wrapping to two lines, truncated contributor handle → nowrap strip, adaptive handle, scrollWidth == innerWidth verified |

Overall (self-assessed): 6.5 → ~8.5.

Known nits below 10:

- Hero mock is static decoration (aria-hidden); the live demos live in the
  sections below it.
- Announcement strip truncates the install command at 390px (copy button
  still copies the full command).
- Docs bundle chunk-size warning on `npm run build` is pre-existing.
