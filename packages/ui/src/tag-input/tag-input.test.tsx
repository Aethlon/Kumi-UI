/* Smoke test plus micro-interaction coverage with pointer events and
   fake timers (state assertions only, never wall-clock). */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TagInput } from "./tag-input"
import Example from "./examples/tag-input"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("tag-input", () => {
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

describe("TagInput micro-interactions", () => {
  it("shakes once when committing only duplicates, then settles", () => {
    vi.useFakeTimers()
    const onTagsChange = vi.fn()
    const { container } = render(
      <TagInput defaultTags={["alpha"]} onTagsChange={onTagsChange} />,
    )
    const root = container.querySelector('[data-slot="tag-input"]') as HTMLElement
    expect(root.className).toContain("min-h-11")
    const input = screen.getByLabelText("New tag")
    fireEvent.change(input, { target: { value: "alpha" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(root.getAttribute("data-shaking")).toBe("true")
    expect(onTagsChange).toHaveBeenCalledWith(["alpha"])
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(root.getAttribute("data-shaking")).toBeNull()
  })

  it("inherits chip long-press confirm for tag removal", () => {
    vi.useFakeTimers()
    const onTagsChange = vi.fn()
    const { container } = render(
      <TagInput defaultTags={["alpha", "beta"]} onTagsChange={onTagsChange} />,
    )
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement
    expect(chip.className).toContain("s02-pop-in")
    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    expect(onTagsChange).not.toHaveBeenCalled()
    fireEvent.pointerUp(chip)
    fireEvent.click(screen.getByRole("button", { name: "Remove alpha confirm" }))
    expect(onTagsChange).toHaveBeenCalledWith(["beta"])
  })

  it("cancels the chip hold on Escape", () => {
    vi.useFakeTimers()
    const { container } = render(<TagInput defaultTags={["alpha"]} />)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement
    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.keyDown(chip, { key: "Escape" })
    expect(chip.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBeNull()
  })
})
