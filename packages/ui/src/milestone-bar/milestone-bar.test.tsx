import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MilestoneBar } from "./milestone-bar"
import type { MilestoneItem } from "./milestone-bar.types"
import Example from "./examples/milestone-bar"

const MILESTONES: MilestoneItem[] = [
  { id: "a", label: "Kickoff", date: "02 Jan", status: "complete" },
  { id: "b", label: "Beta", date: "20 Mar", status: "current" },
  { id: "c", label: "Launch", date: "02 May", status: "upcoming" },
]

afterEach(cleanup)

describe("MilestoneBar", () => {
  it("renders a labelled diamond button per milestone", () => {
    render(<MilestoneBar label="Launch plan" milestones={MILESTONES} />)
    expect(screen.getByRole("button", { name: "Kickoff, complete, 02 Jan" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Beta, current, 20 Mar" })).toBeTruthy()
    expect(screen.getByRole("figure", { name: /Launch plan/ })).toBeTruthy()
  })

  it("selects a milestone on click and reports it", () => {
    const onSelect = vi.fn()
    render(<MilestoneBar label="Launch plan" milestones={MILESTONES} onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: "Launch, upcoming, 02 May" }))
    expect(onSelect).toHaveBeenCalledWith(MILESTONES[2], 2)
    expect(
      screen.getByRole("button", { name: "Launch, upcoming, 02 May" }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("derives status and progress from currentIndex", () => {
    render(<MilestoneBar label="Plan" milestones={MILESTONES.map((m) => ({ id: m.id, label: m.label }))} currentIndex={1} />)
    expect(screen.getByRole("button", { name: /Beta, current/ })).toBeTruthy()
    expect(screen.getByText("50%")).toBeTruthy()
  })

  it("renders an empty state", () => {
    render(<MilestoneBar label="Plan" milestones={[]} />)
    expect(screen.getByText("No milestones yet.")).toBeTruthy()
  })

  it("gives diamonds a 44px touch target", () => {
    render(<MilestoneBar label="Launch plan" milestones={MILESTONES} />)
    const diamond = screen.getByRole("button", { name: "Beta, current, 20 Mar" })
    expect(diamond.className).toContain("size-11")
  })

  it("renders its living example and follows diamond clicks", () => {
    const { container } = render(<Example />)
    expect(screen.getByRole("button", { name: "Closed beta, current, 20 Mar" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Closed beta, current, 20 Mar" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.click(screen.getByRole("button", { name: "Public launch, upcoming, 02 May" }))
    expect(screen.getByRole("button", { name: "Public launch, upcoming, 02 May" }).getAttribute("aria-pressed")).toBe("true")
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
