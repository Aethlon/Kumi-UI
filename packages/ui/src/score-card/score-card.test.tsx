import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ScoreCard } from "./score-card"
import { ScoreCardExample } from "./examples/score-card"

describe("ScoreCard", () => {
  it("renders the big score, derived grade and meter", () => {
    render(<ScoreCard label="Release readiness" score={84} delta={5} deltaLabel="vs last release" />)
    expect(screen.getByText("Release readiness")).toBeTruthy()
    expect(screen.getByText("84")).toBeTruthy()
    expect(screen.getByText("GRADE B")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("84")
    expect(meter.getAttribute("aria-valuetext")).toContain("grade B")
  })

  it("exposes a data-slot and grades F at low scores", () => {
    const { container } = render(<ScoreCard score={22} />)
    expect(container.querySelector('[data-slot="score-card"]')?.getAttribute("data-grade")).toBe("F")
  })

  it("steps the score in the interactive example", () => {
    render(<ScoreCardExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase score" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
