import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RootCauseTree } from "./root-cause-tree"
import Example from "./examples/root-cause-tree"

const HYPOTHESES = [
  { label: "Bad build artefact", status: "ruled-out" as const, detail: "Passes locally." },
  { label: "Token endpoint 503", status: "confirmed" as const, detail: "Auth saturated." },
  { label: "Migration lock", status: "checking" as const },
]

describe("RootCauseTree", () => {
  it("renders the canonical example with its confirmed cause", () => {
    const { container } = render(<Example />)
    expect(screen.getByText("New deploys failing health checks")).toBeTruthy()
    expect(container.querySelector('[data-slot="root-cause-tree"]')?.getAttribute("data-cause")).toBe(
      "Token endpoint returning 503",
    )
    expect(screen.getByText("CAUSE /")).toBeTruthy()
  })

  it("animates status glyphs and the confirmed rail instead of snapping", () => {
    const { container } = render(<RootCauseTree hypotheses={HYPOTHESES} rootLabel="Health checks failing" />)
    const rows = container.querySelectorAll("ol > li")
    expect(rows).toHaveLength(3)
    expect(rows[0]?.getAttribute("data-status")).toBe("ruled-out")
    expect(rows[0]?.className).toContain("s02-reveal")
    expect(rows[0]?.className).toContain("motion-reduce:animate-none")
    expect((rows[0] as HTMLElement).style.animationDelay).toBe("0ms")
    expect((rows[1] as HTMLElement).style.animationDelay).toBe("30ms")

    const confirmedGlyph = rows[1]?.querySelector("span.s02-check-pop")
    expect(confirmedGlyph).toBeTruthy()
    expect(confirmedGlyph?.className).toContain("motion-reduce:animate-none")

    const rail = rows[1]?.querySelector("span.origin-top")
    expect(rail?.className).toContain("scale-y-100")
    expect(rail?.className).toContain("transition-transform")
    expect(rail?.className).toContain("motion-reduce:transition-none")
  })

  it("renders the final state under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    render(<RootCauseTree hypotheses={HYPOTHESES} />)
    expect(screen.getByText("CONFIRMED")).toBeTruthy()
    expect(screen.getByText("RULED OUT")).toBeTruthy()
    expect(screen.getByText("CHECKING")).toBeTruthy()
    expect(screen.getAllByText("Token endpoint 503").length).toBeGreaterThanOrEqual(1)
  })

  it("renders an empty state without hypotheses", () => {
    render(<RootCauseTree hypotheses={[]} />)
    expect(screen.getByText("No hypotheses recorded yet.")).toBeTruthy()
    expect(screen.getByText("UNCONFIRMED")).toBeTruthy()
  })
})
