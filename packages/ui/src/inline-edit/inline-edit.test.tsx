import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InlineEdit } from "./inline-edit"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("InlineEdit", () => {
  it("click-to-edit saves on Enter", () => {
    const onSave = vi.fn()
    render(<InlineEdit label="Title" defaultValue="Launch" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    const input = screen.getByLabelText("Title") as HTMLInputElement
    expect(input.value).toBe("Launch")
    expect(document.activeElement).toBe(input)
    fireEvent.change(input, { target: { value: "Ship it" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onSave).toHaveBeenCalledWith("Ship it")
    expect(screen.getByRole("button", { name: /Ship it/ })).toBeTruthy()
  })

  it("cancels on Escape without saving", () => {
    const onSave = vi.fn()
    render(<InlineEdit label="Title" defaultValue="Launch" onSave={onSave} />)
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    const input = screen.getByLabelText("Title")
    fireEvent.change(input, { target: { value: "Discard me" } })
    fireEvent.keyDown(input, { key: "Escape" })
    expect(onSave).not.toHaveBeenCalled()
    expect(screen.getByRole("button", { name: /Launch/ })).toBeTruthy()
  })

  it("shows the placeholder when empty and respects disabled", () => {
    render(<InlineEdit label="Owner" placeholder="Assign an owner" />)
    expect(screen.getByRole("button", { name: /Assign an owner/ })).toBeTruthy()

    render(<InlineEdit label="Locked" defaultValue="Fixed" disabled />)
    const locked = screen.getAllByRole("button").pop() as HTMLButtonElement
    expect(locked.disabled).toBe(true)
  })
})

describe("InlineEdit micro-interactions", () => {
  it("long press on the trigger enters edit mode without saving", () => {
    vi.useFakeTimers()
    const onSave = vi.fn()
    render(<InlineEdit label="Title" defaultValue="Launch" onSave={onSave} />)
    const trigger = screen.getByRole("button", { name: /Launch/ })
    fireEvent.pointerDown(trigger, { button: 0, clientX: 10, clientY: 10 })
    expect(trigger.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    const input = screen.getByLabelText("Title") as HTMLInputElement
    expect(input.value).toBe("Launch")
    expect(onSave).not.toHaveBeenCalled()
    fireEvent.keyDown(input, { key: "Escape" })
    expect(screen.getByRole("button", { name: /Launch/ })).toBeTruthy()
    expect(onSave).not.toHaveBeenCalled()
  })

  it("cancels the hold on Escape and on pointer move past tolerance", () => {
    vi.useFakeTimers()
    render(<InlineEdit label="Title" defaultValue="Launch" />)
    const trigger = screen.getByRole("button", { name: /Launch/ })
    fireEvent.pointerDown(trigger, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.keyDown(trigger, { key: "Escape" })
    expect(trigger.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByLabelText("Title")).toBeNull()

    fireEvent.pointerDown(trigger, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(trigger, { clientX: 40, clientY: 10 })
    expect(trigger.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(screen.queryByLabelText("Title")).toBeNull()
  })

  it("enters edit mode from the keyboard with Shift+F10", () => {
    render(<InlineEdit label="Title" defaultValue="Launch" />)
    const trigger = screen.getByRole("button", { name: /Launch/ })
    fireEvent.keyDown(trigger, { key: "F10", shiftKey: true })
    expect(screen.getByLabelText("Title")).toBeTruthy()
  })

  it("shows a saved check after Enter, then settles back to the pencil", () => {
    vi.useFakeTimers()
    const { container } = render(<InlineEdit label="Title" defaultValue="Launch" />)
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    const input = screen.getByLabelText("Title")
    fireEvent.change(input, { target: { value: "Ship it" } })
    fireEvent.keyDown(input, { key: "Enter" })

    const root = container.querySelector('[data-slot="inline-edit"]') as HTMLElement
    expect(root.getAttribute("data-saved")).toBe("true")
    const check = container.querySelector('[data-slot="inline-edit-saved-check"]') as HTMLElement
    expect(check).toBeTruthy()
    expect(check.style.animationDuration).toBe("250ms")

    act(() => {
      vi.advanceTimersByTime(1200)
    })
    expect(root.getAttribute("data-saved")).toBeNull()
    expect(container.querySelector('[data-slot="inline-edit-saved-check"]')).toBeNull()
  })

  it("keeps the pencil visible without hover (no hover-only affordance)", () => {
    render(<InlineEdit label="Title" defaultValue="Launch" />)
    const trigger = screen.getByRole("button", { name: /Launch/ })
    expect(trigger.className).toContain("active:scale-[0.98]")
    expect(trigger.className).toContain("min-h-11")
    const pencil = trigger.querySelector("svg")
    expect(pencil?.getAttribute("class")).toContain("opacity-60")
    expect(pencil?.getAttribute("class")).not.toContain("opacity-0 ")
  })

  it("marks the editing state and stages the edit row entrance", () => {
    const { container } = render(<InlineEdit label="Title" defaultValue="Launch" />)
    const root = container.querySelector('[data-slot="inline-edit"]') as HTMLElement
    expect(root.getAttribute("data-editing")).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    expect(root.getAttribute("data-editing")).toBe("true")
    const input = screen.getByLabelText("Title") as HTMLInputElement
    expect(input.parentElement?.className).toContain("s02-dialog-in")
    expect(input.parentElement?.className).toContain("motion-reduce:animate-none")

    fireEvent.keyDown(input, { key: "Escape" })
    expect(root.getAttribute("data-editing")).toBeNull()
  })

  it("shakes once when a read-only value is activated, without editing", () => {
    vi.useFakeTimers()
    const { container } = render(
      <InlineEdit label="Title" defaultValue="Launch" readOnly />,
    )
    const root = container.querySelector('[data-slot="inline-edit"]') as HTMLElement
    fireEvent.click(screen.getByRole("button", { name: /Launch/ }))
    expect(root.getAttribute("data-shaking")).toBe("true")
    expect(screen.queryByLabelText("Title")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(root.getAttribute("data-shaking")).toBeNull()
  })
})
