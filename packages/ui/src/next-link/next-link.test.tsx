import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NextLink } from "./next-link"

describe("NextLink", () => {
  it("renders meta, label and description inside an anchor", () => {
    render(
      <NextLink href="#/telemetry" meta="NEXT - ARTICLE 02" description="Streaming values.">
        Telemetry deep dive
      </NextLink>,
    )
    const link = screen.getByRole("link", { name: /telemetry deep dive/i })
    expect(link).toHaveAttribute("href", "#/telemetry")
    expect(screen.getByText("NEXT - ARTICLE 02")).toBeTruthy()
    expect(screen.getByText("Streaming values.")).toBeTruthy()
  })

  it("nudges the chevron on keyboard focus as well as hover", () => {
    const { container } = render(<NextLink href="#/x">Continue</NextLink>)
    const chevron = container.querySelector('[data-slot="next-link"] > span:last-child')
    expect(chevron?.className).toContain("group-hover:translate-x-0.5")
    expect(chevron?.className).toContain("group-focus-visible:translate-x-0.5")
    expect(container.querySelector('[data-slot="next-link"]')?.className).toContain("active:bg-accent")
  })

  it("renders a button without href and fires onClick", () => {
    const onClick = vi.fn()
    render(<NextLink onClick={onClick}>Continue setup</NextLink>)
    fireEvent.click(screen.getByRole("button", { name: /continue setup/i }))
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it("disables both forms", () => {
    const { rerender } = render(<NextLink href="#/x" disabled />)
    expect(screen.getByRole("link", { name: /next/i })).toHaveAttribute("aria-disabled", "true")
    rerender(<NextLink disabled />)
    expect(screen.getByRole("button", { name: /next/i })).toBeDisabled()
  })
})
