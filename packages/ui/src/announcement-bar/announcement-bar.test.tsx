import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { AnnouncementBar } from "./announcement-bar"
import Example from "./examples/announcement-bar"

describe("AnnouncementBar", () => {
  it("renders the megaphone glyph, badge, copy and link", () => {
    const onLinkPress = vi.fn()
    const { container } = render(
      <AnnouncementBar
        variant="brand"
        badgeLabel="NEW"
        title="Kumi 0.4 is here"
        linkLabel="See what's new"
        linkHref="#whats-new"
        onLinkPress={onLinkPress}
      >
        Streaming answers, in one release.
      </AnnouncementBar>,
    )
    expect(container.querySelector('[data-slot="announcement-bar"]')?.getAttribute("data-variant")).toBe("brand")
    expect(container.querySelector('[data-slot="announcement-bar-icon"]')).toBeTruthy()
    expect(screen.getByText("NEW")).toBeTruthy()
    expect(screen.getByText("Kumi 0.4 is here")).toBeTruthy()

    const link = screen.getByRole("link", { name: /See what's new/ })
    expect(link.getAttribute("href")).toBe("#whats-new")
    fireEvent.click(link)
    expect(onLinkPress).toHaveBeenCalledTimes(1)
  })

  it("dismisses itself and calls onDismiss / onOpenChange", async () => {
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <AnnouncementBar title="Office closed Friday" onDismiss={onDismiss} onOpenChange={onOpenChange}>
        Support replies resume Monday.
      </AnnouncementBar>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }))
    // Exit is staged: the strip stays mounted with data-closed until its tween ends.
    const exiting = document.querySelector('[data-slot="announcement-bar"]')
    expect(exiting?.hasAttribute("data-closed")).toBe(true)
    expect(exiting?.className).toContain("s02-pop-out")
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
    await waitFor(() => expect(screen.queryByText("Support replies resume Monday.")).toBeNull())
  })

  it("hides the dismiss button when dismissible=false and honours open=false", () => {
    render(
      <AnnouncementBar dismissible={false} title="Pinned">
        No close here.
      </AnnouncementBar>,
    )
    expect(screen.queryByRole("button", { name: "Dismiss announcement" })).toBeNull()

    const { container } = render(<AnnouncementBar open={false}>Never shown.</AnnouncementBar>)
    expect(container.querySelector('[data-slot="announcement-bar"]')).toBeNull()
  })

  it("suppresses the glyph with icon=null", () => {
    const { container } = render(
      <AnnouncementBar icon={null} title="Quiet">
        No glyph here.
      </AnnouncementBar>,
    )
    expect(container.querySelector('[data-slot="announcement-bar-icon"]')).toBeNull()
  })

  it("dismisses and restores in the example", async () => {
    render(<Example />)
    expect(screen.getByText("Kumi 0.4 is here")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }))
    await waitFor(() => expect(screen.queryByText("Kumi 0.4 is here")).toBeNull())
    fireEvent.click(screen.getByRole("button", { name: "Restore announcement" }))
    expect(screen.getByText("Kumi 0.4 is here")).toBeTruthy()
  })

  it("announces through a polite live region", () => {
    render(<AnnouncementBar title="Maintenance tonight">Search pauses at 02:00.</AnnouncementBar>)
    const region = document.querySelector('[data-slot="announcement-bar"]')
    expect(region?.getAttribute("aria-live")).toBe("polite")
    expect(region?.getAttribute("aria-atomic")).toBe("true")
    expect(region?.className).toContain("w-full")
    expect(screen.getByRole("button", { name: "Dismiss announcement" }).className).toContain(
      "max-sm:size-11"
    )
  })
})
