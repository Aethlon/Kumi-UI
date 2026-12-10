import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AgentGalleryGrid } from "./agent-gallery-grid"
import { agentGalleryCardVariants, agentGalleryGridVariants, agentGalleryPlateVariants } from "./agent-gallery-grid.variants"
import type { AgentGalleryItem } from "./agent-gallery-grid.types"
import Example from "./examples/agent-gallery-grid"

afterEach(cleanup)

const AGENTS: AgentGalleryItem[] = [
  { id: "atlas", name: "Atlas", role: "Indexer", tagline: "Maps every source in the workspace.", meta: "RUN #A013F", status: "running" },
  { id: "beacon", name: "Beacon", role: "Reviewer", tagline: "Checks evidence.", meta: "QUEUE 03", status: "idle" },
]

describe("AgentGalleryGrid", () => {
  it("renders visual cards with plates, taglines and pinned pills", () => {
    const { container } = render(<AgentGalleryGrid agents={AGENTS} title="Gallery" />)
    expect(container.querySelectorAll('[data-slot="agent-gallery-card"]')).toHaveLength(2)
    expect(container.querySelectorAll('[data-slot="agent-gallery-plate"]')).toHaveLength(2)
    expect(screen.getByText("Maps every source in the workspace.")).toBeTruthy()
    expect(screen.getByText("RUN #A013F")).toBeTruthy()
    expect(screen.getByText("Running")).toBeTruthy()
  })

  it("reports opens through the footer button", () => {
    const onOpen = vi.fn()
    render(<AgentGalleryGrid agents={AGENTS} onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: "Open Atlas" }))
    expect(onOpen).toHaveBeenCalledWith(expect.objectContaining({ id: "atlas" }))
  })

  it("shows the empty label when there are no agents", () => {
    render(<AgentGalleryGrid agents={[]} emptyLabel="Empty gallery" />)
    expect(screen.getByText("Empty gallery")).toBeTruthy()
  })

  it("exposes token-only variants", () => {
    expect(agentGalleryGridVariants()).toContain("sm:grid-cols-2")
    expect(agentGalleryCardVariants()).toContain("rounded-2xl")
    expect(agentGalleryPlateVariants({ tone: "sky" })).toContain("bg-rx-sky/10")
  })
})

describe("AgentGalleryGridExample", () => {
  it("opens a card and announces it", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Open Beacon" }))
    expect(screen.getByText(/Opened \/ Beacon/)).toBeTruthy()
  })

  it("stages the card entrance and hover/focus polish", () => {
    const { container } = render(<AgentGalleryGrid agents={AGENTS} onOpen={() => {}} />)
    expect(container.querySelector("ul")?.className).toContain("s02-list-in")
    const card = container.querySelector('[data-slot="agent-gallery-card"]')
    expect(card?.className).toContain("motion-safe:hover:-translate-y-0.5")
    const mark = container.querySelector('[data-slot="agent-gallery-plate"] [data-slot="agent-mark"]')
    expect(mark?.className).toContain("group-hover/gallery-card:scale-105")
    const open = screen.getByRole("button", { name: "Open Atlas" })
    expect(open.className).toContain("active:bg-accent")
    expect(container.querySelector('[data-status="running"]')).toBeTruthy()
  })
})
