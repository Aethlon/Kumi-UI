import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HtmlEditor } from "./html-editor"

afterEach(cleanup)

describe("HtmlEditor", () => {
  it("toggles to a sandboxed preview iframe with the current source", () => {
    const { container } = render(<HtmlEditor label="HTML" defaultValue="<p>hello</p>" />)
    expect(container.querySelector("iframe")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Preview" }))
    const frame = container.querySelector("iframe")
    expect(frame?.getAttribute("srcdoc")).toContain("<p>hello</p>")
    expect(frame?.getAttribute("sandbox")).toBe("")
    expect(screen.getByRole("button", { name: "Preview" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("fires onValueChange from the code pane and returns to code view", () => {
    const onValueChange = vi.fn()
    const onViewChange = vi.fn()
    render(<HtmlEditor label="HTML" defaultValue="" onValueChange={onValueChange} onViewChange={onViewChange} />)
    fireEvent.change(screen.getByLabelText("HTML"), { target: { value: "<p>hi</p>" } })
    expect(onValueChange).toHaveBeenCalledWith("<p>hi</p>")
    fireEvent.click(screen.getByRole("button", { name: "Preview" }))
    expect(onViewChange).toHaveBeenCalledWith("preview")
    fireEvent.click(screen.getByRole("button", { name: "Code" }))
    expect(screen.getByLabelText("HTML")).toBeTruthy()
  })
})
