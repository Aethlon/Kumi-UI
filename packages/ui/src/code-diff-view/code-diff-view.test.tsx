import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeDiffView } from "./code-diff-view"
import Example from "./examples/code-diff-view"

const CODE = [
  "@@ -1,3 +1,3 @@",
  " const keep = 1",
  '-export const font = "instrument-sans"',
  '+export const font = "inter"',
  " const radius = 8",
].join("\n")

describe("CodeDiffView", () => {
  it("renders lines, counts and footer summary", () => {
    const { container } = render(<CodeDiffView filename="src/theme.ts" code={CODE} />)
    expect(container.querySelector('[data-slot="code-diff-view"]')).toBeTruthy()
    expect(screen.getByText("src/theme.ts")).toBeTruthy()
    expect(screen.getByText('+export const font = "inter"'.slice(1))).toBeTruthy()
    expect(screen.getByText("1 hunk")).toBeTruthy()
    expect(screen.getByText("2 context shown")).toBeTruthy()
  })

  it("hides context lines in changes-only mode", () => {
    render(<CodeDiffView filename="src/theme.ts" code={CODE} />)
    fireEvent.click(screen.getByRole("button", { name: "Changes only" }))
    expect(screen.queryByText("const keep = 1")).toBeNull()
    expect(screen.getByText("2 context hidden")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Changes only" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("collapses and expands a hunk from its header button", () => {
    render(<CodeDiffView filename="src/theme.ts" code={CODE} />)
    const hunk = screen.getByRole("button", { name: /@@ -1,3 \+1,3 @@/ })
    expect(hunk.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(hunk)
    expect(hunk.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByText('+export const font = "inter"'.slice(1))).toBeNull()
    fireEvent.click(hunk)
    expect(screen.getByText('+export const font = "inter"'.slice(1))).toBeTruthy()
  })

  it("living example starts in all-lines mode, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("4 context shown")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Changes only" }))
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    fireEvent.click(screen.getByRole("button", { name: "Changes only" }))
    expect(screen.getByText("4 context hidden")).toBeTruthy()
  })

  it("reports controlled mode changes", () => {
    const onModeChange = vi.fn()
    render(<CodeDiffView filename="f.ts" code={CODE} mode="all" onModeChange={onModeChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Changes only" }))
    expect(onModeChange).toHaveBeenCalledWith("changes")
    // Controlled: context stays visible until the parent flips `mode`.
    expect(screen.getByText("const keep = 1")).toBeTruthy()
  })
})
