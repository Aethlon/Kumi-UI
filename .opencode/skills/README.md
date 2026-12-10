# Kumi agentic skills

Load the narrowest skill whose trigger matches; combine `ui-taste` with a Kumi skill for Kumi work. `AGENTS.md` wins on conflict.

- `kumi-ui-use` — building/composing any UI in this repo, choosing a primitive, importing `@kumi/ui`, checking tokens/color/type.
- `kumi-component-authoring` — adding/upgrading `packages/ui/src/<slug>/`, scaffolding, `registry.json`, tests, examples, docs.
- `kumi-motion-interaction` — any animation, transition, overlay, press/swipe/long-press gesture, or living example.
- `ui-taste` — general UI quality (any stack): hierarchy, spacing, contrast, completeness, honesty, restraint, final checklist.

Pairings:
- New Kumi screen: `kumi-ui-use` + `ui-taste`; add `kumi-motion-interaction` if anything animates.
- New Kumi component: `kumi-component-authoring` + `kumi-motion-interaction` (if animated) + `ui-taste` for its example.
- Review/polish pass: `ui-taste` first, then the Kumi skill matching the defect found.

Each SKILL.md: YAML frontmatter (`name` = folder id, one-sentence `description` with triggers) + 60–140 lines of checkable rules.
