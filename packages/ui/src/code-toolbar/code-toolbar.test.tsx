import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeToolbar } from "./code-toolbar"
import Example from "./examples/code-toolbar"

describe("CodeToolbar", () => {
  it("flips the copy action to Copied and reports the code", async () => {
    const onCopy = vi.fn()
    render(<CodeToolbar code="const a = 1" onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
    expect(screen.getByText("Copied")).toBeTruthy()
    expect(onCopy).toHaveBeenCalledWith("const a = 1")
  })

  it("toggles wrap with aria-pressed and reports the change", () => {
    const onWrapChange = vi.fn()
    render(<CodeToolbar code="x" onWrapChange={onWrapChange} />)
    const wrap = screen.getByRole("button", { name: "Wrap lines" })
    expect(wrap.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(wrap)
    expect(onWrapChange).toHaveBeenCalledWith(true)
    expect(wrap.getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[data-slot="code-toolbar"]')?.getAttribute("data-wrap")).toBe("true")
  })

  it("toggles expand and swaps its label", () => {
    render(<CodeToolbar code="x" />)
    const expand = screen.getByRole("button", { name: "Expand code" })
    fireEvent.click(expand)
    expect(screen.getByRole("button", { name: "Collapse code" }).getAttribute("aria-pressed")).toBe("true")
    expect(document.querySelector('[data-slot="code-toolbar"]')?.getAttribute("data-expanded")).toBe("true")
  })

  it("hides built-in actions when disabled", () => {
    render(<CodeToolbar code="x" showCopy={false} showWrap={false} showExpand={false} />)
    expect(screen.queryByRole("button", { name: "Copy code" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Wrap lines" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Expand code" })).toBeNull()
  })

  it("renders the living example collapsed with wrap off", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Wrap lines" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByRole("button", { name: "Expand code" })).toBeTruthy()
  })
})
