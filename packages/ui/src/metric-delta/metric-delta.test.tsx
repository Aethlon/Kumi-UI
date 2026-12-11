import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { MetricDelta } from "./metric-delta"
import Example from "./examples/metric-delta"

describe("MetricDelta", () => {
  it("renders label, value and a positive up pill", () => {
    const { container } = render(
      <MetricDelta
        label="Active users"
        value="48,210"
        delta={12.4}
        caption="vs previous 30 days"
      />,
    )
    expect(screen.getByText("Active users")).toBeTruthy()
    expect(screen.getByText("48,210")).toBeTruthy()
    expect(screen.getByText("+12.4%")).toBeTruthy()
    const pill = container.querySelector("[data-tone]")
    expect(pill?.getAttribute("data-tone")).toBe("positive")
    expect(pill?.getAttribute("data-direction")).toBe("up")
    expect(screen.getByText(/increased/)).toBeTruthy()
    expect(screen.getByText("vs previous 30 days")).toBeTruthy()
  })

  it("renders a negative down pill in rose by default", () => {
    const { container } = render(
      <MetricDelta label="Signups" value="1,204" delta={-3.2} />,
    )
    const pill = container.querySelector("[data-tone]")
    expect(pill?.getAttribute("data-tone")).toBe("negative")
    expect(pill?.getAttribute("data-direction")).toBe("down")
    expect(pill?.className).toContain("rx-rose")
  })

  it("treats a decrease as positive when inverted", () => {
    const { container } = render(
      <MetricDelta label="Churn" value="1.8%" delta={-8} invertPolarity />,
    )
    expect(container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("positive")
  })

  it("fades the pill in with an eased tween when tone changes", () => {
    const { container, rerender } = render(<MetricDelta label="Active users" value="48,210" delta={12.4} />)
    const pill = container.querySelector("[data-tone]")
    expect(pill?.className).toContain("animate-[s02-fade-in_180ms_var(--ease-snappy)]")
    expect(pill?.className).toContain("transition-[background-color,border-color,color]")
    rerender(<MetricDelta label="Active users" value="31,904" delta={-4.8} />)
    expect(container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("negative")
  })

  it("living example starts on the growth scenario and hands over on interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(root?.getAttribute("data-autoplay"))
    expect(screen.getByText("48,210")).toBeTruthy()
    expect(screen.getByText("GROWTH")).toBeTruthy()
    fireEvent.pointerDown(root!)
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getByText("48,210")).toBeTruthy()
  })

  it("renders a neutral flat pill at zero and no pill without a delta", () => {
    const { container } = render(<MetricDelta label="Errors" value="0" delta={0} />)
    expect(container.querySelector("[data-tone]")?.getAttribute("data-tone")).toBe("neutral")
    const bare = render(<MetricDelta label="Errors" value="0" />)
    expect(bare.container.querySelector("[data-tone]")).toBeNull()
  })
})
