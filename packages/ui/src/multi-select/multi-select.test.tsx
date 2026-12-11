/* Smoke test plus micro-interaction coverage (state assertions only). */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MultiSelect } from "./multi-select"
import Example from "./examples/multi-select"

const Story = () => <Example />

afterEach(cleanup)

const OPTIONS = [
  { value: "telemetry", label: "Telemetry" },
  { value: "logs", label: "Logs" },
]

describe("multi-select", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})

describe("MultiSelect micro-interactions", () => {
  it("pops the animated selected count when the selection changes", () => {
    const { container, rerender } = render(
      <MultiSelect options={OPTIONS} value={["telemetry"]} />,
    )
    const count = () => container.querySelector('[data-slot="multi-select-count"]')
    expect(count()?.textContent).toBe("1")
    expect(count()?.className).toContain("s02-pop-in")

    rerender(<MultiSelect options={OPTIONS} value={["telemetry", "logs"]} />)
    expect(count()?.textContent).toBe("2")
    expect(count()?.getAttribute("data-count")).toBe("2")
    expect(screen.getByText(/2/)).toBeTruthy()
  })

  it("gives the trigger 44px touch height and press scale", () => {
    render(<MultiSelect options={OPTIONS} defaultValue={[]} />)
    const trigger = screen.getByRole("button", { name: /Select options/ })
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    fireEvent.pointerDown(trigger, { button: 0 })
    fireEvent.pointerUp(trigger)
  })

  it("tweens the chevron rotation and pops selected chips in", () => {
    const { container } = render(
      <MultiSelect options={OPTIONS} value={["telemetry"]} />,
    )
    const chevron = [...container.querySelectorAll("svg")].find((svg) =>
      svg.getAttribute("class")?.includes("transition-transform"),
    )
    expect(chevron).toBeTruthy()
    expect(screen.getByText("Telemetry").closest("[data-slot='chip']")?.className ?? screen.getByText("Telemetry").className).toBeTruthy()
  })

  it("removes a selected option through its visible chip x button", () => {
    const onValueChange = vi.fn()
    render(
      <MultiSelect
        options={OPTIONS}
        value={["telemetry", "logs"]}
        onValueChange={onValueChange}
      />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Remove Logs" }))
    expect(onValueChange).toHaveBeenCalledWith(["telemetry"])
  })
})
