import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { EngineGrid } from "./engine-grid"
import type { EngineCell } from "./engine-grid.types"

const ENGINES: EngineCell[] = [
  { id: "gpt", name: "GPT-5", status: "online", latencyMs: 240, uptime: "99.9%" },
  { id: "claude", name: "Claude Sonnet", status: "online", latencyMs: 312, uptime: "99.8%" },
  { id: "gemini", name: "Gemini Pro", status: "degraded", latencyMs: 890, uptime: "97.4%" },
  { id: "llama", name: "Llama 4", status: "running", latencyMs: 180, uptime: "99.9%" },
  { id: "mistral", name: "Mistral Large", status: "offline", meta: "Maintenance" },
]

describe("EngineGrid", () => {
  it("renders cells with names, latency and uptime telemetry", () => {
    render(<EngineGrid engines={ENGINES} />)
    expect(screen.getByText("GPT-5")).toBeTruthy()
    expect(screen.getByText("Claude Sonnet")).toBeTruthy()
    expect(screen.getByText("Gemini Pro")).toBeTruthy()
    expect(screen.getByText("240 ms · 99.9%")).toBeTruthy()
    expect(screen.getByText("312 ms · 99.8%")).toBeTruthy()
    expect(screen.getByText("890 ms · 97.4%")).toBeTruthy()
    expect(screen.getByText("Maintenance")).toBeTruthy()
  })

  it("summarizes status counts in the header", () => {
    render(<EngineGrid engines={ENGINES} />)
    expect(screen.getByText("2 online · 1 running · 1 degraded · 1 offline")).toBeTruthy()
  })

  it("summarizes only the statuses present", () => {
    render(
      <EngineGrid
        engines={[
          { id: "a", name: "Alpha", status: "online" },
          { id: "b", name: "Beta", status: "online" },
          { id: "c", name: "Gamma", status: "degraded" },
        ]}
      />,
    )
    expect(screen.getByText("2 online · 1 degraded")).toBeTruthy()
  })

  it("tones each status dot by engine status", () => {
    const { container } = render(<EngineGrid engines={ENGINES} />)
    const dots = container.querySelectorAll("[data-status-dot]")
    expect(dots.length).toBe(ENGINES.length)
    expect(dots[0].getAttribute("data-status-dot")).toBe("online")
    expect(dots[0].className).toContain("bg-rx-emerald")
    expect(dots[2].getAttribute("data-status-dot")).toBe("degraded")
    expect(dots[2].className).toContain("bg-rx-amber")
    expect(dots[3].getAttribute("data-status-dot")).toBe("running")
    expect(dots[3].className).toContain("bg-brand")
    expect(dots[3].className).toContain("s02-breathe")
    expect(dots[4].getAttribute("data-status-dot")).toBe("offline")
    expect(dots[4].className).toContain("bg-foreground/25")
  })

  it("shows the default title and a custom title when given", () => {
    const { rerender } = render(<EngineGrid engines={ENGINES} />)
    expect(screen.getByText("Engines")).toBeTruthy()
    rerender(<EngineGrid engines={ENGINES} title="Model engines" />)
    expect(screen.getByText("Model engines")).toBeTruthy()
  })

  it("lays cells out in a responsive 2-to-3 column grid", () => {
    const { container } = render(<EngineGrid engines={ENGINES} />)
    const list = screen.getByRole("list", { name: "Engines" })
    expect(list.className).toContain("grid-cols-2")
    expect(list.className).toContain("sm:grid-cols-3")
    expect(container.querySelectorAll("[data-status]").length).toBe(ENGINES.length)
  })

  it("renders nothing when engines is empty", () => {
    const { container } = render(<EngineGrid engines={[]} />)
    expect(container.querySelector('[data-slot="engine-grid"]')).toBeNull()
    expect(container.textContent).toBe("")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<EngineGrid engines={ENGINES} />)
    expect(container.querySelector('[data-slot="engine-grid"]')).toBeTruthy()
  })
})
