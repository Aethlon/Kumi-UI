import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThemeProvider } from "../theme"
import { ThemeMenu } from "./theme-menu"
import Example from "./examples/theme-menu"

describe("ThemeMenu", () => {
  it("renders the provider-backed example", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: "Open theme menu" }).length).toBeGreaterThan(0)
    expect(screen.getByText(/THEME \/ (DARK|LIGHT)/)).toBeTruthy()
  })

  it("falls back to internal state without a provider", () => {
    const onValueChange = vi.fn()
    render(<ThemeMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Open theme menu" })
    expect(trigger.textContent).toContain("Dark")
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Light/ }))
    expect(onValueChange).toHaveBeenCalledWith("light")
    expect(trigger.textContent).toContain("Light")
  })

  it("drives the ThemeProvider context when present", () => {
    const onValueChange = vi.fn()
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeMenu onValueChange={onValueChange} />
      </ThemeProvider>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open theme menu" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Light/ }))
    expect(onValueChange).toHaveBeenCalledWith("light")
    expect(document.documentElement.dataset.theme).toBe("light")
  })

  it("honors a controlled value over the context", () => {
    render(
      <ThemeProvider defaultTheme="dark">
        <ThemeMenu value="light" />
      </ThemeProvider>,
    )
    expect(screen.getByRole("button", { name: "Open theme menu" }).textContent).toContain("Light")
  })
})
