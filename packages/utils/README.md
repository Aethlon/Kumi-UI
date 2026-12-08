# @kumi/utils

Shared utilities for Kumi. Currently `cn()` — `clsx` + `tailwind-merge`.

Stage 1: the implementation lives here (`src/cn.ts`); the historical
`src/lib/utils.ts` in the app is a one-line bridge re-exporting it, so every
existing `@/lib/utils` import keeps working unchanged.

```ts
import { cn } from "@kumi/utils"
```

Moved verbatim from the app's `src/lib/utils.ts` during package extraction.
