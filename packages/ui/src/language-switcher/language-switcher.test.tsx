import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { LanguageSwitcher } from "./language-switcher"
import Example from "./examples/language-switcher"

describe("LanguageSwitcher", () => {
  it("renders the example trigger with the default language code", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: "Switch language" }).length).toBeGreaterThan(0)
    expect(screen.getByText("LANG / EN")).toBeTruthy()
  })

  it("opens the menu, checks the active language and emits the selection", () => {
    const onValueChange = vi.fn()
    render(<LanguageSwitcher onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("button", { name: "Switch language" }))
    const item = screen.getByRole("menuitemradio", { name: /deutsch/i })
    expect(item.getAttribute("aria-checked")).toBe("false")
    fireEvent.click(item)
    expect(onValueChange).toHaveBeenCalledWith(
      "de",
      expect.objectContaining({ id: "de", code: "DE" }),
    )
  })

  it("expands the trigger, rotates the caret and gives items 44px touch rows", () => {
    render(<LanguageSwitcher />)
    const trigger = screen.getByRole("button", { name: "Switch language" })
    fireEvent.click(trigger)
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    const rotated = Array.from(trigger.querySelectorAll("svg")).some((icon) =>
      icon.getAttribute("class")?.includes("rotate-180"),
    )
    expect(rotated).toBe(true)
    expect(screen.getByRole("menuitemradio", { name: /Deutsch/ }).className).toContain("min-h-11")
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
  })

  it("honors a controlled value and disabled trigger", () => {
    render(<LanguageSwitcher value="ja" disabled />)
    const trigger = screen.getByRole("button", { name: "Switch language" })
    expect(trigger.textContent).toContain("JA")
    expect(trigger.getAttribute("data-slot")).toBe("language-switcher")
    expect((trigger as HTMLButtonElement).disabled).toBe(true)
  })
})
