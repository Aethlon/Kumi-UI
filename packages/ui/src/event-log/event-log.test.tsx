import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EventLog } from "./event-log"

const entries = [
  { id: "e1", time: "08:42:11", level: "info" as const, source: "billing", message: "invoice.paid settled" },
  { id: "e2", time: "08:41:52", level: "error" as const, source: "api", message: "POST returned 500" },
  { id: "e3", time: "08:41:03", level: "warning" as const, source: "api", message: "latency above budget" },
]

describe("event-log", () => {
  it("renders all entries", () => {
    render(<EventLog entries={entries} />)
    expect(screen.getByText("invoice.paid settled")).toBeTruthy()
    expect(screen.getByText("POST returned 500")).toBeTruthy()
  })

  it("filters by level", () => {
    render(<EventLog entries={entries} />)
    fireEvent.click(screen.getByRole("button", { name: "Error" }))
    expect(screen.getByText("POST returned 500")).toBeTruthy()
    expect(screen.queryByText("invoice.paid settled")).toBeNull()
  })

  it("filters by search text", () => {
    render(<EventLog entries={entries} />)
    fireEvent.change(screen.getByLabelText("Search events"), {
      target: { value: "latency" },
    })
    expect(screen.getByText("latency above budget")).toBeTruthy()
    expect(screen.queryByText("invoice.paid settled")).toBeNull()
  })

  it("shows an empty state when nothing matches", () => {
    render(<EventLog entries={[]} />)
    expect(screen.getByText("No events match this filter.")).toBeTruthy()
  })

  it("staggers entries on mount and scrolls the log internally", () => {
    const { container } = render(<EventLog entries={entries} />)
    const list = container.querySelector('[role="log"]')
    expect(list?.className).toContain("s02-list-in")
    expect(list?.className).toContain("overscroll-contain")
    const row = screen.getByText("invoice.paid settled").closest("li")
    expect(row?.className).toContain("motion-reduce:transition-none")
  })
})
