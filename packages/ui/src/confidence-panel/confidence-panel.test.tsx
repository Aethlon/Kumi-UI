import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ConfidencePanel } from "./confidence-panel"
import { ConfidencePanelExample } from "./examples/confidence-panel"

describe("ConfidencePanel", () => {
  it("renders distribution bars and marks the top slice", () => {
    render(
      <ConfidencePanel
        items={[
          { label: "Purchase", value: 72, count: 10 },
          { label: "Support", value: 18 },
        ]}
      />,
    )
    expect(screen.getByText("Purchase")).toBeTruthy()
    expect(screen.getByText("Top")).toBeTruthy()
    const meters = screen.getAllByRole("meter")
    expect(meters[0]?.getAttribute("aria-valuenow")).toBe("72")
    expect(meters[0]?.getAttribute("aria-valuetext")).toContain("72 percent")
  })

  it("exposes a data-slot and an empty state", () => {
    const { container } = render(<ConfidencePanel items={[]} />)
    expect(container.querySelector('[data-slot="confidence-panel"]')).toBeTruthy()
    expect(screen.getByText("No confidence distribution yet.")).toBeTruthy()
  })

  it("moves the Top marker when the leading slice changes", () => {
    const { rerender } = render(
      <ConfidencePanel
        items={[
          { label: "Purchase", value: 72, count: 10 },
          { label: "Support", value: 18 },
        ]}
      />,
    )
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("72")
    rerender(
      <ConfidencePanel
        items={[
          { label: "Purchase", value: 30, count: 10 },
          { label: "Support", value: 65 },
        ]}
      />,
    )
    expect(screen.getAllByRole("meter")[1]?.getAttribute("aria-valuenow")).toBe("65")
    expect(screen.getByText("Top")).toBeTruthy()
  })

  it("calibrates the distribution in the interactive example", () => {
    render(<ConfidencePanelExample />)
    const before = screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")
    fireEvent.click(screen.getByRole("button", { name: "Calibrate model" }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).not.toBe(before)
  })
})
