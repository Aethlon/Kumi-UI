import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BenchmarkCard } from "./benchmark-card"
import Example from "./examples/benchmark-card"

describe("BenchmarkCard", () => {
  it("shows a faster run as an improvement", () => {
    const { container } = render(
      <BenchmarkCard label="Render time" value={9} baseline={18} unit="ms" />,
    )
    expect(container.querySelector('[data-slot="benchmark-card"]')?.getAttribute("data-trend")).toBe("improved")
    expect(screen.getByText("FASTER")).toBeTruthy()
    expect(screen.getByText("50.0%")).toBeTruthy()
    expect(container.textContent).toContain("BASELINE 18")
  })

  it("flags a regression in rose", () => {
    render(<BenchmarkCard label="Render time" value={27} baseline={18} unit="ms" />)
    expect(screen.getByText("SLOWER")).toBeTruthy()
  })

  it("treats higher as better when lowerIsBetter is false", () => {
    render(
      <BenchmarkCard
        label="Throughput"
        value={120}
        baseline={100}
        unit="ops/s"
        lowerIsBetter={false}
      />,
    )
    expect(screen.getByText("FASTER")).toBeTruthy()
    expect(screen.getByText("20.0%")).toBeTruthy()
  })

  it("living example starts faster, stays static under reduced motion, and hands over on pointer interaction", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("FASTER")).toBeTruthy()
    expect(container.querySelector('[data-slot="benchmark-card"]')?.getAttribute("data-trend")).toBe("improved")
    const stage = container.querySelector("[data-autoplay]")
    // tests/setup.ts reports prefers-reduced-motion in jsdom, so the loop is static there.
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
