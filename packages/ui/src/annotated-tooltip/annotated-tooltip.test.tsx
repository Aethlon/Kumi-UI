import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AnnotatedTooltip } from "./annotated-tooltip"
import Example from "./examples/annotated-tooltip"

afterEach(cleanup)

describe("AnnotatedTooltip", () => {
  it("renders a labelled dot trigger", () => {
    render(<AnnotatedTooltip title="Search" description="Find runs by name." />)
    expect(screen.getByRole("button", { name: "Show annotation" })).toBeTruthy()
  })

  it("renders the callout with annotation chip and meta when open", () => {
    render(
      <AnnotatedTooltip
        open
        annotation="01"
        title="Run search"
        description="Filter the lane by status or agent."
        meta="cmd+k"
        triggerLabel="About run search"
      />
    )
    expect(screen.getByText("01")).toBeTruthy()
    expect(screen.getByText("Run search")).toBeTruthy()
    expect(screen.getByText("Filter the lane by status or agent.")).toBeTruthy()
    expect(screen.getByText("cmd+k")).toBeTruthy()
    expect(screen.getByRole("button", { name: "About run search" })).toBeTruthy()
  })

  it("applies the accent edge to the callout panel", () => {
    render(
      <AnnotatedTooltip open variant="accent" title="Accent" description="Cyan edge." />
    )
    expect(document.querySelector('[data-slot="annotated-tooltip"]')?.className).toContain(
      "border-rx-cyan/45"
    )
  })

  it("opens on focus and reports the change", async () => {
    const onOpenChange = vi.fn()
    render(
      <AnnotatedTooltip
        title="Focus note"
        description="Revealed by keyboard focus."
        triggerLabel="Focus annotation"
        onOpenChange={onOpenChange}
      />
    )
    fireEvent.focus(screen.getByRole("button", { name: "Focus annotation" }))
    expect(await screen.findByText("Revealed by keyboard focus.")).toBeTruthy()
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
  })

  it("opens on hover, describes its trigger and closes on Escape", async () => {
    render(
      <AnnotatedTooltip
        delay={0}
        title="Hover note"
        description="Revealed by hover."
        triggerLabel="Hover annotation"
      />
    )
    const trigger = screen.getByRole("button", { name: "Hover annotation" })
    fireEvent.mouseEnter(trigger)
    const popup = (await screen.findByText("Revealed by hover.")).closest('[role="tooltip"]')
    expect(popup?.id).toBeTruthy()
    expect(trigger.getAttribute("aria-describedby")).toBe(popup?.id)

    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Revealed by hover.")).toBeNull())
  })

  it("pins a note from the example and unpins it with Escape", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Pin note 04" }))
    expect(screen.getByText("Pinned note")).toBeTruthy()

    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Pinned note")).toBeNull())
  })
})
