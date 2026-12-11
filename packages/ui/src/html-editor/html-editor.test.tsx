import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HtmlEditor } from "./html-editor"
import Example from "./examples/html-editor"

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

  it("stages the pane swap and gives the view toggles a 44px touch target", () => {
    const { container } = render(<HtmlEditor label="HTML" defaultValue="<p>hello</p>" />)
    const codeToggle = screen.getByRole("button", { name: "Code" })
    expect(codeToggle.className).toContain("min-h-11")
    expect(codeToggle.className).toContain("active:scale-[0.98]")
    let pane = container.querySelector('[data-slot="html-editor-pane"]')
    expect(pane?.getAttribute("data-view")).toBe("code")
    expect(pane?.className).toContain("s02-dialog-in")

    fireEvent.click(screen.getByRole("button", { name: "Preview" }))
    pane = container.querySelector('[data-slot="html-editor-pane"]')
    expect(pane?.getAttribute("data-view")).toBe("preview")
    expect(screen.getByRole("button", { name: "Preview" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "Code" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("hands the living example over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
