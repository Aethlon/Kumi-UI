import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SpendMeter } from "./spend-meter"
import { SpendMeterExample } from "./examples/spend-meter"

describe("SpendMeter", () => {
  it("renders today spend, cap meter, and delta", () => {
    render(<SpendMeter todaySpend={18.4} dailyLimit={25} yesterdaySpend={14.2} buckets={[2, 6, 3]} />)
    expect(screen.getByText("Spend today")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuemax")).toBe("25")
    expect(screen.getByRole("img").getAttribute("aria-label")).toContain("peak $6.00")
  })

  it("flags over-cap spend in rose", () => {
    const { container } = render(<SpendMeter todaySpend={30} dailyLimit={25} />)
    expect(container.querySelector('[data-slot="spend-meter"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText(/OVER BY/)).toBeTruthy()
  })

  it("shows an empty-buckets note", () => {
    render(<SpendMeter todaySpend={0} />)
    expect(screen.getByText("No hourly buckets yet today.")).toBeTruthy()
  })

  it("updates today's total from the interactive example", () => {
    render(<SpendMeterExample />)
    fireEvent.click(screen.getByRole("button", { name: /Add run/ }))
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuetext")).toContain("$20.80")
  })

  it("rolls readings and eases the fill when spend changes", () => {
    const { container, rerender } = render(
      <SpendMeter todaySpend={10} dailyLimit={25} buckets={[1, 2]} />,
    )
    const rollBefore = container.querySelector('[data-motion="roll"]')
    rerender(<SpendMeter todaySpend={12} dailyLimit={25} buckets={[1, 2]} />)
    expect(container.querySelector('[data-motion="roll"]')).not.toBe(rollBefore)
    expect(container.querySelector('[data-slot="progress-indicator"]')?.className).toContain(
      "ease-[var(--ease-smooth)]",
    )
    expect(container.querySelector('[role="img"]')?.className).toContain("s02-list-in")
  })
})
