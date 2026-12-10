import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ContextViewer } from "./context-viewer"
import { ContextViewerExample } from "./examples/context-viewer"

const segments = [
  { id: "system", label: "System", tokens: 4200, color: "var(--brand)" },
  { id: "files", label: "Files", tokens: 38_400, color: "var(--rx-sky)" },
]

describe("ContextViewer", () => {
  it("derives used tokens from segments and shows the legend", () => {
    render(<ContextViewer total={200_000} segments={segments} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("21")
    expect(screen.getByText("Files")).toBeTruthy()
    expect(screen.getByText(/157\.4K FREE/)).toBeTruthy()
  })

  it("works without segments from an explicit used value", () => {
    render(<ContextViewer total={128_000} used={64_000} showLegend={false} />)
    expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("50")
    expect(screen.getByText("64K FREE")).toBeTruthy()
  })

  it("warns near full", () => {
    render(<ContextViewer total={100_000} used={92_000} />)
    expect(screen.getByText("NEAR FULL")).toBeTruthy()
    expect(screen.getByText(/COMPACTION SOON/)).toBeTruthy()
  })

  it("grows usage from the interactive example", () => {
    render(<ContextViewerExample />)
    const before = screen.getAllByRole("progressbar")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Add a turn" }))
    expect(screen.getAllByRole("progressbar")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })

  it("grows the stacked bar on mount with a bounded stagger", () => {
    const { container } = render(<ContextViewer total={200_000} segments={segments} />)
    const fills = Array.from(container.querySelectorAll('[data-slot="context-viewer-fill"]')) as HTMLElement[]
    expect(fills[0]?.dataset.ready).toBe("true")
    expect(fills[0]?.style.width).toBe("2.1%")
    expect(fills[1]?.style.width).toBe("19.2%")
    expect(fills[0]?.style.transitionDelay).toBe("0ms")
    expect(fills[1]?.style.transitionDelay).toBe("40ms")
    expect(fills[0]?.className).toContain("motion-reduce:transition-none")
  })

  it("staggers the legend rows", () => {
    const { container } = render(<ContextViewer total={200_000} segments={segments} />)
    const rows = Array.from(container.querySelectorAll("ul > li")) as HTMLElement[]
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.style.animationDelay).toBe("0ms")
    expect(rows[1]?.style.animationDelay).toBe("40ms")
  })

  it("reveals the warning badge as a state change", () => {
    const { container } = render(<ContextViewer total={100_000} used={92_000} />)
    const badge = screen.getByText("NEAR FULL").closest(".s02-reveal") as HTMLElement
    expect(badge).toBeTruthy()
    expect(container.querySelector('[data-tone="amber"]')).toBeTruthy()
  })
})
