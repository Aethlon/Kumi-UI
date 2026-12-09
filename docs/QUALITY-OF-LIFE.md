# Quality of life — interaction standards

Every docs page, shell affordance and component demo must meet this list.
It is a floor, not a menu: if a row cannot be ticked, the work is not done.

| Area | Standard | How to verify |
|---|---|---|
| Copy feedback | Copy buttons show `Copied` for ~1.6s, announce via `aria-live`, and reset without leaving a stale label. Clipboard API failure falls back to `execCommand`, then selects the source and says `Press ⌘C` / `Ctrl+C`. | Click each button, deny clipboard permission, paste into an editor. |
| Focus restore | Dialogs, drawers and popovers return focus to the control that opened them. Route changes put focus on the page landmark, not `<body>`. | Open and close every overlay with the keyboard; Tab twice. |
| Scroll restoration | New routes start at the top; a `?section=` deep link lands on its heading once and never re-scrolls on later navigation. Back/forward keeps the router's scroll intent. | Reload a shared anchor link; navigate away and back. |
| Touch targets | Every interactive element is ≥44×44px on coarse pointers, or expands its hit area (`after:-inset-3`) to that size. Icon-only buttons always have `aria-label`. | Inspect at 390px with touch emulation. |
| Reduced motion | `prefers-reduced-motion: reduce` removes transitions and turns smooth scrolling into an instant jump. No new springs. | Toggle OS motion reduction, exercise dialogs, toasts, back-to-top. |
| No layout shift | Disclosure chevrons, copy labels, counters and badges reserve their space. No skeleton appears after content. | Reload slowly; watch CLS in devtools Performance. |
| Mobile overflow | Long code, URLs and tokens scroll inside their own box; the page never scrolls horizontally at 320/390px. | `document.scrollingElement.scrollWidth === clientWidth` at 390. |
| Theme without flash | The inline `index.html` script sets `.light` / `data-theme` before first paint, matching `kumi-theme` in localStorage and the OS preference. | Set light, reload in dark mode; no white or dark flash. |
| Keyboard completeness | Every action is reachable by Tab and operable with Enter/Space. Global shortcuts ignore inputs, textareas and contenteditable. `[` opens shortcuts, `⌘K` opens search, `Escape` closes. | Unplug the mouse for one full pass. |
| Anchors | Rendered `h2`/`h3` ids are stable and linkable; anchors carry `scroll-mt` for the sticky header and reflect the active section in the TOC. | Copy a heading link, open it in a new tab, watch TOC highlight. |
| Empty & error states | Search, 404 and clipboard failures say what happened and what to do next, in prose — never a bare spinner or a silent no-op. | Trigger each state deliberately. |
| Typography measure | Guide prose is capped at 62ch; block spacing sits on the 8pt grid (8/16/24/32/40). | Inspect a long paragraph at 1440px. |

## Shared primitives

Use these instead of re-implementing behaviour:

- `apps/docs/src/components/useCopy.ts` — clipboard + 1.6s feedback + legacy fallback.
- `apps/docs/src/components/ScrollProgress.tsx` — 1px reading-position hairline.
- `apps/docs/src/components/BackToTop.tsx` — appears after 800px, motion-safe.
- `apps/docs/src/components/ShortcutsDialog.tsx` — `[` opens the shortcut sheet.

## Checks before review

```bash
bun run typecheck
bunx oxlint apps/docs/src/pages/MdxDoc.tsx apps/docs/src/CodeBlock.tsx apps/docs/src/components
```

Screenshots at 390×844 and 1440×900 are required for any interaction change.
