import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DensityMenu } from "./density-menu"
import { densityMenuVariants } from "./density-menu.variants"
import Example from "./examples/density-menu"

const TRIGGER = /Density/

function pressOpen(trigger: HTMLElement) {
  trigger.focus()
  fireEvent.keyDown(trigger, { key: "ArrowDown" })
  return screen.findByRole("menu")
}

function highlighted(menu: HTMLElement) {
  return menu.querySelector<HTMLElement>("[data-highlighted]")
}

describe("DensityMenu", () => {
  it("reports the chosen density and updates the trigger (uncontrolled)", () => {
    const onValueChange = vi.fn()
    render(<DensityMenu onValueChange={onValueChange} />)
    const trigger = screen.getByRole("button", { name: "Density Comfortable" })
    fireEvent.click(trigger)
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Compact/ }))
    expect(onValueChange).toHaveBeenCalledWith("compact", expect.objectContaining({ label: "Compact" }))
    expect(trigger.textContent).toContain("Compact")
  })

  it("honors a controlled value", () => {
    render(<DensityMenu value="spacious" variant="quiet" />)
    expect(densityMenuVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(screen.getByRole("button", { name: "Density Spacious" }).textContent).toContain("Spacious")
  })

  it("exposes trigger aria state and moves the highlight with Arrow/Home/End", async () => {
    render(<DensityMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    expect(trigger).toHaveAttribute("aria-haspopup", "menu")
    expect(trigger).toHaveAttribute("aria-expanded", "false")

    const menu = await pressOpen(trigger)
    expect(trigger).toHaveAttribute("aria-expanded", "true")
    expect(highlighted(menu)).toHaveTextContent("Comfortable")
    expect(menu.querySelector("[data-active]")).toBeNull()

    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    expect(highlighted(menu)).toHaveTextContent("Compact")
    fireEvent.keyDown(highlighted(menu)!, { key: "End" })
    expect(highlighted(menu)).toHaveTextContent("Spacious")
    fireEvent.keyDown(highlighted(menu)!, { key: "Home" })
    expect(highlighted(menu)).toHaveTextContent("Comfortable")
  })

  it("selects the highlighted density with Enter", async () => {
    const onValueChange = vi.fn()
    render(<DensityMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "ArrowDown" })
    fireEvent.keyDown(highlighted(menu)!, { key: "Enter" })
    expect(onValueChange).toHaveBeenCalledWith("compact", expect.objectContaining({ label: "Compact" }))
    expect(screen.getByRole("menuitemradio", { name: /Compact/ })).toHaveAttribute("aria-checked", "true")
  })

  it("selects the highlighted density with Space", async () => {
    const onValueChange = vi.fn()
    render(<DensityMenu onValueChange={onValueChange} />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: " " })
    expect(onValueChange).toHaveBeenCalledWith("comfortable", expect.objectContaining({ label: "Comfortable" }))
  })

  it("closes on Escape and returns focus to the trigger", async () => {
    render(<DensityMenu />)
    const trigger = screen.getByRole("button", { name: TRIGGER })
    const menu = await pressOpen(trigger)
    fireEvent.keyDown(highlighted(menu)!, { key: "Escape" })
    expect(screen.queryByRole("menu")).toBeNull()
    await waitFor(() => expect(document.activeElement).toBe(trigger))
    const reopened = await pressOpen(trigger)
    expect(highlighted(reopened)).toBeTruthy()
  })

  it("closes on outside press", async () => {
    render(<DensityMenu />)
    await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.pointerDown(document.body)
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull())
  })

  it("supports typeahead", async () => {
    render(<DensityMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
    fireEvent.keyDown(highlighted(menu)!, { key: "s" })
    expect(highlighted(menu)).toHaveTextContent("Spacious")
  })

  it("drives menu motion from open/closed state and caps width", async () => {
    render(<DensityMenu />)
    const menu = await pressOpen(screen.getByRole("button", { name: TRIGGER }))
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
  })

  it("example readout follows selection", () => {
    render(<Example />)
    expect(screen.getByText("DENSITY / COMFORTABLE")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Density Comfortable" }))
    fireEvent.click(screen.getByRole("menuitemradio", { name: /Spacious/ }))
    expect(screen.getByText("DENSITY / SPACIOUS")).toBeTruthy()
  })
})
