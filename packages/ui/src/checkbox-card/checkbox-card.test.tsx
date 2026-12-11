import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CheckboxCard } from "./checkbox-card"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("CheckboxCard", () => {
  it("renders checkbox semantics unchecked by default", () => {
    render(<CheckboxCard title="SSO" description="Single sign-on" meta="+$4" />)
    const card = screen.getByRole("checkbox", { name: "SSO" })
    expect(card.getAttribute("aria-checked")).toBe("false")
    expect(screen.getByText("Single sign-on")).toBeTruthy()
  })

  it("toggles on click uncontrolled and reports each state", () => {
    const onCheckedChange = vi.fn()
    render(<CheckboxCard title="SSO" onCheckedChange={onCheckedChange} />)
    const card = screen.getByRole("checkbox", { name: "SSO" })
    fireEvent.click(card)
    expect(card.getAttribute("aria-checked")).toBe("true")
    fireEvent.click(card)
    expect(card.getAttribute("aria-checked")).toBe("false")
    expect(onCheckedChange.mock.calls).toEqual([[true], [false]])
  })

  it("prints a selected word for screen readers alongside the ring", () => {
    render(<CheckboxCard title="SSO" checked />)
    expect(screen.getByText("(selected)")).toBeTruthy()
    cleanup()
    render(<CheckboxCard title="SSO" checked={false} />)
    expect(screen.queryByText("(selected)")).toBeNull()
  })

  it("does not toggle while disabled", () => {
    const onCheckedChange = vi.fn()
    render(<CheckboxCard title="SSO" disabled onCheckedChange={onCheckedChange} />)
    fireEvent.click(screen.getByRole("checkbox", { name: "SSO" }))
    expect(onCheckedChange).not.toHaveBeenCalled()
    expect(screen.getByRole("checkbox", { name: "SSO" }).getAttribute("aria-checked")).toBe("false")
  })
})

describe("CheckboxCard micro-interactions", () => {
  it("marks the card selected and presses at 120ms / 0.98 on toggle", () => {
    const { container } = render(<CheckboxCard title="SSO" />)
    const root = container.querySelector('[data-slot="checkbox-card"]') as HTMLElement
    expect(root.className).toContain("active:scale-[0.98]")
    expect(root.className).toContain("duration-[120ms]")
    expect(root.className).toContain("min-h-11")
    expect(root.getAttribute("data-selected")).toBeNull()

    fireEvent.click(screen.getByRole("checkbox", { name: "SSO" }))
    expect(root.getAttribute("data-selected")).toBe("true")
  })

  it("long press on the card body toggles exactly once and suppresses the trailing click", () => {
    vi.useFakeTimers()
    const onCheckedChange = vi.fn()
    const { container } = render(<CheckboxCard title="SSO" onCheckedChange={onCheckedChange} />)
    const root = container.querySelector('[data-slot="checkbox-card"]') as HTMLElement

    fireEvent.pointerDown(root, { button: 0, clientX: 10, clientY: 10 })
    expect(root.getAttribute("data-pressing")).toBe("true")
    const progress = container.querySelector(
      '[data-slot="checkbox-card-hold-progress"]',
    ) as HTMLElement
    expect(progress.style.transform).toBe("scaleX(1)")
    expect(progress.style.transitionDuration).toBe("500ms")

    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onCheckedChange.mock.calls).toEqual([[true]])
    expect(screen.getByRole("checkbox", { name: "SSO" }).getAttribute("aria-checked")).toBe("true")

    fireEvent.pointerUp(root)
    fireEvent.click(root)
    expect(onCheckedChange.mock.calls).toEqual([[true]])
  })

  it("cancels the hold when the pointer moves past tolerance, then a click still toggles", () => {
    vi.useFakeTimers()
    const onCheckedChange = vi.fn()
    const { container } = render(<CheckboxCard title="SSO" onCheckedChange={onCheckedChange} />)
    const root = container.querySelector('[data-slot="checkbox-card"]') as HTMLElement

    fireEvent.pointerDown(root, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(root, { clientX: 40, clientY: 10 })
    expect(root.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onCheckedChange).not.toHaveBeenCalled()

    fireEvent.pointerUp(root)
    fireEvent.click(screen.getByText("SSO"))
    expect(onCheckedChange.mock.calls).toEqual([[true]])
  })

  it("cancels the hold on Escape", () => {
    vi.useFakeTimers()
    const onCheckedChange = vi.fn()
    const { container } = render(<CheckboxCard title="SSO" onCheckedChange={onCheckedChange} />)
    const root = container.querySelector('[data-slot="checkbox-card"]') as HTMLElement

    fireEvent.pointerDown(root, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.keyDown(root, { key: "Escape" })
    expect(root.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(onCheckedChange).not.toHaveBeenCalled()
  })
})
