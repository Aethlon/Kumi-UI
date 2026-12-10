import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { InfoPopover } from "./info-popover"

afterEach(cleanup)

describe("InfoPopover", () => {
  it("renders the info trigger with its accessible name", () => {
    render(<InfoPopover title="About this lane" description="What runs here." />)
    expect(screen.getByRole("button", { name: "More information" })).toBeTruthy()
  })

  it("renders title, description and dotmatrix meta when open", () => {
    render(
      <InfoPopover
        open
        variant="tinted"
        title="About this lane"
        description="Every run in this lane streams live telemetry."
        meta="v2.4 · updated 08:42"
      />
    )
    expect(screen.getByText("About this lane")).toBeTruthy()
    expect(
      screen.getByText("Every run in this lane streams live telemetry.")
    ).toBeTruthy()
    expect(screen.getByText("v2.4 · updated 08:42")).toBeTruthy()
    expect(document.querySelector('[data-slot="info-popover"]')?.className).toContain(
      "border-rx-cyan/45"
    )
  })

  it("runs the footer action and closes when clicked", () => {
    const onAction = vi.fn()
    render(
      <InfoPopover
        defaultOpen
        title="Lane details"
        description="Full spec lives in the docs."
        actionLabel="Read spec"
        onAction={onAction}
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Read spec" }))
    expect(onAction).toHaveBeenCalledTimes(1)
    expect(screen.queryByText("Full spec lives in the docs.")).toBeNull()
  })

  it("opens from the trigger and dismisses with the X button", async () => {
    render(
      <InfoPopover
        title="Dismissible"
        description="Close this panel with the X."
        triggerLabel="Lane information"
        dismissLabel="Close information"
      />
    )
    fireEvent.click(screen.getByRole("button", { name: "Lane information" }))
    expect(await screen.findByText("Close this panel with the X.")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Close information" }))
    expect(screen.queryByText("Close this panel with the X.")).toBeNull()
  })

  it("closes on Escape and on outside press", async () => {
    render(<InfoPopover title="Escape info" description="Dismiss me." />)
    fireEvent.click(screen.getByRole("button", { name: "More information" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())

    fireEvent.click(screen.getByRole("button", { name: "More information" }))
    expect(await screen.findByText("Dismiss me.")).toBeTruthy()
    fireEvent.pointerDown(document.body)
    fireEvent.click(document.body)
    await waitFor(() => expect(screen.queryByText("Dismiss me.")).toBeNull())
  })
})
