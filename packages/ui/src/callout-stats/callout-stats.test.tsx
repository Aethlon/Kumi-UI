import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { CalloutStats } from "./callout-stats"

afterEach(cleanup)

describe("CalloutStats", () => {
  it("renders big callout numbers with units, deltas and captions", () => {
    const { container } = render(
      <CalloutStats
        ariaLabel="Headline numbers"
        stats={[
          { id: "rev", label: "Revenue", value: 4.2, unit: "M USD", delta: "+8.2%", deltaDirection: "up", caption: "vs. previous quarter" },
          { id: "users", label: "Active users", value: 28410, caption: "30-day actives" },
          { id: "churn", label: "Churn", value: "1.9%", caption: "monthly" },
        ]}
      />,
    )
    const root = container.querySelector('[data-slot="callout-stats"]')
    expect(root).toBeTruthy()
    expect(root?.getAttribute("data-count")).toBe("3")
    expect(root?.querySelector("div")?.className).toContain("sm:grid-cols-3")
    expect(screen.getByText("28,410")).toBeTruthy()
    expect(screen.getByText("M USD")).toBeTruthy()
    expect(screen.getByText("+8.2%")).toBeTruthy()
    expect(screen.getByText("vs. previous quarter")).toBeTruthy()
  })

  it("renders an empty note without stats", () => {
    render(<CalloutStats stats={[]} />)
    expect(screen.getByText("No callout stats to show.")).toBeTruthy()
  })
})

describe("CalloutStats example", () => {
  it("starts on the quarter stage and hands over on press", async () => {
    const { default: Example } = await import("./examples/callout-stats")
    const { container } = render(<Example />)
    expect(screen.getByText("28,410")).toBeTruthy()
    expect(screen.getByText("THIS QUARTER")).toBeTruthy()
    const stage = container.querySelector("[data-autoplay]")
    expect(["on", "static"]).toContain(stage?.getAttribute("data-autoplay"))
    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("staggers cells in and fades values when they change", () => {
    const stats = [
      { id: "rev", label: "Revenue", value: 4.2, unit: "M USD" },
      { id: "users", label: "Active users", value: 28410 },
    ]
    const { container, rerender } = render(<CalloutStats stats={stats} />)
    expect(container.querySelector(".s02-list-in")).toBeTruthy()
    expect(screen.getByText("28,410").className).toContain("s02-overlay-in")
    rerender(
      <CalloutStats
        stats={stats.map((stat) =>
          stat.id === "users" ? { ...stat, value: 9612 } : stat,
        )}
      />,
    )
    expect(screen.getByText("9,612")).toBeTruthy()
  })
})
