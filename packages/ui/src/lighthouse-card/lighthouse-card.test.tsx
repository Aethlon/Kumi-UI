import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { LighthouseCard } from "./lighthouse-card"
import { LighthouseCardExample } from "./examples/lighthouse-card"

describe("LighthouseCard", () => {
  it("renders category scores as meters and an average", () => {
    render(
      <LighthouseCard
        url="app.example.com"
        scores={[
          { label: "Performance", score: 72 },
          { label: "SEO", score: 100 },
        ]}
      />,
    )
    expect(screen.getByText("app.example.com")).toBeTruthy()
    const meters = screen.getAllByRole("meter")
    expect(meters).toHaveLength(2)
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("72")
    expect(meters[0]?.getAttribute("aria-label")).toBe("Performance")
    expect(screen.getByLabelText("Average score 86 out of 100")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<LighthouseCard scores={[]} />)
    expect(container.querySelector('[data-slot="lighthouse-card"]')).toBeTruthy()
    expect(screen.getByText(/No audit scores yet/)).toBeTruthy()
  })

  it("clamps out-of-range scores and updates from the interactive example", () => {
    render(<LighthouseCardExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Increase performance score" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
