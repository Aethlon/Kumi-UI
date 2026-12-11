import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { NetworkGraph } from "./network-graph"

const nodes = [
  { id: "api", label: "API gateway", x: 18, y: 20, group: "Edge", tone: "sky" as const },
  { id: "auth", label: "Auth service", x: 50, y: 14, group: "Core", tone: "emerald" as const },
  { id: "db", label: "Postgres", x: 82, y: 30, group: "Data", tone: "violet" as const },
  { id: "queue", label: "Job queue", x: 45, y: 48, group: "Core", tone: "amber" as const },
]

const edges = [
  { source: "api", target: "auth", label: "JWT" },
  { source: "auth", target: "db" },
  { source: "api", target: "queue", label: "enqueue" },
]

describe("NetworkGraph", () => {
  it("renders nodes as buttons and edges in the SVG field", () => {
    const { container } = render(<NetworkGraph nodes={nodes} edges={edges} />)
    expect(screen.getByRole("button", { name: /API gateway/ })).toBeTruthy()
    expect(container.querySelectorAll("line").length).toBe(3)
    expect(screen.getByText("Edge")).toBeTruthy()
  })

  it("highlights connected edges and labels on selection", () => {
    const onSelectionChange = vi.fn()
    const { container } = render(
      <NetworkGraph nodes={nodes} edges={edges} onSelectionChange={onSelectionChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: /Auth service/ }))
    expect(onSelectionChange).toHaveBeenCalledWith("auth", expect.objectContaining({ label: "Auth service" }))
    const active = container.querySelectorAll('line[data-active="true"]')
    expect(active.length).toBe(2)
    expect(
      container.querySelector("p[aria-live]")?.textContent,
    ).toContain("Auth service · 2 connections · API gateway, Postgres")
  })

  it("shows the edge label for the active connection", () => {
    render(<NetworkGraph nodes={nodes} edges={edges} selectedId="api" />)
    expect(screen.getByText("JWT")).toBeTruthy()
    expect(screen.getByText("enqueue")).toBeTruthy()
    expect(screen.getByText("JWT").className).toContain("animate-[s02-fade-in_180ms_var(--ease-snappy)]")
  })

  it("gives node buttons a 44px touch target with a press state", () => {
    render(<NetworkGraph nodes={nodes} edges={edges} />)
    const node = screen.getByRole("button", { name: /API gateway/ })
    expect(node.className).toContain("min-h-11")
    expect(node.className).toContain("active:scale-[0.97]")
  })

  it("renders an empty state with no nodes", () => {
    render(<NetworkGraph nodes={[]} edges={[]} />)
    expect(screen.getByText("No network data.")).toBeTruthy()
  })
})
