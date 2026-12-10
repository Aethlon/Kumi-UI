import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import type { ComponentProps } from "react"
import { describe, expect, it } from "vitest"

import { DrawerTop } from "./drawer-top"
import Example from "./examples/drawer-top"

const TITLE = "Active alerts"

function renderTop({
  title = TITLE,
  meta = "ALERTS / 2 open",
  children,
  ...props
}: Partial<ComponentProps<typeof DrawerTop>> = {}) {
  render(
    <DrawerTop title={title} meta={meta} {...props}>
      {children ?? <p>REL-0420 / gap 12m</p>}
    </DrawerTop>
  )
  const trigger = screen.getByRole("button", { name: "Open panel" })
  trigger.focus()
  fireEvent.click(trigger)
  return trigger
}

describe("DrawerTop", () => {
  it("renders its canonical example", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "Open panel" })).toBeTruthy()
  })

  it("opens from its trigger, traps focus and restores it on Escape", async () => {
    const trigger = renderTop()
    const dialog = await screen.findByRole("dialog", { name: TITLE })
    expect(dialog.textContent).toContain("ALERTS / 2 open")
    await waitFor(() => expect(dialog.contains(document.activeElement)).toBe(true))

    fireEvent.keyDown(document.activeElement as Element, { key: "Escape", code: "Escape" })
    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
    await waitFor(() => expect(document.activeElement).toBe(trigger))
  })

  it("dismisses on outside press against the backdrop", async () => {
    renderTop()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)

    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("dismisses on outside press against the backdrop", async () => {
    renderTop()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]') as Element
    fireEvent.pointerDown(backdrop)
    fireEvent.mouseDown(backdrop)
    fireEvent.click(backdrop)

    await waitFor(() => expect(screen.queryByRole("dialog", { name: TITLE })).toBeNull())
  })

  it("keeps its state change inside the example", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open panel" }))
    await screen.findByRole("dialog", { name: TITLE })

    fireEvent.click(screen.getAllByRole("button", { name: "Ack" })[0])
    expect(screen.getByRole("button", { name: "Acked" })).toBeTruthy()
    expect(screen.getByRole("dialog", { name: TITLE }).textContent).toContain("ALERTS / 1 open")
  })

  it("runs shipped eased motion and stays safe under reduced motion", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    renderTop()
    await screen.findByRole("dialog", { name: TITLE })

    const backdrop = document.querySelector('[data-slot="drawer-overlay"]')
    expect(backdrop?.className).toContain("data-open:s02-overlay-in")
    expect(screen.getByRole("dialog", { name: TITLE }).className).toContain("duration-[var(--duration-sheet-in)]")
    expect(document.querySelector(".animate-bounce")).toBeNull()
  })
})
