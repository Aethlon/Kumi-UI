# Spacing system — measured

Every gap, pad and margin comes from one scale. No arbitrary values: `13px`,
`7px`, `-2px` and `mt-7` are how a system dies.

Based on: IBM Carbon 2x grid (8px mini unit, spacing-01…13), Material's
8dp layout / 4dp internal grid, CMS 8px spacer scale, and the "4pt vs 8pt"
argument that line-height — not density preference — decides the unit.

---

## 1 · The unit

- **Base unit: 8px.** All layout spacing is a multiple of 8.
- **4px half-step** for inside a control (icon↔label, chip padding, hairline offsets).
- **2px** only for hairline/focus-ring offsets.
- **Root is 16px** (`html { font-size: 100% }`), so Tailwind's rem spacing
  lands exactly on the grid: `p-2` = 8px, `p-4` = 16px, `p-6` = 24px,
  `p-8` = 32px, `p-12` = 48px, `p-16` = 64px, `p-24` = 96px.
- Type is rem-based and scales with the reader's font size; spacing does not
  need to (Carbon: spacing tokens are not responsive). If a consumer raises
  `html { font-size }`, type scales and spacing stays measured.

## 2 · Scale

| Token | px | rem | Tailwind | Use |
|---|---:|---:|---|---|
| `--space-0` | 0 | 0 | `p-0` | reset |
| `--space-1` | 2 | .125 | `p-0.5` | hairline offset, focus ring |
| `--space-2` | 4 | .25 | `p-1` | icon nudge, badge padding |
| `--space-3` | 8 | .5 | `p-2` | tight inline gap, chip gap |
| `--space-4` | 12 | .75 | `p-3` | input padding, compact control |
| `--space-5` | 16 | 1 | `p-4` | default component padding / gap |
| `--space-6` | 24 | 1.5 | `p-6` | card padding, block gap |
| `--space-7` | 32 | 2 | `p-8` | between components |
| `--space-8` | 40 | 2.5 | `p-10` | small section gap |
| `--space-9` | 48 | 3 | `p-12` | section gap |
| `--space-10` | 64 | 4 | `p-16` | large section gap |
| `--space-11` | 80 | 5 | `p-20` | page block separation |
| `--space-12` | 96 | 6 | `p-24` | hero / major division |
| `--space-13` | 128 | 8 | `p-32` | full-bleed band |

Skipped steps are intentional: 10, 20, 28, 36 … do not exist. If the value you
want is not on the scale, the answer is a different token, not a new number.

## 3 · The proximity law

> Space inside a group is smaller than space between groups.

| Relation | Value |
|---|---|
| Label ↔ its control | 8px (`gap-2`) |
| Title ↔ description | 8px |
| Between fields | 16px (`gap-4`) |
| Between cards in a grid | 24px (`gap-6`) |
| Between sections | 96px (`pt-24`) + hairline |
| Heading ↔ content it introduces | 16px below, 48px above |

A heading equidistant from the block above and below belongs to neither. Space
above a heading is always larger than space below it.

## 4 · Vertical rhythm

- Body line-height 1.5 → 16px text on a 24px line = 3 × 8. On the grid.
- Two body sizes only: `text-sm` (14/20) and `text-base` (16/24).
- Display sizes 32/40, 40/44, 56/60 — all even multiples.
- Paragraph gap: 16px (`space-y-4`).
- Section top padding: 64px mobile → 96px desktop, hairline above.

## 5 · Horizontal rhythm

| Container | Value |
|---|---|
| Page gutters | 20px mobile (`px-5`), 40px tablet (`px-10`), 56px desktop (`px-14`) |
| Max page width | 1280px (`max-w-[80rem]`) |
| Max prose measure | 62ch |
| Grid | 12 columns, 24px gutters (`gap-6`), 16px on mobile (`gap-4`) |
| Component page | stage `1fr` + rail `16rem`, `gap-10` |
| Component stage inner | 32px (`p-8`), 48px on `sm+` (`sm:p-12`) |
| Rail stack gap | 24px (`gap-6`) between groups, 8px inside |

## 6 · Component-internal standard

| Element | Fixed size |
|---|---|
| Control height | xs 24, sm 28, md 32, lg 36, xl 40 |
| Icon in control | 16px, 14px for xs |
| Button padding-x | 10px (`px-2.5`), 8px for xs |
| Card padding | 16px (`p-4`), 24px for feature cards |
| Menu item | 8px × 24px, 2px vertical gap |
| Hairline | 1px at `--border` 40% |
| Focus ring | 3px, offset 2px |

## 7 · Density rules

1. Dense zones (tables, logs, menus) use the 4px half-step; the page stays on 8s.
2. Empty stage height must be content-driven: `min-h` is a floor, not a target.
3. Never pad to "fill" a layout — center content instead.
4. One panel per page (the stage). Everything else is space + hairline.

## 8 · Enforcement

- Grep for off-scale values before a PR: `mt-7|p-5 |gap-3\.5|py-13|mb-9`.
- Arbitrary bracket values must reference a token: `p-[var(--space-6)]`, never `p-[23px]`.
- New components use only tokens from §2.
- Agents: see `docs/AGENT-GUIDE.md` §2 for the same rules in workflow form.
