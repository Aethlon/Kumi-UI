import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { DiffViewerPro } from "./diff-viewer-pro"
import Example from "./examples/diff-viewer-pro"

const CODE = ["@@ -1,2 +1,2 @@", " ctx", "-old line", "+new line"].join("\n")

describe("DiffViewerPro", () => {
  it("renders unified diff lines with gutter numbers and counts", () => {
    const { container } = render(<DiffViewerPro filename="src/a.ts" code={CODE} />)
    expect(screen.getByText("src/a.ts")).toBeTruthy()
    expect(screen.getByText("old line")).toBeTruthy()
    expect(screen.getByText("new line")).toBeTruthy()
    expect(screen.getByText("+1")).toBeTruthy()
    expect(screen.getByText("−1")).toBeTruthy()
    expect(container.querySelector('[data-slot="diff-viewer-pro"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="add"]')).toBeTruthy()
    expect(container.querySelector('[data-kind="del"]')).toBeTruthy()
  })

  it("accepts structured lines without parsing code", () => {
    render(
      <DiffViewerPro
        lines={[
          { kind: "hunk", text: "@@ -5,1 +5,2 @@" },
          { kind: "add", text: "added()", newNo: 6 },
        ]}
      />,
    )
    expect(screen.getByText("added()")).toBeTruthy()
    expect(screen.getByText("@@ -5,1 +5,2 @@")).toBeTruthy()
  })

  it("renders an empty state for no lines", () => {
    render(<DiffViewerPro />)
    expect(screen.getByText("No changes.")).toBeTruthy()
  })

  it("exposes a focusable, labelled scroll region with a one-shot reveal", () => {
    const { container } = render(<DiffViewerPro filename="src/a.ts" code={CODE} />)
    const region = screen.getByRole("region", { name: "Diff for src/a.ts" })
    expect(region.getAttribute("tabindex")).toBe("0")
    expect(region.className).toContain("overscroll-contain")
    expect(region.className).toContain("focus-visible:ring-3")
    expect(container.querySelector("pre")?.className).toContain("s02-reveal")
  })

  it("re-renders header counts with a pop state animation", () => {
    const { container, rerender } = render(<DiffViewerPro filename="src/a.ts" code={CODE} />)
    const counts = () =>
      Array.from(container.querySelectorAll("span.s02-check-pop")).map((node) => node.textContent)
    expect(counts()).toEqual(["+1", "−1"])
    rerender(<DiffViewerPro filename="src/a.ts" code={`${CODE}\n+another line`} />)
    expect(counts()).toEqual(["+2", "−1"])
    const tones = Array.from(container.querySelectorAll("span.s02-check-pop")).map((node) => node.className)
    expect(tones[0]).toContain("text-rx-emerald")
    expect(tones[1]).toContain("text-rx-rose")
  })

  it("example toggles line wrapping interactively", () => {
    const { container } = render(<Example />)
    const pre = () => container.querySelector("pre")
    expect(pre()?.className).not.toContain("whitespace-pre-wrap")
    fireEvent.click(screen.getByRole("button", { name: "Wrap lines" }))
    expect(pre()?.className).toContain("whitespace-pre-wrap")
  })
})
