import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Button } from "../button/button"
import { TooltipCard } from "./tooltip-card"
import { tooltipCardVariants } from "./tooltip-card.variants"
import Example from "./examples/tooltip-card"

const ACTIONS = [
  { id: "open", label: "Open relay" },
  { id: "mute", label: "Mute", variant: "ghost" as const },
]

describe("TooltipCard", () => {
  it("opens rich content from a custom trigger and fires actions", () => {
    const onAction = vi.fn()
    render(
      <TooltipCard title="Relay 0420" meta="RELAY-0420 / ACTIVE" description="Primary relay" actions={ACTIONS} onAction={onAction}>
        <Button variant="outline" size="sm">
          Relay 0420
        </Button>
      </TooltipCard>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Relay 0420/ }))
    expect(screen.getByText("RELAY-0420 / ACTIVE")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open relay" }))
    expect(onAction).toHaveBeenCalledWith("open", expect.objectContaining({ label: "Open relay" }))
  })

  it("renders a fallback trigger with fallback label", () => {
    render(<TooltipCard title="More info" description="Details here" />)
    fireEvent.click(screen.getByRole("button", { name: "More info" }))
    expect(screen.getByText("Details here")).toBeTruthy()
  })

  it("keeps the card open when closeOnSelect is false", () => {
    const onAction = vi.fn()
    render(
      <TooltipCard title="Relay" actions={[{ id: "pin", label: "Pin", closeOnSelect: false }]} onAction={onAction}>
        <Button variant="outline" size="sm">
          Relay
        </Button>
      </TooltipCard>,
    )
    fireEvent.click(screen.getByRole("button", { name: /Relay/ }))
    fireEvent.click(screen.getByRole("button", { name: "Pin" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.getByRole("button", { name: "Pin" })).toBeTruthy()
  })

  it("supports the panel variant", () => {
    render(<TooltipCard title="Relay" variant="panel" />)
    expect(tooltipCardVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example readout follows action choice", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Relay 0420/ }))
    fireEvent.click(screen.getByRole("button", { name: "Mute" }))
    expect(screen.getByText("LAST ACTION / MUTE")).toBeTruthy()
  })

  it("labels the popup and closes on Escape and outside press", async () => {
    render(<TooltipCard title="Escape card" description="Dismiss me." />)

    fireEvent.click(screen.getByRole("button", { name: "Escape card" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()
    expect(
      document.querySelector('[data-slot="tooltip-card-content"]')?.getAttribute("aria-labelledby")
    ).toBeTruthy()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())

    fireEvent.click(screen.getByRole("button", { name: "Escape card" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()
    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())
  })
})
