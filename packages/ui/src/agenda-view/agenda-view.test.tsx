import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AgendaView } from "./agenda-view"
import { agendaViewVariants } from "./agenda-view.variants"
import Example from "./examples/agenda-view"

const DAYS = [
  {
    id: "mon",
    label: "Monday",
    dateLabel: "DEC 07",
    items: [
      { id: "a1", title: "Standup", start: "09:00", end: "09:25", tone: "sky" as const, status: "live" as const },
      { id: "a2", title: "Review", start: "11:00", tone: "violet" as const },
    ],
  },
]

describe("AgendaView", () => {
  it("renders day blocks with times, statuses and counts", () => {
    render(<AgendaView days={DAYS} />)
    expect(screen.getByText("Monday")).toBeTruthy()
    expect(screen.getByText("DEC 07")).toBeTruthy()
    expect(screen.getByText(/09:00/)).toBeTruthy()
    expect(screen.getByText("Live")).toBeTruthy()
    expect(screen.getByText("Standup")).toBeTruthy()
  })

  it("renders flat items under the today label", () => {
    render(<AgendaView items={[{ id: "x", title: "Only item" }]} todayLabel="Friday" />)
    expect(screen.getByText("Friday")).toBeTruthy()
    expect(screen.getByText("Only item")).toBeTruthy()
  })

  it("reports selection and marks the selected row", () => {
    const onSelect = vi.fn()
    render(<AgendaView days={DAYS} selectedId="a2" onSelect={onSelect} />)
    expect(screen.getByRole("button", { name: /Review/ })).toHaveAttribute("aria-current", "true")
    fireEvent.click(screen.getByRole("button", { name: /Standup/ }))
    expect(onSelect).toHaveBeenCalledWith("a1", expect.objectContaining({ title: "Standup" }))
  })

  it("renders the empty state", () => {
    render(<AgendaView emptyTitle="Clear day" />)
    expect(screen.getByText("Clear day")).toBeTruthy()
  })

  it("exposes variants and a data-slot", () => {
    expect(agendaViewVariants({ variant: "quiet" })).toContain("p-1")
    const { container } = render(<AgendaView days={DAYS} />)
    expect(container.querySelector('[data-slot="agenda-view"]')).toBeTruthy()
  })

  it("marks the selected row and gives rows 44px press targets", () => {
    render(<AgendaView days={DAYS} selectedId="a2" onSelect={() => undefined} />)
    const selected = screen.getByRole("button", { name: /Review/ })
    expect(selected.className).toContain("min-h-11")
    expect(selected.className).toContain("active:scale-[0.99]")
    expect(selected.className).toContain("bg-accent")
  })

  it("example selection readout follows clicks", () => {
    render(<Example />)
    expect(screen.getByText(/SELECTED \/ DESIGN REVIEW/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /Customer demo/ }))
    expect(screen.getByText(/SELECTED \/ CUSTOMER DEMO/)).toBeTruthy()
  })
})
