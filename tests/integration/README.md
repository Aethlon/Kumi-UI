# Integration tests (planned)

Intent: **RTL (React Testing Library) integration suites** that exercise
composed, multi-component flows the way users do — beyond the existing
flat interaction tests at `tests/interactions.test.tsx`.

Planned coverage:

- Overlay flows: Dialog/Sheet open → focus trap → escape → focus restore.
- Form flows: Field + validation states, combobox/select keyboard entry,
  date pickers.
- Theme switching: `ThemeProvider` toggling `.light`, persisted
  preference, `prefers-color-scheme` default.
- Showcase-level composition: sidebar + tabs + command palette together.

Entry criteria: extend the `vitest.config.ts` include pattern to
`tests/**/*.test.tsx` subdirectories, reuse `tests/setup.ts`, and prefer
user-event driven queries (`getByRole`, `getByLabelText`) over class or
DOM-structure assertions.
