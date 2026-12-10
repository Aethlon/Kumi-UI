import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "./sheet"
import Example from "./examples/sheet"

const TITLE = "Relay inspector"

function openSheet() {
  const trigger = screen.getByRole("button", { name: "Open sheet" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

function pressOutside() {
  const backdrop = document.querySelector('[data-slot="sheet-overlay"]') as Element
  expect(backdrop).toBeTruthy()
  fireEvent.pointerDown(backdrop)
  fireEvent.mouseDown(backdrop)
  fireEvent.click(backdrop)
}

describe("sheet", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Open sheet" })).toBeTruthy()
  })

  it("opens with resolved aria references", async () => {
    render(<Example />)
    openSheet()
    const dialog = await screen.findByRole("dialog", { name: TITLE })

    for (const attr of ["aria-labelledby", "aria-describedby"]) {
      for (const id of dialog.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
        const target = document.querySelector(`#${id}`) ?? document.getElementById(id)
        expect(target, `${attr}=${id} resolves`).toBeTruthy()
      }
    }
  })

  it("moves focus inside and restores it to the trigger on Escape", async () => {
    render(<Example />)
    const trigger = openSheet()
    const dialog = await screen.findByRole("dialog", { name: TITLE })
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press against the backdrop", async () => {
    render(<Example />)
    openSheet()
    await screen.findByRole("dialog", { name: TITLE })

    pressOutside()
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("keeps its state change inside the sheet", async () => {
    render(<Example />)
    openSheet()
    await screen.findByRole("dialog", { name: TITLE })

    fireEvent.click(screen.getByRole("checkbox", { name: "Include archived relays" }))
    expect(screen.getByText("SCOPE / ALL RELAYS")).toBeTruthy()
  })

  it("carries mobile safe-area padding, internal scrolling and eased motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(
      <Sheet defaultOpen>
        <SheetContent side="bottom">
          <SheetTitle>Bottom sheet</SheetTitle>
          <SheetDescription>Mobile layout</SheetDescription>
          <div className="h-[200vh]">Tall content</div>
        </SheetContent>
      </Sheet>
    )

    const dialog = await screen.findByRole("dialog", { name: "Bottom sheet" })
    expect(dialog.className).toContain("data-[side=bottom]:pb-[max(1rem,env(safe-area-inset-bottom))]")
    expect(dialog.className).toContain("data-[side=bottom]:max-h-[92dvh]")
    expect(dialog.className).toContain("data-[side=bottom]:rounded-t-2xl")
    expect(dialog.className).toContain("max-w-full")
    expect(dialog.className).toContain("overflow-y-auto")
    expect(dialog.className).toContain("s02-sheet-in")
    expect(dialog.className).toContain("s02-sheet-out")
    expect(dialog.className).toContain("duration-[var(--duration-sheet-in)]")
    expect(document.querySelector('[data-slot="sheet-overlay"]')?.className).toContain("data-open:s02-overlay-in")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })

  it("locks page scroll while the sheet is open", async () => {
    render(
      <Sheet defaultOpen>
        <SheetContent side="bottom">
          <SheetTitle>Scroll lock</SheetTitle>
          <SheetDescription>Locks the page behind it</SheetDescription>
        </SheetContent>
      </Sheet>
    )

    await screen.findByRole("dialog", { name: "Scroll lock" })
    await waitFor(() =>
      expect(document.documentElement).toHaveAttribute("data-base-ui-scroll-locked")
    )
  })
})
