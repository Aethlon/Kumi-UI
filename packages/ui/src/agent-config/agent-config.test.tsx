import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { AgentConfig } from "./agent-config"
import { agentConfigVariants } from "./agent-config.variants"
import Example from "./examples/agent-config"

describe("AgentConfig", () => {
  it("renders core rows and tool badges", () => {
    render(<AgentConfig model="terra-2" temperature={0.7} maxSteps={40} tools={["Shell", "Browser"]} budget="$2.00 / RUN" />)
    expect(screen.getByText("Model")).toBeTruthy()
    expect(screen.getByText("terra-2")).toBeTruthy()
    expect(screen.getByText("0.7")).toBeTruthy()
    expect(screen.getByText("Shell")).toBeTruthy()
    expect(screen.getByText("$2.00 / RUN")).toBeTruthy()
  })

  it("supports full row overrides", () => {
    render(<AgentConfig rows={[{ label: "Region", value: "EU-WEST" }]} />)
    expect(screen.getByText("Region")).toBeTruthy()
    expect(screen.getByText("EU-WEST")).toBeTruthy()
    expect(screen.queryByText("Temperature")).toBeNull()
  })

  it("panel variant keeps the hairline border", () => {
    expect(agentConfigVariants({ variant: "panel" })).toContain("border-border/35")
  })

  it("example presets swap the summary values", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    expect(screen.getByText("auto")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "DEEP" }))
    expect(screen.getByText("terra-2")).toBeTruthy()
    expect(screen.getByText("40")).toBeTruthy()
  })

  it("animates value and tool changes with the staggered row entrance", () => {
    const { container, rerender } = render(<AgentConfig model="auto" tools={["Shell"]} />)
    expect(container.querySelector("dl")?.className).toContain("s02-list-in")
    const firstValue = screen.getByText("auto")
    expect(firstValue.className).toContain("s02-pop-in")
    expect(container.querySelector('[data-slot="badge"]')?.parentElement?.className).toContain(
      "s02-pop-in",
    )

    rerender(<AgentConfig model="terra-2" tools={["Shell", "Browser"]} />)
    expect(screen.getByText("terra-2")).not.toBe(firstValue)
    expect(screen.getAllByText(/Shell|Browser/)).toHaveLength(2)
  })
})
