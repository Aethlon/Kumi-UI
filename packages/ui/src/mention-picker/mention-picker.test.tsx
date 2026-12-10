import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MentionPicker } from "./mention-picker"

const OPTIONS = [
  { id: "aria", label: "aria", detail: "Design" },
  { id: "kenji", label: "kenji", detail: "Runtime" },
]

afterEach(cleanup)

describe("MentionPicker", () => {
  it("filters options after @ and picks with Enter", () => {
    const onValueChange = vi.fn()
    render(<MentionPicker label="Message" options={OPTIONS} defaultValue="hi @" onValueChange={onValueChange} />)
    expect(screen.getByRole("listbox", { name: "Mentions" })).toBeTruthy()
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("hi @aria ")
  })

  it("moves the active option with ArrowDown", () => {
    render(<MentionPicker label="Message" options={OPTIONS} defaultValue="hi @" />)
    const input = screen.getByRole("combobox")
    fireEvent.keyDown(input, { key: "ArrowDown" })
    expect(screen.getByRole("option", { name: /kenji/ }).getAttribute("aria-selected")).toBe("true")
  })

  it("filters by the typed query", () => {
    render(<MentionPicker label="Message" options={OPTIONS} defaultValue="hi @ken" />)
    expect(screen.getAllByRole("option")).toHaveLength(1)
    expect(screen.getByRole("option", { name: /kenji/ })).toBeTruthy()
  })
})
