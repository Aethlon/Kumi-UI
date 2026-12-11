import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CtaBlock } from "./cta-block"

describe("CtaBlock", () => {
  it("renders heading, supporting line, meta, and both actions", () => {
    render(
      <CtaBlock
        eyebrow="START IN MINUTES"
        title="Ship your next agent workflow today"
        description="One supporting line that explains the payoff."
        primaryLabel="Get started"
        secondaryLabel="Talk to sales"
        meta="NO CREDIT CARD REQUIRED"
      />,
    )

    expect(
      screen.getByRole("heading", { name: "Ship your next agent workflow today" }),
    ).toBeTruthy()
    expect(screen.getByText("One supporting line that explains the payoff.")).toBeTruthy()
    expect(screen.getByText("START IN MINUTES")).toBeTruthy()
    expect(screen.getByText("NO CREDIT CARD REQUIRED")).toBeTruthy()
    expect(screen.getByRole("button", { name: /get started/i })).toBeTruthy()
    expect(screen.getByRole("button", { name: /talk to sales/i })).toBeTruthy()
  })

  it("labels the section by its heading", () => {
    const { container } = render(<CtaBlock title="Ready when you are" />)
    const section = container.querySelector('[data-slot="cta-block"]')
    const headingId = section?.getAttribute("aria-labelledby")
    expect(headingId).toBeTruthy()
    expect(document.getElementById(headingId ?? "")?.textContent).toBe(
      "Ready when you are",
    )
  })

  it("defaults to the tonal surface with a hairline top", () => {
    const { container } = render(<CtaBlock title="Tonal" />)
    const section = container.querySelector('[data-slot="cta-block"]')
    expect(section?.getAttribute("data-surface")).toBe("tonal")
    expect(section?.className).toContain("bg-muted/40")
    expect(section?.className).toContain("border-t")
    expect(section?.className).toContain("border-border/35")
    expect(section?.className).not.toContain("bg-transparent")
  })

  it("flattens the surface on request", () => {
    const { container } = render(<CtaBlock title="Flat" surface="flat" />)
    const section = container.querySelector('[data-slot="cta-block"]')
    expect(section?.getAttribute("data-surface")).toBe("flat")
    expect(section?.className).toContain("bg-transparent")
    expect(section?.className).not.toContain("bg-muted/40")
  })

  it("fires primary and secondary click handlers", () => {
    const onPrimaryClick = vi.fn()
    const onSecondaryClick = vi.fn()
    render(
      <CtaBlock
        title="Clickable"
        primaryLabel="Get started"
        onPrimaryClick={onPrimaryClick}
        secondaryLabel="Talk to sales"
        onSecondaryClick={onSecondaryClick}
      />,
    )

    fireEvent.click(screen.getByRole("button", { name: /get started/i }))
    fireEvent.click(screen.getByRole("button", { name: /talk to sales/i }))

    expect(onPrimaryClick).toHaveBeenCalledTimes(1)
    expect(onSecondaryClick).toHaveBeenCalledTimes(1)
  })

  it("renders href actions as anchors", () => {
    render(
      <CtaBlock
        title="Linked"
        primaryLabel="Get started"
        primaryHref="/start"
        secondaryLabel="Docs"
        secondaryHref="/docs"
      />,
    )

    expect(screen.getByRole("link", { name: /get started/i }).getAttribute("href")).toBe(
      "/start",
    )
    expect(screen.getByRole("link", { name: /docs/i }).getAttribute("href")).toBe("/docs")
  })

  it("disables button-form actions when disabled", () => {
    render(
      <CtaBlock
        title="Disabled"
        disabled
        primaryLabel="Get started"
        secondaryLabel="Talk to sales"
      />,
    )

    expect(screen.getByRole("button", { name: /get started/i })).toHaveProperty(
      "disabled",
      true,
    )
    expect(screen.getByRole("button", { name: /talk to sales/i })).toHaveProperty(
      "disabled",
      true,
    )
  })

  it("disables href actions without a navigable link when disabled", () => {
    const { container } = render(
      <CtaBlock
        title="Linked disabled"
        disabled
        primaryLabel="Get started"
        primaryHref="/start"
      />,
    )
    const anchor = container.querySelector('a[data-slot="button"]') as HTMLElement
    expect(anchor?.getAttribute("href")).toBeNull()
    expect(anchor?.getAttribute("aria-disabled")).toBe("true")
    expect(anchor?.className).toContain("pointer-events-none")
    expect(screen.queryByRole("link", { name: /get started/i })).toBeNull()
  })

  it("keeps href actions navigable and 44px on coarse pointers when enabled", () => {
    render(<CtaBlock title="Linked" primaryLabel="Get started" primaryHref="/start" />)
    const link = screen.getByRole("link", { name: /get started/i })
    expect(link.getAttribute("href")).toBe("/start")
    expect(link.className).toContain("pointer-coarse:min-h-11")
  })

  it("omits actions and copy blocks that were not provided", () => {
    const { container } = render(<CtaBlock title="Bare" />)
    expect(screen.queryByRole("button")).toBeNull()
    expect(container.querySelector('[data-slot="cta-block-actions"]')).toBeNull()
    expect(container.querySelector('[data-slot="cta-block-description"]')).toBeNull()
    expect(container.querySelector('[data-slot="cta-block-eyebrow"]')).toBeNull()
    expect(container.querySelector('[data-slot="cta-block-meta"]')).toBeNull()
  })
})
