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

  it("grows the stacked bar on mount with a bounded stagger", () => {
    const { container } = render(<ContextInspector segments={segments} total={200_000} />)
    const fills = Array.from(container.querySelectorAll('[data-slot="context-inspector-fill"]')) as HTMLElement[]
    expect(fills[0]?.dataset.ready).toBe("true")
    expect(fills[0]?.style.width).toBe("2.1%")
    expect(fills[1]?.style.width).toBe("19.2%")
    expect(fills[0]?.style.transitionDelay).toBe("0ms")
    expect(fills[1]?.style.transitionDelay).toBe("40ms")
    expect(fills[0]?.className).toContain("motion-reduce:transition-none")
  })

  it("stages rows, tracks the enabled state and pads the switch hit area", () => {
    const { container } = render(<ContextInspector segments={segments} total={200_000} />)
    const rows = Array.from(container.querySelectorAll("ul > li")) as HTMLElement[]
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
    expect(rows[1]?.dataset.enabled).toBe("true")

    const toggle = screen.getByRole("switch", { name: "Include Files" })
    expect(toggle.className).toContain("after:-inset-y-4")
    fireEvent.click(toggle)
    expect(rows[1]?.dataset.enabled).toBe("false")
  })
})
