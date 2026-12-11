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

  it("living example starts at the first staged score and hands over on pointer interaction", () => {
    const { container } = render(<ScoreCardExample />)
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("84")
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("grade word and delta sign are printed beside their colour", () => {
    render(<ScoreCard label="Gate" score={45} delta={-4} deltaLabel="vs last week" />)
    expect(screen.getByText("GRADE D")).toBeTruthy()
    expect(screen.getByText(/vs last week/)).toBeTruthy()
    expect(screen.getByRole("meter").getAttribute("aria-valuetext")).toContain("grade D")
  })
})
