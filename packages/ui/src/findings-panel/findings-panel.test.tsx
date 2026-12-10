import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FindingsPanel } from "./findings-panel"
import { findingsPanelChipVariants } from "./findings-panel.variants"

const FINDINGS = [
  { id: "f1", title: "Webhooks failing", severity: "critical" as const, time: "08:12" },
  { id: "f2", title: "Retries rose", severity: "warning" as const, time: "08:42" },
  { id: "f3", title: "Cache dipped", severity: "info" as const, time: "09:30" },
]

afterEach(cleanup)

describe("FindingsPanel", () => {
  it("groups findings by severity with counts", () => {
    const { container } = render(<FindingsPanel findings={FINDINGS} />)
    expect(screen.getByText("Webhooks failing")).toBeTruthy()
    expect(screen.getByText("Retries rose")).toBeTruthy()
    expect(screen.getByText("Cache dipped")).toBeTruthy()
    expect(screen.getByText("3 open · 3 total")).toBeTruthy()
    expect(container.querySelector('[data-slot="findings-panel"]')).toBeTruthy()
    // Critical group renders before info group.
    const text = container.textContent ?? ""
    expect(text.indexOf("Webhooks failing")).toBeLessThan(text.indexOf("Cache dipped"))
  })

  it("filters by severity chip", () => {
    render(<FindingsPanel findings={FINDINGS} />)
    fireEvent.click(screen.getByRole("button", { name: /^critical/i }))
    expect(screen.getByText("Webhooks failing")).toBeTruthy()
    expect(screen.queryByText("Retries rose")).toBeNull()
  })

  it("acknowledges a finding and reports it", () => {
    const onAcknowledge = vi.fn()
    render(<FindingsPanel findings={FINDINGS} onAcknowledge={onAcknowledge} />)
    fireEvent.click(screen.getByRole("button", { name: /acknowledge: retries rose/i }))
    expect(onAcknowledge).toHaveBeenCalledWith("f2", true)
    expect(screen.getByText("2 open · 3 total")).toBeTruthy()
  })

  it("collapses a group via its heading button", () => {
    render(<FindingsPanel findings={FINDINGS} />)
    const heading = screen.getByRole("button", { name: /toggle warning findings/i })
    expect(heading.getAttribute("aria-expanded")).toBe("true")
    fireEvent.click(heading)
    expect(screen.queryByText("Retries rose")).toBeNull()
  })

  it("shows the empty label when there are no findings", () => {
    render(<FindingsPanel findings={[]} emptyLabel="All clear." />)
    expect(screen.getByText("All clear.")).toBeTruthy()
  })

  it("chip variants carry selected styling", () => {
    expect(findingsPanelChipVariants({ selected: true })).toContain("bg-foreground")
  })
})
