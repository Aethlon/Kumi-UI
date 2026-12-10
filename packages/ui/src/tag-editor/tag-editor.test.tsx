import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TagEditor } from "./tag-editor"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("TagEditor", () => {
  it("adds a tag on Enter and ignores duplicates", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha"]} onValueChange={onValueChange} />)
    const input = screen.getByLabelText("Tags")
    fireEvent.change(input, { target: { value: "beta" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith(["alpha", "beta"])
    fireEvent.change(input, { target: { value: "beta" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledTimes(1)
  })

  it("removes a tag with its chip button", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha", "beta"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove tag alpha" }))
    expect(onValueChange).toHaveBeenCalledWith(["beta"])
  })

  it("adds a suggestion when clicked", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={[]} suggestions={["runtime"]} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Add suggestion runtime" }))
    expect(onValueChange).toHaveBeenCalledWith(["runtime"])
  })

  it("removes the last tag with Backspace on an empty draft", () => {
    const onValueChange = vi.fn()
    render(<TagEditor label="Tags" defaultValue={["alpha"]} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByLabelText("Tags"), { key: "Backspace" })
    expect(onValueChange).toHaveBeenCalledWith([])
  })
})

describe("TagEditor micro-interactions", () => {
  it("shakes once on a duplicate add and clears after 200ms", () => {
    vi.useFakeTimers()
    const { container } = render(<TagEditor label="Tags" defaultValue={["alpha"]} />)
    const root = container.querySelector('[data-slot="tag-editor"]') as HTMLElement
    const input = screen.getByLabelText("Tags")
    fireEvent.change(input, { target: { value: "ALPHA" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(root.getAttribute("data-shaking")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(root.getAttribute("data-shaking")).toBeNull()
  })

  it("long press on a tag chip arms a confirm, then confirm removes once", () => {
    vi.useFakeTimers()
    const onValueChange = vi.fn()
    const { container } = render(
      <TagEditor label="Tags" defaultValue={["alpha", "beta"]} onValueChange={onValueChange} />,
    )
    const chip = container.querySelector('[data-slot="tag-editor-chip"]') as HTMLElement
    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    expect(chip.getAttribute("data-pressing")).toBe("true")
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    expect(onValueChange).not.toHaveBeenCalled()

    fireEvent.pointerUp(chip)
    fireEvent.click(screen.getByRole("button", { name: "Confirm remove tag alpha" }))
    expect(onValueChange).toHaveBeenCalledWith(["beta"])
  })

  it("cancels the chip hold when the pointer moves past tolerance", () => {
    vi.useFakeTimers()
    const { container } = render(<TagEditor label="Tags" defaultValue={["alpha"]} />)
    const chip = container.querySelector('[data-slot="tag-editor-chip"]') as HTMLElement
    fireEvent.pointerDown(chip, { button: 0, clientX: 10, clientY: 10 })
    fireEvent.pointerMove(chip, { clientX: 40, clientY: 10 })
    expect(chip.getAttribute("data-pressing")).toBeNull()
    act(() => {
      vi.advanceTimersByTime(500)
    })
    expect(chip.getAttribute("data-long-press-armed")).toBeNull()
  })

  it("arms with Shift+F10 and confirms with Delete on a focused chip", () => {
    const onValueChange = vi.fn()
    const { container } = render(
      <TagEditor label="Tags" defaultValue={["alpha"]} onValueChange={onValueChange} />,
    )
    const chip = container.querySelector('[data-slot="tag-editor-chip"]') as HTMLElement
    fireEvent.keyDown(chip, { key: "F10", shiftKey: true })
    expect(chip.getAttribute("data-long-press-armed")).toBe("true")
    fireEvent.keyDown(chip, { key: "Delete" })
    expect(onValueChange).toHaveBeenCalledWith([])
  })

  it("pops the animated tag count when the count changes", () => {
    const { container, rerender } = render(<TagEditor label="Tags" value={["a"]} />)
    const count = () => container.querySelector('[data-slot="tag-editor-count"]')
    expect(count()?.getAttribute("data-count")).toBe("1")
    rerender(<TagEditor label="Tags" value={["a", "b"]} />)
    expect(count()?.getAttribute("data-count")).toBe("2")
    expect(count()?.className).toContain("s02-pop-in")
  })
})
