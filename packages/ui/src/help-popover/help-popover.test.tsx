import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HelpPopover } from "./help-popover"

afterEach(cleanup)

const LINKS = [
  { label: "Keyboard shortcuts", onSelect: vi.fn() },
  { label: "Run lifecycle guide" },
]

describe("HelpPopover", () => {
  it("renders the question trigger with its accessible name", () => {
    render(<HelpPopover title="Need a hand?" description="Guides live here." />)
    expect(screen.getByRole("button", { name: "Get help" })).toBeTruthy()
  })

  it("renders title, description and quick links when open", () => {
    render(
      <HelpPopover
        open
        variant="tinted"
        title="Need a hand?"
        description="Start with the nearest guide."
        links={LINKS}
      />
    )
    expect(screen.getByText("Need a hand?")).toBeTruthy()
    expect(screen.getByText("Keyboard shortcuts")).toBeTruthy()
    expect(screen.getByText("Run lifecycle guide")).toBeTruthy()
    expect(document.querySelector('[data-slot="help-popover"]')?.className).toContain(
      "border-rx-sky/45"
    )
  })

  it("runs a link selection and closes", () => {
    const onSelect = vi.fn()
    render(
      <HelpPopover
        defaultOpen
        title="Guides"
        links={[{ label: "Shortcut list", onSelect }]}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Shortcut list" }))
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Shortcut list")).toBeNull()
  })

  it("opens from the trigger and runs the footer action", async () => {
    const onAction = vi.fn()
    render(
      <HelpPopover
        title="Still stuck?"
        description="Talk to the support lane."
        actionLabel="Contact support"
        onAction={onAction}
        triggerLabel="Help for runs"
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Help for runs" }))
    fireEvent.click(await screen.findByRole("button", { name: "Contact support" }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it("labels the popup with its title and description", () => {
    render(<HelpPopover defaultOpen title="Labelled help" description="Described help" />)
    const popup = document.querySelector('[data-slot="help-popover"]')
    expect(popup?.getAttribute("aria-labelledby")).toBeTruthy()
    expect(popup?.getAttribute("aria-describedby")).toBeTruthy()
    // 390px contract: capped width and a scrollable body inside the viewport.
    expect(popup?.className).toContain("max-w-[calc(100vw-1.5rem)]")
    expect(popup?.className).toContain("max-h-[min(28rem,calc(100dvh-1.5rem))]")
    expect(screen.getByRole("button", { name: "Dismiss help" }).className).toContain(
      "max-sm:size-11"
    )
  })

  it("closes on Escape and restores focus to the trigger", async () => {
    render(<HelpPopover title="Escape help" description="Closes on escape." />)
    const trigger = screen.getByRole("button", { name: "Get help" })
    trigger.focus()
    fireEvent.click(trigger)
    expect(await screen.findByText("Escape help")).toBeTruthy()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Escape help")).toBeNull())
    expect(document.activeElement).toBe(trigger)
  })

  it("closes on outside press", async () => {
    render(<HelpPopover defaultOpen title="Outside help" description="Press elsewhere." />)
    expect(screen.getByText("Outside help")).toBeTruthy()

    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    await waitFor(() => expect(screen.queryByText("Outside help")).toBeNull())
  })
})
