import { fireEvent, render, screen } from "@testing-library/react"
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

  it("dismisses itself and calls onDismiss / onOpenChange", () => {
    const onDismiss = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <AnnouncementBar title="Office closed Friday" onDismiss={onDismiss} onOpenChange={onOpenChange}>
        Support replies resume Monday.
      </AnnouncementBar>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }))
    expect(screen.queryByText("Support replies resume Monday.")).toBeNull()
    expect(onDismiss).toHaveBeenCalledTimes(1)
    expect(onOpenChange).toHaveBeenCalledWith(false)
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

  it("dismisses and restores in the example", () => {
    render(<Example />)
    expect(screen.getByText("Kumi 0.4 is here")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Dismiss announcement" }))
    expect(screen.queryByText("Kumi 0.4 is here")).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Restore announcement" }))
    expect(screen.getByText("Kumi 0.4 is here")).toBeTruthy()
  })
})
