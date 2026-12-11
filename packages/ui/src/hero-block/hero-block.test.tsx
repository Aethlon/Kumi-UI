import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { HeroBlock } from "./hero-block"
import HeroBlockExample from "./examples/hero-block"

describe("HeroBlock", () => {
  it("renders eyebrow, emphasized heading, subcopy, CTAs and meta", () => {
    const { container } = render(
      <HeroBlock
        eyebrow="Generative · Landing hero"
        heading="Interfaces engineered for autonomous systems."
        accentWord="autonomous"
        description="Subcopy line for the hero."
        primaryAction={{ label: "Get started" }}
        secondaryAction={{ label: "Read the docs" }}
        meta="MIT open source · Matte tokens only"
      />,
    )

    expect(screen.getByText("Generative · Landing hero")).toBeTruthy()
    expect(
      screen.getByRole("heading", {
        name: "Interfaces engineered for autonomous systems.",
      }),
    ).toBeTruthy()
    expect(screen.getByText("Subcopy line for the hero.")).toBeTruthy()
    expect(screen.getByRole("button", { name: /get started/i })).toBeTruthy()
    expect(screen.getByRole("button", { name: /read the docs/i })).toBeTruthy()
    expect(screen.getByText("MIT open source · Matte tokens only")).toBeTruthy()

    const accent = container.querySelector('[data-slot="hero-block-accent"]')
    expect(accent?.textContent).toBe("autonomous")
    expect(accent?.className).toContain("font-emphasis")
    expect(
      container.querySelector('[data-slot="hero-block"]')?.className,
    ).toContain("border-border/35")
  })

  it("defaults to center alignment", () => {
    const { container } = render(<HeroBlock />)
    const root = container.querySelector('[data-slot="hero-block"]')
    expect(root?.getAttribute("data-align")).toBe("center")
    expect(root?.className).toContain("items-center")
    expect(root?.className).toContain("text-center")
  })

  it("aligns left when align is left", () => {
    const { container } = render(<HeroBlock align="left" />)
    const root = container.querySelector('[data-slot="hero-block"]')
    expect(root?.getAttribute("data-align")).toBe("left")
    expect(root?.className).toContain("items-start")
    expect(root?.className).toContain("text-left")

    const actions = container.querySelector('[data-slot="hero-block-actions"]')
    expect(actions?.className).toContain("justify-start")
  })

  it("omits the accent emphasis when emphasizeAccent is false", () => {
    const { container } = render(<HeroBlock emphasizeAccent={false} />)
    expect(container.querySelector('[data-slot="hero-block-accent"]')).toBeNull()
    expect(
      screen.getByRole("heading", {
        name: "Interfaces engineered for autonomous systems.",
      }),
    ).toBeTruthy()
  })

  it("renders an anchor CTA when href is provided and fires onClick", () => {
    const onPrimary = vi.fn()
    render(
      <HeroBlock
        primaryAction={{ label: "Start now", href: "/start", onClick: onPrimary }}
        secondaryAction={null}
      />,
    )

    // Button rendered as an anchor keeps the button role (Base UI pattern,
    // same as setup-guide/live-preview) but points at the href.
    const link = screen.getByRole("button", { name: /start now/i })
    expect(link.tagName).toBe("A")
    expect(link.getAttribute("href")).toBe("/start")

    fireEvent.click(link)
    expect(onPrimary).toHaveBeenCalledTimes(1)
  })

  it("hides CTAs and optional rows when actions are null", () => {
    render(
      <HeroBlock
        heading="Bare hero"
        description={null}
        primaryAction={null}
        secondaryAction={null}
      />,
    )
    expect(screen.queryByRole("button")).toBeNull()
    expect(screen.getByRole("heading", { name: "Bare hero" })).toBeTruthy()
  })

  it("interactive example renders without in-stage controls and reports CTA activation", () => {
    const { container } = render(<HeroBlockExample />)
    const root = container.querySelector('[data-slot="hero-block"]')
    expect(root?.getAttribute("data-align")).toBe("center")
    expect(container.querySelector('[data-slot="hero-block-accent"]')).toBeTruthy()
    expect(screen.queryByRole("button", { name: "Align left" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Accent word" })).toBeNull()

    fireEvent.click(screen.getByRole("button", { name: /get started/i }))
    expect(screen.getByRole("status").textContent).toContain("Primary CTA activated")
  })
})
