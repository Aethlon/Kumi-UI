/* Smoke test plus micro-interaction coverage: pointer events with fake
   timers assert state (pressing / armed / removed), never wall-clock. */
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Chip } from "./chip"
import Example from "./examples/chip"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("chip", () => {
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

describe("Chip micro-interactions", () => {
  it("presses with scale feedback and a visible hold progress while held", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement
    expect(chip.className).toContain("active:scale-[0.98]")
    expect(chip.className).toContain("duration-[120ms]")

    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    expect(chip.getAttribute("data-pressing")).toBe("true")
    const progress = container.querySelector('[data-slot="chip-hold-progress"]') as HTMLElement
    expect(progress.style.transform).toBe("scaleX(1)")
    expect(progress.style.transitionDuration).toBe("500ms")

    fireEvent.pointerUp(chip)
    expect(chip.getAttribute("data-pressing")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("long press arms a confirm instead of removing, then confirm removes once", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement

    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    expect(onRemove).not.toHaveBeenCalled()

    const confirm = screen.getByRole("button", { name: "Remove confirm" })
    expect(confirm.className).toContain("s02-pop-in")

    fireEvent.pointerUp(chip)
    fireEvent.click(confirm)
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it("cancels the hold when the pointer moves past tolerance", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement

    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(chip, { clientX: 40, clientY: 10 })
    expect(chip.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBeNull()
    expect(screen.queryByRole("button", { name: "Remove confirm" })).toBeNull()
  })

  it("cancels the hold on Escape before the threshold", () => {
    vi.useFakeTimers()
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove} tabIndex={0}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement

    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.keyDown(chip, { key: "Escape" })
    expect(chip.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBeNull()
  })

  it("supports Shift+F10 to arm and Delete to confirm from the keyboard", () => {
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove} tabIndex={0}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement

    fireEvent.keyDown(chip, { key: "F10", shiftKey: true })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    expect(onRemove).not.toHaveBeenCalled()

    fireEvent.keyDown(chip, { key: "Delete" })
    expect(onRemove).toHaveBeenCalledTimes(1)
  })

  it("cancels an armed confirm on Escape without removing", () => {
    const onRemove = vi.fn()
    const { container } = render(<Chip onRemove={onRemove} tabIndex={0}>pinned</Chip>)
    const chip = container.querySelector('[data-slot="chip"]') as HTMLElement

    fireEvent.keyDown(chip, { key: "F10", shiftKey: true })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    fireEvent.keyDown(chip, { key: "Escape" })
    expect(chip.getAttribute("data-long-press-armed")).toBeNull()
    expect(onRemove).not.toHaveBeenCalled()
  })

  it("keeps the visible x button as a direct remove equivalent", () => {
    const onRemove = vi.fn()
    render(<Chip onRemove={onRemove}>pinned</Chip>)
    fireEvent.click(screen.getByRole("button", { name: "Remove" }))
    expect(onRemove).toHaveBeenCalledTimes(1)
  })
})
