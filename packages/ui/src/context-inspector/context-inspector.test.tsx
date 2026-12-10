import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ContextInspector } from "./context-inspector"
import { ContextInspectorExample } from "./examples/context-inspector"

const segments = [
  { id: "system", label: "System prompt", tokens: 4200, color: "var(--brand)" },
  { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)" },
]

describe("ContextInspector", () => {
  it("renders the segment bar and rows", () => {
    render(<ContextInspector segments={segments} total={200_000} />)
    expect(screen.getByText("System prompt")).toBeTruthy()
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("21")
    expect(screen.getByRole("switch", { name: "Include Files" }).getAttribute("aria-checked")).toBe("true")
  })

  it("shows the empty state", () => {
    render(<ContextInspector segments={[]} total={200_000} />)
    expect(screen.getByText("No context segments.")).toBeTruthy()
  })

  it("excludes a segment's tokens when its switch is turned off", () => {
    render(<ContextInspectorExample />)
    const bar = screen.getByRole("progressbar")
    const before = bar.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("switch", { name: "Include Files" }))
    expect(bar.getAttribute("aria-valuenow")).not.toBe(before)
    expect(bar.getAttribute("aria-valuetext")).toContain("35.7K of 200K")
  })

  it("grows the conversation segment from the interactive example", () => {
    render(<ContextInspectorExample />)
    fireEvent.click(screen.getByRole("button", { name: "Add a turn" }))
    expect(screen.getByText("25.1K")).toBeTruthy()
  })
})
