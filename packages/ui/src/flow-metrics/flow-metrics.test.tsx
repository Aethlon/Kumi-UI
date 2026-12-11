import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FlowMetrics } from "./flow-metrics"
import type { FlowStepMetric } from "./flow-metrics.types"
import Example from "./examples/flow-metrics"

const STEPS: FlowStepMetric[] = [
  { id: "signup", label: "Signup", value: 1000, delta: 5 },
  { id: "verify", label: "Verified", value: 800 },
  { id: "paid", label: "Paid", value: 200, delta: -3.2 },
]

afterEach(cleanup)

describe("FlowMetrics", () => {
  it("computes step and end-to-end conversion as text", () => {
    render(<FlowMetrics label="Onboarding" steps={STEPS} />)
    expect(screen.getByText("20%")).toBeTruthy()
    expect(screen.getByRole("button", { name: /Verified, 800, 80% of previous step/ })).toBeTruthy()
    expect(screen.getByRole("button", { name: /Paid, 200, 25% of previous step, down 3.2% versus previous period/ })).toBeTruthy()
  })

  it("selects a step and reports it", () => {
    const onSelect = vi.fn()
    render(<FlowMetrics label="Onboarding" steps={STEPS} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Paid, 200/ }))
    expect(onSelect).toHaveBeenCalledWith(STEPS[2], 2)
    const status = screen.getByRole("status")
    expect(status.textContent).toContain("25% of verified")
    expect(status.className).toContain("s02-pop-in")
  })

  it("handles a zero first step without dividing by zero", () => {
    render(
      <FlowMetrics
        label="Onboarding"
        steps={[
          { id: "a", label: "Start", value: 0 },
          { id: "b", label: "End", value: 10 },
        ]}
      />,
    )
    expect(screen.getByRole("figure", { name: /end-to-end conversion 0%/ })).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<FlowMetrics label="Onboarding" steps={[]} />)
    expect(screen.getByText("No flow steps yet.")).toBeTruthy()
  })

  it("renders its living example and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    const signup = screen.getByRole("button", { name: /Signup, 4,200/ })
    expect(signup.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: /Subscribed, 640/ })).toBeTruthy()

    const subscribed = screen.getByRole("button", { name: /Subscribed, 640/ })
    fireEvent.pointerDown(subscribed)
    fireEvent.click(subscribed)
    expect(subscribed.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("status").textContent).toContain("36.4% of activated")
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
