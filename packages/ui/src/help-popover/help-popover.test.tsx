import { cleanup, fireEvent, render, screen } from "@testing-library/react"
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
})
