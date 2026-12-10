import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LogTable } from "./log-table"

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
})
