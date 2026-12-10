import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { TesterPanel } from "./tester-panel"
import { TesterPanelExample } from "./examples/tester-panel"

describe("TesterPanel", () => {
  it("renders test cases with pass-rate telemetry and exposes a data-slot", () => {
    const { container } = render(
      <TesterPanel
        cases={[
          { id: "t1", name: "rounds half-up", suite: "pricing/round.test.ts", duration: "0.8s", status: "passed" },
          { id: "t2", name: "keeps totals stable", status: "failed" },
        ]}
      />,
    )
    expect(container.querySelector('[data-slot="tester-panel"]')).toBeTruthy()
    expect(screen.getByText("rounds half-up")).toBeTruthy()
    expect(screen.getByText("50%")).toBeTruthy()
  })

  it("shows an empty state when there are no test cases", () => {
    render(<TesterPanel cases={[]} />)
    expect(screen.getByText("No test cases yet.")).toBeTruthy()
  })

  it("advances a case status from the interactive example", () => {
    render(<TesterPanelExample />)
    fireEvent.click(screen.getByRole("button", { name: "Advance test rejects negative quantities" }))
    expect(screen.getAllByText("Running").length).toBeGreaterThan(1)
  })
})
