# Parallel Run

A parallel agent run card: forked task branches joined by a violet elbow rail, nested sub-steps that arrive blurred and sharpen as they settle, green per-task results, a streamed cited answer, and ticking time/sources/tokens stats.

## When to use

- Use it to show several agents working the same prompt in parallel — research splits, fan-out checks, multi-source comparisons — especially when each branch finishes at a different time with its own result.
- Do not use it for a single sequential run (use Run Timeline), a flat batch of counters (use Batch Progress), or an append-only event feed.

## Install

Registry (copy-in source):

```bash
npx shadcn@latest add @kumi/parallel-run
```

Or from npm, bundled with types and the token stylesheet:

```bash
npm install @aethlon/kumi-ui
```

## Usage

The component is presentational — your run state drives it. Pass the tasks with their sub-steps and frozen elapsed/result values, the current phase, and the stats you have accumulated:

```tsx
import { ParallelRun } from "@kumi/ui/parallel-run"

export function ResearchRun() {
  return (
    <ParallelRun
      prompt="Which e-bike under $2,000 suits a 15 km hilly commute?"
      phase="working"
      tasks={[
        {
          id: "torque",
          label: "Search torque tests",
          elapsed: "0.6s",
          steps: [
            { id: "s1", label: "Searching mid-drive torque tests", icon: "search", state: "settled" },
            { id: "s2", label: "Reading 6 reviews", icon: "read", state: "active" },
          ],
        },
        {
          id: "prices",
          label: "Compare prices & warranty",
          elapsed: "2.6s",
          done: true,
          result: "Best price $1,849",
          steps: [
            { id: "s3", label: "Comparing prices", icon: "price", state: "settled" },
            { id: "s4", label: "Retried after rate limit", icon: "retry", tone: "done", state: "settled" },
          ],
        },
      ]}
      stats={{ time: "1.9s", sources: 6, tokens: 16200 }}
      onStop={() => stopRun()}
    />
  )
}
```

## Phases

The header pill follows the run: `Planning` → `<n> working` → `Writing` → `Done` (emerald), or `Stopped` (rose) when stopped. Pass `phase` to control it, or omit it and let it derive from the tasks: any unfinished task with steps is working, all tasks done is done (or writing when an `answer` is present).

During `writing`, the answer block streams under the tasks: reveal the heading word-by-word and append citation lines one at a time — each line fades in as it mounts.

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tasks` | `ParallelRunTask[]` | `—` | Parallel agent branches. Empty renders the header and prompt only. |
| `title` | `ReactNode` | `"Research run"` | Card title. |
| `subtitle` | `ReactNode` | `"<n> agents in parallel"` | Muted line under the title. |
| `prompt` | `ReactNode` | `—` | The user's prompt, dotted row at the top of the body panel. |
| `splitLabel` | `string` | `"Split into <n> parallel tasks"` | Fork note under the prompt. |
| `phase` | `"planning" \| "working" \| "writing" \| "done" \| "stopped"` | derived | Controlled phase pill. |
| `answer` | `ParallelRunAnswer` | `—` | Heading + numbered citation lines under the tasks. |
| `stats` | `ParallelRunStats` | `—` | Footer counters: time, sources, tokens (formatted `685` → `1.5k` → `16.2k`). |
| `showStop` | `boolean` | `true` | Show the Stop button (`Reset` once done/stopped). |
| `onStop` | `() => void` | `—` | Fired by the Stop/Reset button. |
| `variant` | `"default" \| "quiet"` | `"default"` | Card chrome, or quiet for embedding. |
| `size` | `"sm" \| "md"` | `"md"` | Density. |
| className | string | — | Merged after the component classes |

### Task fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable task identity. |
| `label` | `string` | `—` | Task label on the branch row. |
| `elapsed` | `string` | `—` | Elapsed display, e.g. `"0.6s"`; freezes when done. |
| `steps` | `ParallelRunSubStep[]` | `—` | Nested sub-steps with tree elbows. |
| `result` | `string` | `—` | Green result line shown once done. |
| `done` | `boolean` | `false` | Finished branch: green check, rail and result turn emerald. |

### Sub-step fields

| Field | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | `—` | Stable step identity. |
| `label` | `string` | `—` | Step label. |
| `icon` | `"search" \| "read" \| "retry" \| "price" \| "gear" \| "doc"` | `"doc"` | Glyph before the label. |
| `tone` | `"default" \| "warning" \| "done"` | `"default"` | `warning` renders the rose rate-limit treatment. |
| `state` | `"active" \| "settled" \| "pending"` | `"settled"` | Active steps blur in and sharpen on settle; a shimmer bar runs under the active step. |

## Variants

- `variant="quiet"` drops the card chrome so the run can sit inside another surface.
- `size` adjusts density only; branch and phase semantics are identical at every size.

## Accessibility

- The phase pill carries `role="status"` with the phase in text — state is never conveyed by colour alone (spinners, green checks and results restate it).
- Icons are decorative (`aria-hidden`); task labels, elapsed times, results and stats carry the meaning.
- The spinner, shimmer sweep and sub-step blur-to-sharp transition collapse under `prefers-reduced-motion`; the correct end state renders immediately.
- Elapsed times, citation numbers and stats use `font-dotmatrix` with tabular figures; body text stays `font-normal`.

## Do / Don't

- Do freeze each task's `elapsed` the moment it completes — the frozen number is the record of how long that branch took.
- Do count stats up from your own run state (only while running); the component formats but never advances them.
- Don't mark a task `done` before its last sub-step settles — the blur-to-sharp settle is what earns the green check.
- Don't use it for sequential steps with no fan-out (use Run Timeline).
