import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { HintPopover } from "./hint-popover"

afterEach(cleanup)

describe("HintPopover", () => {
  it("renders the lightbulb trigger with its accessible name", () => {
    render(
      <HintPopover title="Keyboard first" description="Press ⌘K anywhere." />
    )
    expect(screen.getByRole("button", { name: "Show hint" })).toBeTruthy()
  })

  it("renders title and description when open", () => {
    render(
      <HintPopover
        open
        variant="tinted"
        title="Keyboard first"
        description="Press ⌘K anywhere to open the palette."
      />
    )
    expect(screen.getByText("Keyboard first")).toBeTruthy()
    expect(screen.getByText("Press ⌘K anywhere to open the palette.")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Dismiss hint" })).toBeTruthy()
    expect(document.querySelector('[data-slot="hint-popover"]')?.className).toContain(
      "border-brand/45"
    )
  })

  it("runs the footer action and closes when clicked", () => {
    const onAction = vi.fn()
    render(
      <HintPopover
        defaultOpen
        title="Try the palette"
        description="It stays one shortcut away."
        actionLabel="Open palette"
        onAction={onAction}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Open palette" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("It stays one shortcut away.")).toBeNull()
  })

  it("opens from the trigger and dismisses with the X button", async () => {
    render(
      <HintPopover
        title="Dismissible"
        description="Close me with the X."
        triggerLabel="Hint for palette"
        dismissLabel="Close hint"
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Hint for palette" }))
    expect(await screen.findByText("Close me with the X.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close hint" }))
    expect(screen.queryByText("Close me with the X.")).toBeNull()
  })

  it("closes on Escape and on outside press", async () => {
    render(<HintPopover title="Escape hint" description="Dismiss me." />)
    fireEvent.click(screen.getByRole("button", { name: "Show hint" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())

    fireEvent.click(screen.getByRole("button", { name: "Show hint" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()
    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())
  })
})
