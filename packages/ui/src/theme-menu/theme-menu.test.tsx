import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ThemeProvider } from "../theme"
import { ThemeMenu } from "./theme-menu"
import Example from "./examples/theme-menu"

const TRIGGER = "Open theme menu"

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("ThemeMenu", () => {
  it("renders the provider-backed example", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: TRIGGER }).length).toBeGreaterThan(0)
    expect(screen.getByText(/THEME \/ (DARK|LIGHT)/)).toBeTruthy()
  })

  it("falls back to internal state without a provider", () => {
    const onValueChange = vi.fn()
    render(<ThemeMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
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
    fireEvent.click(screen.getByRole("button", { name: TRIGGER }))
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
    expect(screen.getByRole("button", { name: TRIGGER }).textContent).toContain("Light")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<ThemeMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Light")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Dark")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Light")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Dark")
  })

  it("selects the highlighted theme with Enter", async () => {
    const onValueChange = vi.fn()
    render(<ThemeMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("light")
  })

  it("selects the highlighted theme with Space", async () => {
    const onValueChange = vi.fn()
    render(<ThemeMenu defaultValue="light" onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onValueChange).toHaveBeenCalledWith("dark")
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<ThemeMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<ThemeMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<ThemeMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "d" })
    expect(highlighted(menu)).toHaveTextContent("Dark")
  })

  it("drives menu motion from open/closed state and rotates the caret", async () => {
    render(<ThemeMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    expect(menu.className).toContain("data-open:s02-menu-in")
    expect(menu.className).toContain("data-closed:s02-menu-out")
    expect(menu.className).toContain("s02-list-in")
    expect(menu.className).toContain("origin-(--transform-origin)")
    expect(menu).toHaveAttribute("data-side")
    expect(menu.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(menu.className).toContain("overscroll-contain")
    expect(menu.className).toContain("min-h-11")
    expect(menu.className).toContain("active:bg-accent")
    expect(menu.className).toContain("max-h-(--available-height)")
    const caret = Array.from(trigger.querySelectorAll("svg")).at(-1)
    expect(caret?.getAttribute("class")).toContain("group-aria-expanded:rotate-180")
  })
})
