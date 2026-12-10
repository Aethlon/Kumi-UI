import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RichTooltip } from "./rich-tooltip"

afterEach(cleanup)

describe("RichTooltip", () => {
  it("renders a labelled icon trigger by default", () => {
    render(<RichTooltip title="Deploy" description="Ship the build." />)
    expect(screen.getByRole("button", { name: "More information" })).toBeTruthy()
  })

  it("renders title, description and dotmatrix meta when open", () => {
    render(
      <RichTooltip
        open
        title="Deploy pipeline"
        description="Build, test and publish in one pass."
        meta="run #A013F"
        triggerLabel="About deployments"
      >
        Deploy
      </RichTooltip>
    )
    expect(screen.getByText("Deploy pipeline")).toBeTruthy()
    expect(screen.getByText("Build, test and publish in one pass.")).toBeTruthy()
    expect(screen.getByText("run #A013F")).toBeTruthy()
    // An explicit triggerLabel becomes the accessible name, overriding the text.
    expect(screen.getByRole("button", { name: "About deployments" })).toBeTruthy()
  })

  it("applies the accent border variant to the panel", () => {
    const { container } = render(
      <RichTooltip open variant="accent" title="Accent" description="Branded edge." />
    )
    expect(
      container.querySelector('[data-slot="rich-tooltip"]') ??
        document.querySelector('[data-slot="rich-tooltip"]')
    ).toBeTruthy()
    expect(document.querySelector('[data-slot="rich-tooltip"]')?.className).toContain(
      "border-brand/45"
    )
  })

  it("opens on focus and reports the change", async () => {
    const onOpenChange = vi.fn()
    render(
      <RichTooltip
        title="Focus hint"
        description="Shown while focused."
        triggerLabel="Focus hint trigger"
        onOpenChange={onOpenChange}
      />
    )
    fireEvent.focus(screen.getByRole("button", { name: "Focus hint trigger" }))
    expect(await screen.findByText("Shown while focused.")).toBeTruthy()
    expect(onOpenChange.mock.calls[0]?.[0]).toBe(true)
    fireEvent.blur(screen.getByRole("button", { name: "Focus hint trigger" }))
    await waitFor(() => expect(screen.queryByText("Shown while focused.")).toBeNull())
  })

  it("opens on hover and closes on Escape", async () => {
    render(
      <RichTooltip
        delay={0}
        title="Hover hint"
        description="Shown while hovered."
        triggerLabel="Hover hint trigger"
      />
    )
    fireEvent.mouseEnter(screen.getByRole("button", { name: "Hover hint trigger" }))
    expect(await screen.findByText("Shown while hovered.")).toBeTruthy()

    fireEvent.keyDown(document.body, { key: "Escape" })
    await waitFor(() => expect(screen.queryByText("Shown while hovered.")).toBeNull())
  })

  it("describes its trigger with the mounted popup id", async () => {
    render(
      <RichTooltip
        title="Described hint"
        description="Description target."
        triggerLabel="Described trigger"
      />
    )
    const trigger = screen.getByRole("button", { name: "Described trigger" })
    expect(trigger.getAttribute("aria-describedby")).toBeNull()

    fireEvent.focus(trigger)
    const popup = (await screen.findByText("Description target.")).closest(
      '[role="tooltip"]'
    )
    expect(popup?.id).toBeTruthy()
    expect(trigger.getAttribute("aria-describedby")).toBe(popup?.id)
  })
})
