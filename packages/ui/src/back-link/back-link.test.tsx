import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BackLink } from "./back-link"

describe("BackLink", () => {
  it("renders an anchor with the default label when href is set", () => {
    render(<BackLink href="#/previous" />)
    const link = screen.getByRole("link", { name: /back/i })
    expect(link).toHaveAttribute("href", "#/previous")
    expect(link).toHaveAttribute("data-slot", "back-link")
  })

  it("renders a button and fires onClick without href", () => {
    const onClick = vi.fn()
    render(<BackLink onClick={onClick}>All relays</BackLink>)
    fireEvent.click(screen.getByRole("button", { name: /all relays/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("marks disabled anchors with aria-disabled and removes the tab stop", () => {
    render(<BackLink href="#/previous" disabled />)
    const link = screen.getByRole("link", { name: /back/i })
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).toHaveAttribute("tabindex", "-1")
  })

  it("carries a focus ring, underline and 44px coarse target on both forms", () => {
    const { rerender } = render(<BackLink href="#/previous" />)
    const link = screen.getByRole("link", { name: /back/i })
    expect(link.className).toContain("focus-visible:ring-3")
    expect(link.className).toContain("hover:underline")
    expect(link.className).toContain("pointer-coarse:min-h-11")
    expect(link.className).toContain("duration-200")

    rerender(<BackLink>All relays</BackLink>)
    const button = screen.getByRole("button", { name: /all relays/i })
    expect(button.className).toContain("pointer-coarse:min-h-11")
    expect(button.className).toContain("focus-visible:ring-3")
  })

  it("disables the button form when disabled", () => {
    render(<BackLink disabled />)
    expect(screen.getByRole("button", { name: /back/i })).toBeDisabled()
  })
})
