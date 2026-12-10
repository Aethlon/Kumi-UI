import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ReleaseCard } from "./release-card"
import { ReleaseCardExample } from "./examples/release-card"
import { releaseCardVariants } from "./release-card.variants"

afterEach(() => {
  cleanup()
})

describe("ReleaseCard", () => {
  it("renders the version in dotmatrix with channel and status badges", () => {
    const { container } = render(
      <ReleaseCard
        title="Kumi UI"
        version="v2.4.1"
        channel="stable"
        status="latest"
        releasedAt="Dec 10, 2026"
        highlights={["Faster registry builds", "New agent ops cards"]}
        notesHref="/releases/v2.4.1"
      />,
    )
    expect(container.querySelector('[data-slot="release-card"]')).toBeTruthy()
    expect(container.querySelector('[data-channel="stable"]')).toBeTruthy()
    expect(container.querySelector('[data-status="latest"]')).toBeTruthy()
    expect(screen.getByText("Kumi UI")).toBeTruthy()
    expect(screen.getByText("v2.4.1")).toBeTruthy()
    expect(screen.getByText(/Dec 10, 2026/)).toBeTruthy()
    expect(screen.getByText("Stable")).toBeTruthy()
    expect(screen.getByText("Latest")).toBeTruthy()
    expect(screen.getByText("Faster registry builds")).toBeTruthy()
    expect(screen.getByText("New agent ops cards")).toBeTruthy()
  })

  it("links to the release notes", () => {
    render(<ReleaseCard version="v2.5.0-beta.1" channel="beta" status="draft" notesHref="/releases/beta" />)
    const link = screen.getByRole("link", { name: /Release notes/ })
    expect(link.getAttribute("href")).toBe("/releases/beta")
    expect(link.className).toContain("max-sm:min-h-11")
    expect(screen.getByText("Beta")).toBeTruthy()
    expect(screen.getByText("Draft")).toBeTruthy()
  })

  it("omits highlights and notes when not provided", () => {
    render(<ReleaseCard version="v1.0.0" />)
    expect(screen.queryByRole("link")).toBeNull()
    expect(screen.queryByText(/Release notes/)).toBeNull()
  })

  it("staggers highlights and re-enters the version on change", () => {
    const { container, rerender } = render(
      <ReleaseCard version="v1.0.0" highlights={["One", "Two", "Three"]} />,
    )
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    expect(container.querySelector(".font-dotmatrix.text-sm")?.className).toContain(
      "[animation:s02-item-in_240ms_var(--ease-snappy)_both]",
    )
    rerender(<ReleaseCard version="v1.1.0" highlights={["One"]} />)
    expect(screen.getByText("v1.1.0")).toBeTruthy()
  })

  it("supports the quiet variant", () => {
    expect(releaseCardVariants({ variant: "quiet" })).toContain("text-foreground")
  })

  it("toggles status from the interactive example", () => {
    render(<ReleaseCardExample />)
    expect(screen.getByText("Latest")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark outdated" }))
    expect(screen.getByText("Outdated")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mark latest" }))
    expect(screen.getByText("Latest")).toBeTruthy()
  })
})
