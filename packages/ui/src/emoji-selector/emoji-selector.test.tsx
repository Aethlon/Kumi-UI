import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { EmojiSelector } from "./emoji-selector"

afterEach(cleanup)

describe("EmojiSelector", () => {
  it("renders a radiogroup grid with the selected emoji checked", () => {
    render(<EmojiSelector label="Reaction" defaultValue="🚀" />)
    expect(screen.getByRole("radiogroup", { name: "Reaction" })).toBeTruthy()
    expect(screen.getByRole("radio", { name: "Rocket" }).getAttribute("aria-checked")).toBe("true")
  })

  it("emits the picked emoji on click", () => {
    const onValueChange = vi.fn()
    render(<EmojiSelector label="Reaction" onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Fire" }))
    expect(onValueChange).toHaveBeenCalledWith("🔥")
  })

  it("filters by search and moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<EmojiSelector label="Reaction" defaultValue="🚀" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Search reaction"), { target: { value: "fire" } })
    expect(screen.queryByRole("radio", { name: "Rocket" })).toBeNull()
    expect(screen.getByRole("radio", { name: "Fire" })).toBeTruthy()
    fireEvent.keyDown(screen.getByRole("radio", { name: "Fire" }), { key: "ArrowRight" })
    expect(onValueChange).not.toHaveBeenCalledWith("🚀")
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<EmojiSelector label="Reaction" disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "Fire" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
