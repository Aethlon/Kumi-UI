import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { PresenceList } from "./presence-list"
import { presenceListDotVariants, presenceListVariants } from "./presence-list.variants"
import Example from "./examples/presence-list"

afterEach(cleanup)

const PEOPLE = [
  { name: "Miko Tanaka", tone: "sky" as const, status: "online" as const, activity: "In #design-crit" },
  { name: "Keropunk", tone: "emerald" as const, status: "away" as const },
  { name: "Yuki Oni", tone: "rose" as const, status: "busy" as const, activity: "Do not disturb" },
  { name: "Ada Lovelace", tone: "amber" as const, status: "offline" as const },
]

describe("PresenceList", () => {
  it("renders status dots and per-status header counts", () => {
    const { container } = render(<PresenceList people={PEOPLE} />)
    expect(container.querySelectorAll('[data-slot="presence-list-item"]')).toHaveLength(4)
    expect(container.querySelectorAll('[data-slot="presence-list-dot"]')).toHaveLength(4)
    expect(screen.getByText(/1 ONLINE · 1 AWAY · 1 BUSY · 1 OFFLINE/)).toBeTruthy()
    expect(screen.getByText("In #design-crit")).toBeTruthy()
  })

  it("labels each row with its status for assistive tech", () => {
    render(<PresenceList people={PEOPLE} />)
    expect(screen.getAllByText("Away").length).toBeGreaterThan(0)
    expect(screen.getAllByText("Offline").length).toBeGreaterThan(0)
  })

  it("hides counts when hideCounts is set", () => {
    render(<PresenceList people={PEOPLE} hideCounts />)
    expect(screen.queryByText(/ONLINE ·/)).toBeNull()
  })

  it("shows the empty label with no people", () => {
    render(<PresenceList people={[]} emptyLabel="Empty room" />)
    expect(screen.getByText("Empty room")).toBeTruthy()
  })

  it("exposes token-only status dots", () => {
    expect(presenceListDotVariants({ status: "online" })).toContain("bg-rx-emerald")
    expect(presenceListDotVariants({ status: "away" })).toContain("bg-rx-amber")
    expect(presenceListDotVariants({ status: "busy" })).toContain("bg-rx-rose")
    expect(presenceListVariants({ variant: "plain" })).toContain("bg-transparent")
  })
})

describe("PresenceListExample", () => {
  it("renders every person with their status dots", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="presence-list-item"]')).toHaveLength(4)
    expect(container.querySelectorAll('[data-slot="presence-list-dot"]')).toHaveLength(4)
    expect(screen.getByText(/1 ONLINE/)).toBeTruthy()
  })

  it("rows settle in with the list stagger", () => {
    const { container } = render(<PresenceList people={PEOPLE} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
