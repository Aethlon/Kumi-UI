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
})
