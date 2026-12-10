import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SlashComposer } from "./slash-composer"
import Example from "./examples/slash-composer"

describe("SlashComposer", () => {
  it("opens the block panel for a slash at line start", () => {
    render(<SlashComposer />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "Notes\n/he" } })
    expect(screen.getByRole("listbox", { name: "Insert blocks" })).toBeTruthy()
    expect(screen.getByRole("option", { name: /heading/i })).toBeTruthy()
  })

  it("inserts the command text with Enter", () => {
    const onValueChange = vi.fn()
    const onCommandSelect = vi.fn()
    render(<SlashComposer onValueChange={onValueChange} onCommandSelect={onCommandSelect} />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "/todo" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("- [ ] ")
    expect(onCommandSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "todo" }))
  })

  it("does not open mid-line or after Escape", () => {
    render(<SlashComposer />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "see http://x" } })
    expect(screen.queryByRole("listbox")).toBeNull()
    fireEvent.change(field, { target: { value: "/he" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(screen.queryByRole("listbox")).toBeNull()
  })

  it("reveals the panel with a grid-rows tween and press-polished options", () => {
    render(<SlashComposer />)
    const field = screen.getByLabelText("Draft")
    fireEvent.change(field, { target: { value: "/he" } })
    const list = screen.getByRole("listbox", { name: "Insert blocks" })
    const grid = list.parentElement?.parentElement
    expect(grid?.className).toContain("grid-rows-[1fr]")
    expect(grid?.className).toContain("opacity-100")
    expect(grid?.className).toContain("motion-reduce:transition-none")
    const option = screen.getByRole("option", { name: /heading/ })
    expect(option.className).toContain("active:scale-[0.98]")
    expect(option.className).toContain("max-sm:min-h-11")
    expect(option.getAttribute("tabindex")).toBe("-1")
    fireEvent.keyDown(field, { key: "Escape" })
    expect(grid?.className).toContain("grid-rows-[0fr]")
    expect(grid?.getAttribute("aria-hidden")).toBe("true")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getByLabelText("Write with blocks"))
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
