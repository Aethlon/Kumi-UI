import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LogTable } from "./log-table"
import Example from "./examples/log-table"

describe("LogTable", () => {
  it("renders time, level badge, source and message", () => {
    render(
      <LogTable
        entries={[
          { id: "l1", time: "10:01:04.812", level: "warn", source: "conveyor", message: "Belt speed drift." },
          { id: "l2", time: "10:01:05.104", level: "info", source: "relay/m2", message: "Profile loaded." },
        ]}
      />,
    )
    expect(screen.getByText("warn")).toBeTruthy()
    expect(screen.getByText("info")).toBeTruthy()
    expect(screen.getByText("Belt speed drift.")).toBeTruthy()
    expect(screen.getByText("10:01:04.812")).toBeTruthy()
  })

  it("renders the empty state with a data-slot", () => {
    const { container } = render(<LogTable />)
    expect(screen.getByText("No log entries.")).toBeTruthy()
    expect(container.querySelector('[data-slot="log-table"]')).toBeTruthy()
  })

  it("staggers rows in on mount and tags each row with its level", () => {
    const { container } = render(
      <LogTable
        entries={[
          { id: "l1", time: "10:01:04.812", level: "warn", source: "conveyor", message: "Belt speed drift." },
        ]}
      />,
    )
    expect(container.querySelector("tbody")?.className).toContain("s02-list-in")
    const row = container.querySelector("tbody tr")
    expect(row?.getAttribute("data-level")).toBe("warn")
    expect(row?.className).toContain("transition-colors")
  })

  it("living example autoplays and hands over on first interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByText(/ALL LEVELS/)).toBeTruthy()
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
