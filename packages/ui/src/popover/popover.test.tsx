import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Button } from "../button/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "./popover"
import Example from "./examples/popover"

function Harness() {
  return (
    <div>
      <Popover>
        <PopoverTrigger render={<Button variant="outline" />}>
          Open popover
        </PopoverTrigger>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Coordinate buffer</PopoverTitle>
            <PopoverDescription>Copy grid coordinates.</PopoverDescription>
          </PopoverHeader>
          <p>37.42 / -122.08</p>
        </PopoverContent>
      </Popover>
      <button type="button">Outside target</button>
    </div>
  )
}

describe("popover", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("opens labelled by its title, exposing aria-expanded on the trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "Open popover" })
    expect(trigger.getAttribute("aria-haspopup")).toBe("dialog")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")

    fireEvent.click(trigger)

    const dialog = await screen.findByRole("dialog", { name: "Coordinate buffer" })
    expect(dialog.textContent).toContain("37.42 / -122.08")
    expect(trigger.getAttribute("aria-expanded")).toBe("true")
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "Open popover" })
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Coordinate buffer" })
    await waitFor(() => {
      expect(document.activeElement).not.toBe(trigger)
    })

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Coordinate buffer" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "Open popover" })
    fireEvent.click(trigger)
    await screen.findByRole("dialog", { name: "Coordinate buffer" })
    // Focus settling proves Base UI's dismiss listeners are attached.
    await waitFor(() => {
      expect(document.activeElement).not.toBe(trigger)
    })

    // Non-modal popovers dismiss on a completed outside press ("intentional"),
    // so a click on an outside target is the realistic gesture.
    fireEvent.click(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Coordinate buffer" })).toBeNull()
    })
  })

  it("traps focus while modal and restores it to the trigger on close", async () => {
    render(
      <Popover modal>
        <PopoverTrigger render={<Button variant="outline" />}>
          Modal popover
        </PopoverTrigger>
        <PopoverContent>
          <PopoverTitle>Modal buffer</PopoverTitle>
          <input aria-label="Coordinates" />
          <PopoverClose render={<Button variant="outline" />}>Done</PopoverClose>
        </PopoverContent>
      </Popover>
    )
    const trigger = screen.getByRole("button", { name: "Modal popover" })
    fireEvent.click(trigger)
    const dialog = await screen.findByRole("dialog", { name: "Modal buffer" })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Tab" })
    await waitFor(() => {
      expect(dialog.contains(document.activeElement)).toBe(true)
    })

    fireEvent.click(screen.getByRole("button", { name: "Done" }))
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Modal buffer" })).toBeNull()
    })
    await waitFor(() => {
      expect(document.activeElement).toBe(trigger)
    })
  })

  it("keeps eased-tween motion classes and stays usable under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.click(screen.getByRole("button", { name: "Open popover" }))

    const dialog = await screen.findByRole("dialog", { name: "Coordinate buffer" })
    expect(dialog.className).toContain("s02-menu-in")
    expect(dialog.className).toContain("s02-menu-out")
    expect(dialog.className).toContain("motion-reduce:animate-none")
    expect(dialog.className).toContain("max-h-[var(--available-height)]")
    expect(dialog.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(dialog.className).toContain("overscroll-contain")
    expect(dialog.className).toContain("origin-(--transform-origin)")
    expect(dialog.className).toContain("max-sm:pb-[max(1rem,env(safe-area-inset-bottom))]")

    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByRole("dialog", { name: "Coordinate buffer" })).toBeNull()
    })
  })
})
