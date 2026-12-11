import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { UnifiedDiff } from "./unified-diff"

const CODE = [
  "diff --git a/src/theme.ts b/src/theme.ts",
  "--- a/src/theme.ts",
  "+++ b/src/theme.ts",
  "@@ -1,2 +1,3 @@",
  " ctx",
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  '+export const telemetry = "openmono"',
].join("\n")

describe("UnifiedDiff", () => {
  it("parses unified text, skips file headers and counts changes", () => {
    const { container } = render(<UnifiedDiff filename="src/theme.ts" code={CODE} />)
    expect(container.querySelector('[data-slot="unified-diff"]')).toBeTruthy()
    expect(screen.getByText("src/theme.ts")).toBeTruthy()
    expect(screen.getByText('+export const font = "inter"'.slice(1))).toBeTruthy()
    expect(screen.getByText("+2")).toBeTruthy()
    expect(screen.getByText("−1")).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="del"]')).toBeTruthy()
    expect(screen.queryByText(/diff --git/)).toBeNull()
  })

  it("accepts structured lines without parsing", () => {
    render(<UnifiedDiff lines={[{ kind: "add", text: "added()", newNo: 1 }]} />)
    expect(screen.getByText("added()")).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<UnifiedDiff />)
    expect(screen.getByText("No changes.")).toBeTruthy()
  })

  it("exposes change counts and a staggered body that re-enters per file", () => {
    const { container, rerender } = render(<UnifiedDiff filename="src/theme.ts" code={CODE} />)
    const root = container.querySelector('[data-slot="unified-diff"]')
    expect(root?.getAttribute("data-added")).toBe("2")
    expect(root?.getAttribute("data-removed")).toBe("1")
    const body = container.querySelector('[data-slot="unified-diff-body"]')
    expect(body?.className).toContain("s02-list-in")
    expect(container.querySelector('[data-kind="add"]')?.className).toContain("hover:bg-rx-emerald/20")
    expect(container.querySelector('[data-kind="del"]')?.className).toContain("hover:bg-rx-rose/20")

    rerender(<UnifiedDiff filename="src/motion.ts" code={["@@ -1,1 +1,1 @@", "-old", "+new"].join("\n")} />)
    expect(container.querySelector('[data-slot="unified-diff"]')?.getAttribute("data-added")).toBe("1")
    expect(screen.getByText("src/motion.ts")).toBeTruthy()
    expect(screen.getByText("new")).toBeTruthy()
  })

  it("scrolls internally instead of widening the stage", () => {
    const { container } = render(<UnifiedDiff filename="src/theme.ts" code={CODE} />)
    const scroller = container.querySelector('[data-slot="unified-diff-body"]')?.parentElement
    expect(scroller?.className).toContain("overflow-auto")
    expect(scroller?.className).toContain("overscroll-contain")
  })
})
