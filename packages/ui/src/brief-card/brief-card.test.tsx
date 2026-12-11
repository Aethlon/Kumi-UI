import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { BriefCard } from "./brief-card"
import { briefCardVariants } from "./brief-card.variants"
import Example from "./examples/brief-card"

describe("BriefCard", () => {
  it("renders title, status, headline, points and meta", () => {
    const { container } = render(
      <BriefCard
        title="Launch decision brief"
        context="For the Monday product council"
        headline="Ship the pricing change behind a flag."
        points={["Flag at 10% first.", "Rollback is one toggle."]}
        status="draft"
        meta="Mina Rao · Mon 09:00"
      />,
    )
    expect(container.querySelector('[data-slot="brief-card"]')).toBeTruthy()
    expect(screen.getByText("Draft")).toBeTruthy()
    expect(screen.getByText("Ship the pricing change behind a flag.")).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="brief-card-point"]')).toHaveLength(2)
    expect(screen.getByText(/Mina Rao/)).toBeTruthy()
  })

  it("fires onOpen and records the open count", () => {
    const onOpen = vi.fn()
    render(
      <BriefCard title="Budget brief" headline="Hold spend flat." onOpen={onOpen} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Open brief" }))
    fireEvent.click(screen.getByRole("button", { name: "Open brief" }))
    expect(onOpen).toHaveBeenCalledTimes(2)
    expect(screen.getByText(/Opened ×2/)).toBeTruthy()
  })

  it("staggers points in and sizes the open action for touch", () => {
    const { container } = render(
      <BriefCard
        title="Budget brief"
        headline="Hold spend flat."
        points={["One.", "Two."]}
        onOpen={() => {}}
      />,
    )
    const list = container.querySelector("ul")
    expect(list?.className).toContain("s02-list-in")
    const button = screen.getByRole("button", { name: "Open brief" })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
  })

  it("exposes token-only variants", () => {
    expect(briefCardVariants({})).toContain("rounded-2xl")
    expect(briefCardVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("BriefCardExample", () => {
  it("tracks opens in the example readout", () => {
    render(<Example />)
    fireEvent.click(screen.getAllByRole("button", { name: "Open brief" })[0])
    expect(screen.getByText(/Opened: 1/)).toBeTruthy()
  })

  it("starts on the ready stage and hands over on open", () => {
    const { container } = render(<Example />)
    const first = container.querySelector('[data-slot="brief-card"]')
    expect(first?.getAttribute("data-status")).toBe("ready")
    fireEvent.click(screen.getAllByRole("button", { name: "Open brief" })[0])
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
    )
  })
})
