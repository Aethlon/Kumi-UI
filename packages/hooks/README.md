# @kumi/hooks

Shared React hooks for Kumi.

Stage 1: implementations live here; `src/hooks/use-mobile.ts` in the app is a
bridge re-export, so existing `@/hooks/use-mobile` imports keep working.

```ts
import { useIsMobile } from "@kumi/hooks"
```

- `useIsMobile()` — `true` below the 768px breakpoint (`matchMedia` listener,
  initial `undefined` coerced to `false`). Moved verbatim from the app.
