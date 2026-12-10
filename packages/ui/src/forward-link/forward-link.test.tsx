import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ForwardLink } from "./forward-link"

describe("ForwardLink", () => {
  it("renders an anchor with the default label when href is set", () => {
    render(<ForwardLink href="#/forward" />)
    const link = screen.getByRole("link", { name: /forward/i })
    expect(link).toHaveAttribute("href", "#/forward")
    expect(link).toHaveAttribute("data-slot", "forward-link")
  })

  it("renders a button and fires onClick without href", () => {
    const onClick = vi.fn()
    render(<ForwardLink onClick={onClick}>Continue</ForwardLink>)
    fireEvent.click(screen.getByRole("button", { name: /continue/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("marks disabled anchors with aria-disabled and removes the tab stop", () => {
    render(<ForwardLink href="#/forward" disabled />)
    const link = screen.getByRole("link", { name: /forward/i })
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).toHaveAttribute("tabindex", "-1")
  })

  it("disables the button form when disabled", () => {
    render(<ForwardLink disabled />)
    expect(screen.getByRole("button", { name: /forward/i })).toBeDisabled()
  })
})
