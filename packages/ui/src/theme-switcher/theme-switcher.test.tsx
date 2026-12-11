import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThemeProvider } from "../theme"
import { ThemeSwitcher } from "./theme-switcher"
import Example from "./examples/theme-switcher"

describe("ThemeSwitcher", () => {
  it("renders the controlled example", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: "Switch theme" }).length).toBeGreaterThan(0)
    expect(screen.getByText(/THEME \/ DARK/)).toBeTruthy()
  })

  it("crossfades the sun/moon icon and reveals the new label on change", () => {
    const onValueChange = vi.fn()
    render(<ThemeSwitcher onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Switch theme" })
    expect(trigger.innerHTML).toContain("transition-[opacity,transform]")
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /light/i }))
    expect(onValueChange).toHaveBeenCalledWith("light")
    expect(trigger.textContent).toContain("light")
    expect(trigger.querySelector(".s02-reveal")?.textContent?.toLowerCase()).toContain("light")
  })

  it("falls back to internal state without a provider", () => {
    const onValueChange = vi.fn()
    render(<ThemeSwitcher onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Switch theme" })
    expect(trigger.textContent).toContain("dark")
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /light/i }))
    expect(onValueChange).toHaveBeenCalledWith("light")
    expect(trigger.textContent).toContain("light")
  })

  it("drives the ThemeProvider context when present", () => {
    // The jsdom environment is shared between files (isolate: false), so a
    // theme persisted by an earlier file would pre-seed the provider.
    window.localStorage.clear()
    const onValueChange = vi.fn()
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeSwitcher onValueChange={onValueChange} />
      </ThemeProvider>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Switch theme" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /light/i }))
    expect(onValueChange).toHaveBeenCalledWith("light")
    expect(document.documentElement.dataset.theme).toBe("light")
  })

  it("honors a controlled value over the context", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeSwitcher value="light" />
      </ThemeProvider>,
    )
    expect(screen.getByRole("button", { name: "Switch theme" }).textContent).toContain("light")
  })
})
