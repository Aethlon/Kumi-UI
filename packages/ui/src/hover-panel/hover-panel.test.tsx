import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HoverPanel } from "./hover-panel"
import { hoverPanelVariants } from "./hover-panel.variants"
import Example from "./examples/hover-panel"

function Harness() {
  return (
    <div>
      <HoverPanel triggerLabel="@maya" title="Maya Chen" description="Relay operator">
        <p>Preview body</p>
      </HoverPanel>
      <button type="button">Outside target</button>
    </div>
  )
}

describe("HoverPanel", () => {
  it("renders trigger and preview content when open by default", () => {
    const onAction = vi.fn()
    render(
      <HoverPanel defaultOpen triggerLabel="@maya" title="Maya Chen" description="Relay operator" actionLabel="Follow" onAction={onAction} meta={[{ label: "Role", value: "OPERATOR" }]}>
        <p>Preview body</p>
      </HoverPanel>,
    )
    expect(screen.getByRole("button", { name: "@maya" })).toBeTruthy()
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    expect(screen.getByText("OPERATOR")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Follow" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("panel variant carries the hairline chrome", () => {
    expect(hoverPanelVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example renders its hover trigger", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "@maya" })).toBeTruthy()
    expect(screen.getByText("LAST ACTION / NONE")).toBeTruthy()
  })

  it("closes on Escape", async () => {
    render(<HoverPanel defaultOpen triggerLabel="@maya" title="Maya Chen">Body</HoverPanel>)
    expect(screen.getByText("Maya Chen")).toBeTruthy()
    fireEvent.keyDown(document, { key: "Escape", code: "Escape" })
    await waitFor(() => {
      expect(screen.queryByText("Maya Chen")).toBeNull()
    })
  })

  it("closes on outside press", async () => {
    render(<Harness />)
    fireEvent.focus(screen.getByRole("button", { name: "@maya" }))
    await screen.findByText("Maya Chen")

    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside target" }))

    await waitFor(() => {
      expect(screen.queryByText("Maya Chen")).toBeNull()
    })
  })

  it("does not steal focus from its trigger", async () => {
    render(<Harness />)
    const trigger = screen.getByRole("button", { name: "@maya" })
    trigger.focus()
    fireEvent.focus(trigger)
    await screen.findByText("Maya Chen")
    expect(document.activeElement).toBe(trigger)
  })

  it("keeps staged menu motion, reduced-motion safe", async () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<Harness />)
    fireEvent.focus(screen.getByRole("button", { name: "@maya" }))

    const content = (await screen.findByText("Maya Chen")).closest("[data-slot='hover-card-content']")
    expect(content?.className).toContain("[animation-name:s02-menu-in]")
    expect(content?.className).toContain("[animation-name:s02-menu-out]")
    expect(content?.className).toContain("motion-reduce:animate-none")
    expect(content?.className).toContain("origin-(--transform-origin)")
    expect(content?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(content?.className).toContain("overscroll-contain")
  })
})
