import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { ParticipantList } from "./participant-list"
import { participantListFallbackVariants, participantListVariants } from "./participant-list.variants"
import Example from "./examples/participant-list"

afterEach(cleanup)

const PEOPLE = [
  { name: "Miko Tanaka", tone: "sky" as const, role: "owner" as const, detail: "Design lead" },
  { name: "Keropunk", tone: "emerald" as const, role: "admin" as const },
  { name: "Yuki Oni", tone: "rose" as const, role: "member" as const },
  { name: "Ada Lovelace", tone: "amber" as const, role: "guest" as const },
]

describe("ParticipantList", () => {
  it("renders participants with role badges", () => {
    const { container } = render(<ParticipantList participants={PEOPLE} title="Participants" />)
    expect(container.querySelectorAll('[data-slot="participant-list-item"]')).toHaveLength(4)
    expect(screen.getByText("Owner")).toBeTruthy()
    expect(screen.getByText("Design lead")).toBeTruthy()
    expect(container.querySelector('[data-slot="participant-list"]')?.getAttribute("aria-label")).toBe("Participants")
  })

  it("folds rows beyond max into a +N footer", () => {
    render(<ParticipantList participants={PEOPLE} max={2} />)
    expect(screen.getByText("+2 MORE")).toBeTruthy()
  })

  it("shows the empty label when there are no participants", () => {
    render(<ParticipantList participants={[]} emptyLabel="Nobody yet" />)
    expect(screen.getByText("Nobody yet")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(participantListVariants({ variant: "plain" })).toContain("bg-transparent")
    expect(participantListFallbackVariants({ tone: "emerald" })).toContain("bg-rx-emerald/15")
  })
})

describe("ParticipantListExample", () => {
  it("starts showing three of four with a +1 footer", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/Showing 3 of 4/)).toBeTruthy()
    expect(container.querySelectorAll('[data-slot="participant-list-item"]')).toHaveLength(3)
    expect(screen.getByText("+1 MORE")).toBeTruthy()
  })

  it("rows settle in with the list stagger and the footer is keyed", () => {
    const { container, rerender } = render(<ParticipantList participants={PEOPLE} max={2} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const first = screen.getByText("+2 MORE")
    rerender(<ParticipantList participants={PEOPLE} max={3} />)
    expect(screen.getByText("+1 MORE")).toBeTruthy()
    expect(screen.getByText("+1 MORE")).not.toBe(first)
  })

  it("autoplay is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]") as Element
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
