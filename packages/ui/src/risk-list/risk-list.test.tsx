import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RiskList } from "./risk-list"
import { RiskListExample } from "./examples/risk-list"

describe("RiskList", () => {
  it("renders risks with severity badges and L/I scores", () => {
    render(
      <RiskList
        risks={[
          { title: "API breach", level: "critical", likelihood: 8, impact: 8, owner: "Platform" },
          { title: "Docs drift", level: "low", likelihood: 4, impact: 2 },
        ]}
      />,
    )
    expect(screen.getByText("API breach")).toBeTruthy()
    expect(screen.getByText("Owner Platform")).toBeTruthy()
    expect(screen.getByText("L8 I8")).toBeTruthy()
    expect(screen.getByText("Critical")).toBeTruthy()
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<RiskList risks={[]} />)
    expect(container.querySelector('[data-slot="risk-list"]')).toBeTruthy()
    expect(screen.getByText("No risks to show.")).toBeTruthy()
  })

  it("filters to critical only in the interactive example", () => {
    render(<RiskListExample />)
    fireEvent.click(screen.getByRole("button", { name: "Critical only" }))
    expect(screen.getByText("API rate-limit breach")).toBeTruthy()
    expect(screen.queryByText("Docs drift")).toBeNull()
  })
})
