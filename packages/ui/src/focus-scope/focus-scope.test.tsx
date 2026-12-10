import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { FocusScope } from "./focus-scope"
import { focusScopeVariants } from "./focus-scope.variants"

afterEach(cleanup)

function ui(enabled: boolean, onEscape?: () => void) {
  return (
    <>
      <button type="button">Outside</button>
      <FocusScope enabled={enabled} onEscape={onEscape}>
        <button type="button">First</button>
        <button type="button">Middle</button>
        <button type="button">Last</button>
      </FocusScope>
    </>
  )
}

describe("FocusScope", () => {
  it("auto-focuses the first focusable item when enabled", () => {
    render(ui(true))
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
  })

  it("traps Tab: wraps from last back to first", () => {
    render(ui(true))
    const last = screen.getByRole("button", { name: "Last" })
    last.focus()
    fireEvent.keyDown(last, { key: "Tab" })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
  })

  it("traps Shift+Tab: wraps from first back to last", () => {
    render(ui(true))
    const first = screen.getByRole("button", { name: "First" })
    first.focus()
    fireEvent.keyDown(first, { key: "Tab", shiftKey: true })
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Last" }))
  })

  it("does not wrap when loop is false", () => {
    render(
      <FocusScope loop={false}>
        <button type="button">Only first</button>
        <button type="button">Only last</button>
      </FocusScope>,
    )
    const last = screen.getByRole("button", { name: "Only last" })
    last.focus()
    fireEvent.keyDown(last, { key: "Tab" })
    expect(document.activeElement).toBe(last)
  })

  it("calls onEscape when Escape is pressed inside", () => {
    const onEscape = vi.fn()
    render(ui(true, onEscape))
    fireEvent.keyDown(screen.getByRole("button", { name: "First" }), { key: "Escape" })
    expect(onEscape).toHaveBeenCalledTimes(1)
  })

  it("restores focus to the previously focused element on disable", () => {
    const { rerender } = render(ui(false))
    const outside = screen.getByRole("button", { name: "Outside" })
    outside.focus()
    rerender(ui(true))
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "First" }))
    rerender(ui(false))
    expect(document.activeElement).toBe(outside)
  })

  it("contained variant draws a token border box", () => {
    expect(focusScopeVariants({ variant: "contained" })).toContain("border-border/35")
    expect(focusScopeVariants({ variant: "contained" })).toContain("bg-card")
  })
})
