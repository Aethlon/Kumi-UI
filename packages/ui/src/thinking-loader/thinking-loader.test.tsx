import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThinkingLoader } from "./thinking-loader"
import Example from "./examples/thinking-loader"

describe("thinking-loader", () => {
  it("exposes exactly one status region named after the current phase", () => {
    render(<ThinkingLoader phases={["Reading", "Drafting"]} />)
    const statuses = screen.getAllByRole("status")
    // The inner Spinner carries role="status" upstream; the loader must hide it
    // so the pill is the only live region and its name is the phase.
    expect(statuses).toHaveLength(1)
    expect(statuses[0].getAttribute("aria-label")).toBe("Reading")
  })

  it("hides the decorative spinner from assistive technology", () => {
    const { container } = render(<ThinkingLoader />)
    const spinner = container.querySelector('[data-slot="spinner"]')
    expect(spinner?.getAttribute("aria-hidden")).toBe("true")
  })

  it("renders the phase statically under reduced motion (jsdom stub)", () => {
    const { container } = render(<ThinkingLoader phases={["Reading", "Drafting"]} />)
    const root = container.querySelector('[data-slot="thinking-loader"]')
    expect(root?.getAttribute("data-reduced-motion")).toBe("true")
    expect(root?.getAttribute("data-motion")).toBe("static")
    const phase = container.querySelector('[data-slot="thinking-loader-phase"]')
    expect(phase?.getAttribute("data-motion")).toBe("static")
    expect(phase?.textContent).toBe("Reading")
  })

  it("marks the active phase dot with brand and holds the phase when paused", () => {
    const { container } = render(
      <ThinkingLoader phases={["A", "B"]} paused showElapsed={false} />,
    )
    const root = container.querySelector('[data-slot="thinking-loader"]')
    expect(root?.getAttribute("data-paused")).toBe("true")
    expect(root?.getAttribute("data-phase-index")).toBe("0")
    const active = container.querySelector("[data-active='true']")
    expect(active?.className).toContain("bg-brand")
    expect(active?.className).toContain("scale-125")
  })

  it("reads elapsed time from a zero-padded dotmatrix readout", () => {
    const { container } = render(<ThinkingLoader showElapsed />)
    const elapsed = container.querySelector('[data-slot="thinking-loader-elapsed"]')
    expect(elapsed?.textContent).toBe("00:00")
    expect(elapsed?.className).toContain("font-dotmatrix")
    expect(elapsed?.getAttribute("aria-hidden")).toBe("true")
  })

  it("renders the canonical example statically under reduced motion (jsdom)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
    expect(screen.getByRole("status").getAttribute("aria-label")).toBe("Reading the prompt")
  })
})
