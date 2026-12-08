# Design direction — borderless landing, minimal components

Two surfaces, two densities. The landing sells the system; the component pages
get out of the way.

## Landing — borderless, editorial

**Rule: no boxes.** Cards are banned on the landing except where the surface
*is* the product (a live stage). Structure comes from spacing, hairlines and
type — never from nested cards.

| Element | Rule |
|---|---|
| Sections | Separated by a single hairline (`border-t border-border/40`) + `pt-16 sm:pt-24`. No stacked cards. |
| Live demos | One rounded stage per section, `rounded-3xl bg-card` — the only card-like surface allowed. |
| Type | Display `text-5xl/6xl` semibold tight; lede `text-lg` normal, `max-w-[62ch]`; body `text-sm` muted. |
| Labels | At most one eyebrow per section (mono, uppercase, xs). No label above every block. |
| Grid | 12-column max-width `80rem`, gutters `1.5rem` mobile / `2.5rem` desktop. |
| Density | Sections breathe: `gap-16` between blocks, `gap-6` inside. |
| Motion | Section reveal: fade + 8px rise, `--ease-smooth`, stagger 60ms. Nothing bounces. |
| CTA | Primary solid, secondary ghost text with arrow. No third button style on the page. |

**Section order:** hero (copy + live stage) → marquee (hairline-bounded) →
one live playground → signature rows (text ↔ demo, alternating, no cards) →
components index (hairline table, not cards) → install (single panel) →
principles (3 columns, hairline top, no boxes) → CTA → footer.

## Component page — minimal

**Rule: one surface only.** The stage is the only panel. Everything else is
text on the page background.

| Element | Rule |
|---|---|
| Header | Category as a small muted line (not uppercase), H1 `text-3xl/4xl`, description `max-w-[62ch]`. |
| Install | Mono command + copy icon, no card, hairline above. |
| Rail | Borderless stack: Install → About → Meta (definition list) → Docs link. Hairline between sections. Width 16rem, sticky. |
| Stage | Unchanged stage panel, caption underneath (slug + hint) over a hairline. |
| Docs | Same page, `id="component-docs"`, `scroll-mt-24`. Sections separated by hairlines, no nested cards. |
| Labels | One eyebrow maximum (category). Meta labels are small muted text, not uppercase mono walls. |
| Nav | Prev/next as borderless text links over a hairline. |

## Tokens that carry this

- `--border` hairlines at `/40` opacity
- `--shadow-card` only on the stage
- `--duration-layout` + `--ease-smooth` for reveals; nothing else

## Anti-patterns (currently in the build)

- Card-in-card nesting (rail cards inside the page).
- Uppercase mono labels above every block (`CORE`, `CATEGORY`, `FILE`, `DEPS`).
- Arbitrary page padding (45/63/108px) with no scale.
- Empty stage with a single row of controls and 600px of dead height.
- Static demos with no controls and no state.

These are being replaced by the minimal component page, the interactive props
playground, and the borderless landing pass.
