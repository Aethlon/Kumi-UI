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
  it("switches periods", async () => {
    const { default: Example } = await import("./examples/callout-stats")
    render(<Example />)
    expect(screen.getByText("28,410")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "This month" }))
    expect(screen.getByText("9,612")).toBeTruthy()
  })
})
