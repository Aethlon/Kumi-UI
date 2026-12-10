import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { SkipLink } from "./skip-link"
import { skipLinkVariants } from "./skip-link.variants"
import Example from "./examples/skip-link"

afterEach(cleanup)

describe("SkipLink", () => {
  it("renders a link to main content by default", () => {
    render(<SkipLink />)
    const link = screen.getByRole("link", { name: /skip to main content/i })
    expect(link.getAttribute("href")).toBe("#main-content")
    expect(link.getAttribute("data-slot")).toBe("skip-link")
  })

  it("moves focus to the target on click", () => {
    render(
      <>
        <SkipLink href="#content">Skip</SkipLink>
        <main id="content">Main content</main>
      </>,
    )
    fireEvent.click(screen.getByRole("link", { name: "Skip" }))
    const main = document.getElementById("content")!
    expect(document.activeElement).toBe(main)
    expect(main.tabIndex).toBe(-1)
  })

  it("still calls a consumer onClick and honours custom labels", () => {
    const onClick = vi.fn()
    render(
      <SkipLink href="#main" onClick={onClick}>
        Jump to results
      </SkipLink>,
    )
    fireEvent.click(screen.getByRole("link", { name: "Jump to results" }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("variants expose the hidden-until-focus treatment", () => {
    const classes = skipLinkVariants({ variant: "quiet", size: "sm" })
    expect(classes).toContain("[clip-path:inset(50%)]")
    expect(classes).toContain("focus:[clip-path:none]")
    expect(classes).toContain("text-muted-foreground")
    expect(classes).toContain("text-xs")
  })

  it("keeps press feedback and a coarse-pointer touch target on the variants", () => {
    const classes = skipLinkVariants({ variant: "default" })
    expect(classes).toContain("active:bg-accent/80")
    expect(classes).toContain("pointer-coarse:focus:min-h-11")
    expect(classes).toContain("focus:motion-safe:s02-overlay-in")
  })

  it("hands its living example over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Quiet" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
