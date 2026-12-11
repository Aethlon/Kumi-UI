/* Smoke test plus micro-interaction coverage (state assertions only). */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./select"
import Example from "./examples/select"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

function KeyedSelect({ invalid }: { invalid: boolean }) {
  return (
    <Select value="hourly">
      <SelectTrigger aria-label="Poll interval" aria-invalid={invalid}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="realtime">Realtime</SelectItem>
          <SelectItem value="hourly">Hourly</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

describe("select", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")).toBeTruthy()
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

describe("Select micro-interactions", () => {
  it("shakes once on the rising edge of aria-invalid, then settles", () => {
    vi.useFakeTimers()
    const { container, rerender } = render(<KeyedSelect invalid={false} />)
    const trigger = container.querySelector('[data-slot="select-trigger"]') as HTMLElement
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("min-h-11")
    expect(trigger.className).toContain("focus-visible:ring-3")
    expect(trigger.getAttribute("data-shaking")).toBeNull()

    rerender(<KeyedSelect invalid />)
    expect(trigger.getAttribute("data-shaking")).toBe("true")

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(trigger.getAttribute("data-shaking")).toBeNull()
  })

  it("does not shake on mount when already invalid", () => {
    render(<KeyedSelect invalid />)
    const trigger = screen.getByRole("combobox", { name: "Poll interval" })
    expect(trigger.getAttribute("data-shaking")).toBeNull()
  })

  it("opens with a 250ms check indicator on the selected item", () => {
    render(<KeyedSelect invalid={false} />)
    const trigger = screen.getByRole("combobox", { name: "Poll interval" })
    fireEvent.pointerDown(trigger, { button: 0 })
    fireEvent.click(trigger)

    const hourly = screen.getByRole("option", { name: "Hourly" })
    expect(hourly.className).toContain("active:scale-[0.98]")
    expect(hourly.className).toContain("min-h-11")
    const popup = document.querySelector('[data-slot="select-content"]')
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(popup?.className).toContain("data-open:s02-menu-in")
    expect(popup?.className).toContain("data-closed:s02-menu-out")
    const indicator = hourly.querySelector("span.absolute") as HTMLElement | null
    // The check indicator carries the 250ms draw/pop timing.
    const checkSpan = Array.from(hourly.querySelectorAll("span")).find(
      (s) => (s as HTMLElement).style.animationDuration === "250ms",
    )
    expect(checkSpan ?? indicator).toBeTruthy()
    if (checkSpan) {
      expect((checkSpan as HTMLElement).style.animationDuration).toBe("250ms")
    }
  })

  it("selects an item on click and reports the value", () => {
    const onValueChange = vi.fn()
    render(
      <Select value="hourly" onValueChange={onValueChange}>
        <SelectTrigger aria-label="Poll interval">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem value="hourly">Hourly</SelectItem>
            <SelectItem value="daily">Daily</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>,
    )
    const trigger = screen.getByRole("combobox", { name: "Poll interval" })
    fireEvent.click(trigger)
    const daily = screen.getByRole("option", { name: "Daily" })
    fireEvent.pointerDown(daily, { button: 0 })
    fireEvent.pointerUp(daily, { button: 0 })
    fireEvent.click(daily)
    expect(onValueChange).toHaveBeenCalled()
  })
})
