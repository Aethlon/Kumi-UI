# Run Diff

Changed-files summary for a run with status counts, +/- totals and selectable rows. Agent components make execution visible: plans, tool calls, approvals, and handoffs.

## Installation

```bash
npx shadcn@latest add @kumi/run-diff
```

## Usage

```tsx
import { RunDiff, type RunDiffFile } from "@/components/ui/run-diff"

export default function RunDiffDemo() {
  const [files, setFiles] = React.useState<RunDiffFile[]>(SEED)
  const [path, setPath] = React.useState("none")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <RunDiff files={files} runsChanged={2} subtitle="RUN-0420 vs RUN-0417" onSelect={(file) => setPath(file.path)} />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          disabled={files.length >= 4}
          onClick={() =>
            setFiles((rows) => [...rows, { path: "src/agent/verify.ts", status: "added", additions: 27, deletions: 0 }])
          }
        >
          Simulate added file
        </Button>
        <p aria-live="polite" className="min-w-0 flex-1 truncate font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {path.toUpperCase()}
        </p>
      </div>
    </div>
  )
}
```

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `files` | `RunDiffFile[]` | `[]` | Changed files: `path`, `status` (`added` / `modified` / `deleted` / `renamed`), optional `additions` / `deletions` / `id` |
| `runsChanged` | `number` | — | Runs touched, shown in the summary strip when provided |
| `title` / `subtitle` | `string` | `"Run diff"` | Heading and secondary line |
| `onSelect` | `(file, index) => void` | — | Fires when a file row is selected |
| `variant` / `size` | cva variants | `default` | Surface chrome and density |

## Accessibility

- Run state is written out in text (running, paused, blocked, done) — never color alone.
- Approve / deny actions are real buttons reachable with Tab and operable with Enter or Space.
- Interactive elements keep a visible focus-visible ring — it is never removed.
- Icon-only controls carry an aria-label, and state is never conveyed by color alone.
- Keyboard: `Tab` — Reach decision actions (approve, deny, undo).

## Motion

- State morphs (pending → approved, running → complete) fade and shift a few pixels with ease-smooth.
- Spinners and breathing dots are the only continuous motion, and they stop when the state settles.
- prefers-reduced-motion is honoured globally, so motion collapses for users who request it.
- Transitions are eased tweens only — never spring physics.

## When to use

- Execution visibility: plans, tool calls, approvals and handoffs.
- Every run state should be honest — running, paused, blocked, done.

## When not to use

- For decorative status — if nothing is executing, show a badge instead.

## Related

- [`run-export`](#/docs/run-export) — Run Export
- [`run-fork`](#/docs/run-fork) — Run fork

## Motion

- File rows cascade in on mount (30ms stagger) and the selected-file summary reveals on every selection change.
- Counters pop when the diff totals change; status badges tween their tone.
- Rows keep press feedback and 44px touch targets on phones; reduced motion collapses every reveal to its end state.
