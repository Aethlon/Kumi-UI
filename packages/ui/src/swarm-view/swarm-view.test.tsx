import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SwarmView } from "./swarm-view"
import { swarmViewVariants } from "./swarm-view.variants"
import Example from "./examples/swarm-view"

describe("SwarmView", () => {
  it("renders all members with active counts", () => {
    render(<SwarmView />)
    expect(screen.getByText("1 ACTIVE / 4")).toBeTruthy()
    expect(screen.getByText("Researcher")).toBeTruthy()
    expect(screen.getByText("Archivist")).toBeTruthy()
  })

  it("filters to waiting members", () => {
    render(<SwarmView />)
    fireEvent.click(screen.getByRole("button", { name: "Needs you" }))
    expect(screen.getByText("Scout")).toBeTruthy()
    expect(screen.queryByText("Archivist")).toBeNull()
  })

  it("shows an empty note when a filter matches nothing", () => {
    render(<SwarmView members={[{ name: "Solo", status: "running" }]} filter="done" />)
    expect(screen.getByText("NO MEMBERS MATCH THIS FILTER")).toBeTruthy()
  })

  it("reports row selection", () => {
    const onSelect = vi.fn()
    render(<SwarmView onSelect={onSelect} />)
    fireEvent.click(screen.getByRole("button", { name: /Scribe/ }))
    expect(onSelect).toHaveBeenCalledWith(expect.objectContaining({ name: "Scribe" }))
  })

  it("panel variant keeps the hairline border", () => {
    expect(swarmViewVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("restages the roster on filter change and keeps chips at touch size", () => {
    render(<SwarmView />)
    const listBefore = screen.getByRole("list", { name: "Swarm roster" })
    expect(listBefore.className).toContain("s02-list-in")
    const chip = screen.getByRole("button", { name: "Needs you" })
    expect(chip.className).toContain("min-h-11")
    expect(chip.className).toContain("active:scale-[0.96]")
    fireEvent.click(chip)
    expect(chip.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("list", { name: "Swarm roster" })).not.toBe(listBefore)
  })

  it("example selection follows the clicked row", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Scout/ }))
    expect(screen.getByText("SELECTED / SCOUT")).toBeTruthy()
  })
})
