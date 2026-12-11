import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TimePicker } from "./time-picker"
import Example from "./examples/time-picker"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("time-picker", () => {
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

describe("TimePicker", () => {
  it("exposes the committed value on a 44px trigger with press feedback", () => {
    const { rerender } = render(<TimePicker value="08:41" />)
    const trigger = screen.getByRole("button", { name: "Select time" })
    expect(trigger.getAttribute("data-value")).toBe("08:41")
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.textContent).toContain("08:41")
    rerender(<TimePicker value="09:00" />)
    expect(screen.getByRole("button", { name: "Select time" }).getAttribute("data-value")).toBe("09:00")
  })

  it("drafts a preset in the popover, then commits on Select", async () => {
    const onValueChange = vi.fn()
    const { container } = render(<TimePicker value="08:41" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Select time" }))
    const morning = await screen.findByRole("button", { name: /Morning/ })
    expect(morning.className).toContain("min-h-11")
    fireEvent.click(morning)
    const draft = container.querySelector('[data-slot="time-picker-draft"]') ?? document.querySelector('[data-slot="time-picker-draft"]')
    expect(draft?.getAttribute("data-draft")).toBe("09:00")
    expect(screen.getByRole("button", { name: /Morning/ }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Select" }))
    expect(onValueChange).toHaveBeenCalledWith("09:00")
  })

  it("stays static under the reduced-motion test setup in the example", () => {
    vi.useFakeTimers()
    const { container } = render(<Story />)
    expect(container.textContent).toContain("SELECTED / 08:41")
    // jsdom setup mocks prefers-reduced-motion: the 2.6s loop must not run.
    expect(container.firstElementChild?.getAttribute("data-autoplay")).toBe("static")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(container.textContent).toContain("SELECTED / 08:41")
  })
})
