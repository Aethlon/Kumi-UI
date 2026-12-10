import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/drawer"

const TITLE = "Relay inspector"

function openDrawer() {
  const trigger = screen.getByRole("button", { name: "Open drawer" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

describe("drawer", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Open drawer" })).toBeTruthy()
  })

  it("keeps aria references resolvable", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open drawer" }))
    const dialog = await screen.findByRole("dialog", { name: TITLE })

    const attrs = ["aria-labelledby", "aria-describedby"]
    for (const attr of attrs) {
      for (const id of dialog.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
        const target = document.querySelector(`#${id}`) ?? document.getElementById(id)
        expect(target, `${attr}=${id} resolves`).toBeTruthy()
      }
    }
  })

  it("opens, moves focus inside, and restores it to the trigger on Escape", async () => {
    render(<Example />)
    const trigger = openDrawer()
    const dialog = await screen.findByRole("dialog", { name: TITLE })

    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press against the backdrop", async () => {
    render(<Example />)
    openDrawer()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]') as Element
    expect(backdrop).toBeTruthy()
    fireEvent.pointerDown(backdrop)
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)

    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("keeps interaction state inside the drawer", async () => {
    render(<Example />)
    openDrawer()
    await screen.findByRole("dialog", { name: TITLE })

    fireEvent.click(screen.getByRole("checkbox", { name: "Pause reporting" }))
    expect(screen.getByText("STATE / PAUSED")).toBeTruthy()
  })

  it("runs shipped eased motion and stays safe under reduced motion", async () => {
    // tests/setup.ts reports prefers-reduced-motion: reduce, so this asserts
    // the reduced-motion path: the animation utilities are present but the
    // global guard collapses them, and the overlay still opens and closes.
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)

    render(<Example />)
    openDrawer()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]')
    expect(backdrop?.className).toContain("data-open:s02-overlay-in")
    expect(backdrop?.className).toContain("data-closed:s02-overlay-out")
    expect(screen.getByRole("dialog", { name: TITLE }).className).toContain("duration-[var(--duration-sheet-in)]")
    expect(document.querySelector(".animate-bounce")).toBeNull()

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })
})
