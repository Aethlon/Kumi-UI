import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { CounterCard } from "./counter-card"
import Example from "./examples/counter-card"

/* CountUp reserves the final formatted value in an invisible, aria-hidden
   layer under the visible animated layer (both aria-hidden; the final value
   is the count-up root's aria-label), so raw text queries match twice and
   mid-tween the visible layer differs from the final text. Target the
   count-up slot and read its visible (non-invisible) layer instead. */
function visibleCountUp(container: HTMLElement) {
  const root = container.querySelector<HTMLElement>('[data-slot="count-up"]')
  if (!root) throw new Error('expected CounterCard to render [data-slot="count-up"]')
  const layers = Array.from(root.querySelectorAll<HTMLElement>("[aria-hidden]"))
  return {
    root,
    reserve: layers[0],
    visible: layers.find((layer) => !layer.classList.contains("invisible")),
  }
}

describe("CounterCard", () => {
  it("renders label, animated value, and a positive delta pill", () => {
    const { container } = render(<CounterCard label="Active runs" value={1284} delta={28.4} />)
    const card = within(container.querySelector('[data-slot="counter-card"]') as HTMLElement)
    expect(container.querySelector('[data-slot="counter-card"]')).toBeTruthy()
    expect(card.getByText("Active runs")).toBeTruthy()
    // Reduced-motion stub in tests/setup settles CountUp on the final value
    // immediately: the visible layer already shows it, ungrouped.
    const { root, reserve, visible } = visibleCountUp(container)
    expect(root).toHaveAttribute("data-motion", "reduced")
    expect(root).toHaveAttribute("data-complete", "true")
    expect(root).toHaveAttribute("aria-label", "1284")
    expect(screen.getByLabelText("1284")).toBe(root)
    expect(visible?.textContent).toBe("1284")
    // The reserve layer stays out of the accessibility tree and off-screen.
    expect(reserve?.getAttribute("aria-hidden")).toBe("true")
    expect(reserve?.className).toContain("invisible")
    expect(card.getByText("+28.4%")).toBeTruthy()
  })

  it("renders a negative delta when invertTrend makes a drop good", () => {
    const { container } = render(
      <CounterCard label="Latency" value={120} delta={-12} invertTrend suffix="ms" />,
    )
    expect(screen.getByText("-12%")).toBeTruthy()
    expect(visibleCountUp(container).visible?.textContent).toBe("120")
    expect(visibleCountUp(container).root).toHaveAttribute("aria-label", "120")
    expect(screen.getByText("ms")).toBeTruthy()
  })

  it("omits the delta pill when delta is not given", () => {
    const { container } = render(<CounterCard label="Runs" value={42} />)
    expect(screen.queryByText(/%/)).toBeNull()
    expect(visibleCountUp(container).visible?.textContent).toBe("42")
  })

  it("exposes the delta tone as printed state", () => {
    const { container, rerender } = render(<CounterCard label="Runs" value={42} delta={10} />)
    const card = container.querySelector('[data-slot="counter-card"]')
    expect(card).toHaveAttribute("data-delta-tone", "good")
    rerender(<CounterCard label="Runs" value={42} delta={-10} />)
    expect(card).toHaveAttribute("data-delta-tone", "bad")
    rerender(<CounterCard label="Runs" value={42} delta={0} />)
    expect(card).toHaveAttribute("data-delta-tone", "flat")
    expect(screen.getByText("0%")).toBeTruthy()
  })

  it("example steppers move the value and recompute the delta", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
    expect(visibleCountUp(container).visible?.textContent).toBe("1284")
    fireEvent.click(screen.getAllByRole("button")[1] as HTMLElement)
    expect(container.querySelector("[data-autoplay]")).toHaveAttribute(
      "data-autoplay",
      "handed-over",
    )
    expect(visibleCountUp(container).visible?.textContent).toBe("1534")
    expect(visibleCountUp(container).root).toHaveAttribute("aria-label", "1534")
    expect(screen.getByText("+53.4%")).toBeTruthy()
  })
})
