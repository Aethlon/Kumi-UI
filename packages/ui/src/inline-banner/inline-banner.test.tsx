import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { InlineBanner } from "./inline-banner"
import Example from "./examples/inline-banner"

describe("InlineBanner", () => {
  it("renders badge, title and body inside the flow", () => {
    const { container } = render(
      <InlineBanner variant="warning" badgeLabel="CHECK" title="Two fields need attention">
        Billing email is missing.
      </InlineBanner>,
    )
    expect(container.querySelector('[data-slot="inline-banner"]')?.getAttribute("data-variant")).toBe("warning")
    expect(container.querySelector('[data-slot="inline-banner-icon"]')).toBeTruthy()
    expect(screen.getByText("CHECK")).toBeTruthy()
    expect(screen.getByText("Two fields need attention")).toBeTruthy()
    expect(screen.getByText("Billing email is missing.")).toBeTruthy()
    // Non-dismissible by default: no close button until opted in.
    expect(screen.queryByRole("button", { name: "Dismiss inline banner" })).toBeNull()
  })

  it("fires the built-in action and dismisses when dismissible", async () => {
    const onAction = vi.fn()
    const onDismiss = vi.fn()
    render(
      <InlineBanner title="Draft saved" dismissible actionLabel="Share" onAction={onAction} onDismiss={onDismiss}>
        Body copy here.
      </InlineBanner>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Share" }))
    expect(onAction).toHaveBeenCalledTimes(1)

    const dismiss = screen.getByRole("button", { name: "Dismiss inline banner" })
    expect(dismiss.className).toContain("max-sm:size-11")
    fireEvent.click(dismiss)
    // Exit is staged: the banner stays mounted with data-closed until its tween ends.
    expect(
      document.querySelector('[data-slot="inline-banner"]')?.hasAttribute("data-closed")
    ).toBe(true)
    expect(onDismiss).toHaveBeenCalledTimes(1)
    await waitFor(() => expect(screen.queryByText("Body copy here.")).toBeNull())
  })

  it("honours controlled open=false and icon=null", () => {
    const { container: hidden } = render(<InlineBanner open={false}>Never shown.</InlineBanner>)
    expect(hidden.querySelector('[data-slot="inline-banner"]')).toBeNull()

    const { container } = render(
      <InlineBanner variant="success" icon={null}>
        No glyph here.
      </InlineBanner>,
    )
    expect(container.querySelector('[data-slot="inline-banner-icon"]')).toBeNull()
  })

  it("dismisses and restores in the example", async () => {
    render(<Example />)
    expect(screen.getByText("Two fields need attention")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss inline banner" }))
    await waitFor(() => expect(screen.queryByText("Two fields need attention")).toBeNull())
    fireEvent.click(screen.getByRole("button", { name: "Restore banner" }))
    expect(screen.getByText("Two fields need attention")).toBeTruthy()
  })
})
