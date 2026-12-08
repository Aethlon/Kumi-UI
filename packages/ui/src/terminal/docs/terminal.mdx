import { Terminal } from "@kumi/ui/terminal"

# Terminal

Terminal is a forced-dark, matte window that renders a shell session as data: a title bar with traffic dots and a tab chip, a scrollable log of command and output lines, and a footer with the git branch, exit code, and line count. It exists for surfaces where an agent ran something and the user should be able to read exactly what happened.

Feed it lines as the run produces them and it keeps itself scrolled to the bottom, with a breathing caret waiting at the prompt. Commands render in full foreground type, output stays muted, and errors turn rose — the same semantic split a real terminal gives you, without a live shell attached.

## Installation

```bash
npx shadcn@latest add @kumi/terminal
```

## Usage

```tsx
import { Terminal } from "@kumi/ui/terminal"

<Terminal
  title="kumi — zsh"
  lines={[
    { type: "command", text: "kumi run --agent builder" },
    { type: "output", text: "Decomposed into 5 steps · plan ready" },
    { type: "command", text: "kumi deploy --relay RELAY-0420" },
    { type: "output", text: "deployed in 2.4s" },
  ]}
/>
```

<div className="mt-6">
  <Terminal title="kumi — zsh" lines={[{ type: "command", text: "kumi run --agent builder" }, { type: "output", text: "Decomposed into 5 steps · plan ready" }, { type: "command", text: "kumi deploy --relay RELAY-0420" }, { type: "output", text: "deployed in 2.4s" }, { type: "error", text: "warning: RELAY-B77C heartbeat missed" }]} />
</div>

## API

- `lines` — required. An array of `TerminalLine` entries, each with a `type` of `command`, `output`, or `error` and a `text` string.
- `title` — window title centred in the title bar. Defaults to `Terminal`. When it contains an em dash, the part after it becomes the default tab label.
- `tab` — optional tab chip label. Defaults to the title suffix, or `zsh`.
- `user`, `host`, and `cwd` — prompt identity rendered before each command. Defaults to `jenit`, `kumi`, and `~/grid`.
- `branch` — git branch chip in the footer. Defaults to `main`.
- `exitCode` — footer exit code. When omitted it resolves to `1` if any line is an error, otherwise `0`.
- `showCursor` — renders the waiting prompt and breathing caret after the last line. Defaults to `true`.
- `className` — additional classes merged onto the root element.
- `TerminalLine` — the exported line type.

## Accessibility

The log body uses `role="log"` with an `aria-label` from `title`, so new lines are announced as a transcript rather than a stream of unlabelled text. Each line's text sits in a code element, and command prompts, traffic dots, and the caret are decorative and hidden from assistive tech. The exit code is present as text in the footer, tinted rose only as reinforcement. The surface is always forced dark with its semantic tokens remapped, so contrast holds in both themes.

## Motion

The body scrolls to the bottom whenever `lines` changes, keeping the newest output in view during a live run. The waiting caret breathes via the shared `s02-breathe` utility and stops under reduced motion. Terminal itself does not type lines out — pacing belongs to whoever appends them — so there is no build-up animation fighting a fast build log.

## When to use

- Agent shell runs: builds, deploys, installs, and CLI tasks with a readable receipt.
- Run detail views where command, output, and error lines need instant visual separation.
- Short-to-medium logs, up to the internal 256px scroll region.

## When not to use

- Interactive input — Terminal is a read-only display; pair it with PromptComposer for prompts.
- Long application logs needing search, filtering, or level toggles — build a log viewer instead.
- Anything containing secrets or tokens, which should never be rendered as transcript lines.
