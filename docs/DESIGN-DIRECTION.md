# Design direction — calm obsidian surfaces, live dotted stages

Two densities, one token contract. The landing introduces the system and open-source ethos; component pages keep the dotted stage hero-forward with Customize controls anchored below.

## Landing (`apps/docs/src/pages/Overview.tsx`)

- **Section cadence:** Full-bleed dark obsidian Hero (with interactive 4-tab live stage: NodeCanvas, CitedAnswer + LatticeLoader, ApprovalGates, LatencyRange) → `01` Spatial workflow canvas (`NodeCanvas`) → `02` Architectural anatomy bento (`AgentPlan`, surface & telemetry tokens + `LatticeLoader` strip, `AgentCheckpoints`, 4 design principles) → `03` Drop-in integration (`Quickstart`) → `04` Open Source & MIT community (`https://github.com/Aethlon/Kumi-UI`, GitHub issue requests, motion/UI contribution priority) → Footer.
- **Flat hairline discipline:** Bento cards, code containers, and stage wells use crisp `border border-border/35` flat rims rather than blurry stacked drop shadows or pill-heavy corner radii (`--radius: 0.5rem`).
- **Typography:** Display `text-4xl/6xl` `font-semibold`; section titles `text-3xl/4xl`; body `text-base/sm` `font-normal`; data strips `font-dotmatrix`. Zero `font-bold`.

## Component Pages (`apps/docs/src/DemoFrame.tsx` + `ComponentView.tsx`)

- **Dotted canvas well:** Every component renders inside `[data-stage-frame]` (`rounded-2xl border border-border/35 bg-background/85`, `20px × 20px` subtle dot grid, `min-h-[280px] sm:min-h-[340px]`) so compact controls (`Badge`, `Button`, `Switch`, `Avatar`, `IconButton`) have breathing room.
- **No chrome clutter:** No `"Live preview"` badge and no `"Replay"` button. Toolbar provides `Preview` / `Code` tabs, `Fullscreen` portal toggle (`Esc` exits), `Theme`, `View`, and `Copy`.
- **Customize panel below canvas:** Live controls (`chips`, `select`, `switch`, `slider`, `text`) from `packages/ui/src/playground.ts` dock cleanly below `[data-stage-frame]` in ReactBits style.
- **Looping examples:** Kinetic and multi-step demos (`Carousel`, `BlurText`, `TextScramble`, `StreamingText`, `CountUp`, `Bubble`, `Message`, `MessageScroller`, `ReasoningSummary`, `SourceCard`, `LatticeLoader`) loop calmly on their own schedule rather than requiring manual replay clicks.
- **Agent Gallery (`AgentGallery.tsx`):** Cards render flat inside dotted canvas wells (`wide: true` for branching graphs/trees/queues) with zero card-inside-card shadow mud.
