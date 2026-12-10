import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import Example from "./examples/mention-input"
import { MentionInput, type Mention } from "./mention-input"

afterEach(cleanup)

const MENTIONS: Mention[] = [
  { id: "alpha", label: "alpha.tsx", detail: "~/alpha" },
  { id: "beta", label: "beta.tsx", detail: "~/beta" },
]

describe("mention-input", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="mention-input"]')).toBeTruthy()
  })

  it("opens the anchored listbox on @ and filters by query", () => {
    render(<MentionInput mentions={MENTIONS} />)
    const field = screen.getByLabelText("Message with mentions")
    expect(field.getAttribute("aria-expanded")).toBe("false")
    fireEvent.change(field, { target: { value: "hi @" } })
    expect(field.getAttribute("aria-expanded")).toBe("true")
    expect(screen.getAllByRole("option")).toHaveLength(2)
    fireEvent.change(field, { target: { value: "hi @al" } })
    expect(screen.getAllByRole("option")).toHaveLength(1)
    expect(screen.getByRole("option", { name: /alpha/ })).toBeTruthy()
  })

  it("moves the active option with arrows and picks with Enter", () => {
    const onMentionSelect = vi.fn()
    const onValueChange = vi.fn()
    render(
      <MentionInput mentions={MENTIONS} onMentionSelect={onMentionSelect} onValueChange={onValueChange} />,
    )
    const field = screen.getByLabelText("Message with mentions")
    fireEvent.change(field, { target: { value: "@" } })
    fireEvent.keyDown(field, { key: "ArrowDown" })
    const activeId = field.getAttribute("aria-activedescendant")
    expect(activeId?.endsWith("-opt-beta")).toBe(true)
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onMentionSelect).toHaveBeenCalledWith(expect.objectContaining({ id: "beta" }))
    expect(onValueChange).toHaveBeenCalledWith("@beta.tsx ")
  })

  it("dismisses on Escape and reopens when the text changes again", () => {
    render(<MentionInput mentions={MENTIONS} />)
    const field = screen.getByLabelText("Message with mentions")
    fireEvent.change(field, { target: { value: "@" } })
    fireEvent.keyDown(field, { key: "Escape" })
    expect(field.getAttribute("aria-expanded")).toBe("false")
    expect(screen.queryByRole("listbox")).toBeNull()
    fireEvent.change(field, { target: { value: "@a" } })
    expect(field.getAttribute("aria-expanded")).toBe("true")
  })

  it("stages the panel with data-state and keeps 44px options", () => {
    render(<MentionInput mentions={MENTIONS} />)
    const field = screen.getByLabelText("Message with mentions")
    fireEvent.change(field, { target: { value: "@" } })
    const panel = document.querySelector('[data-slot="mention-input-panel"]') as HTMLElement
    expect(panel.getAttribute("data-state")).toBe("open")
    expect(panel.className).toContain("s02-menu-in")
    expect(screen.getByRole("option", { name: /alpha/ }).className).toContain("max-sm:min-h-11")
    fireEvent.keyDown(field, { key: "Escape" })
    expect(panel.getAttribute("data-state")).toBe("closed")
    expect(panel.className).toContain("s02-menu-out")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
