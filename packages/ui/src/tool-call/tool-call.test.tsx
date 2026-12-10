import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ToolCall } from "./tool-call"

describe("ToolCall", () => {
  it("starts collapsed and reveals arguments and result on toggle", () => {
    const { container } = render(
      <ToolCall name="fetch_telemetry" args='{"relay":"RELAY-0420"}' result="uptime: 99.2%" />,
    )
    const trigger = screen.getByRole("button", { name: /fetch_telemetry/ })
    expect(trigger.tagName).toBe("BUTTON")
    expect(trigger.getAttribute("aria-expanded")).toBe("false")
    expect(container.querySelector('[data-slot="tool-call"]')?.getAttribute("data-state")).toBe("closed")

    const region = screen.getByRole("region")
    expect(region.className).toContain("grid-rows-[0fr]")
    expect(region.className).toContain("motion-reduce:transition-none")
    expect(region.hasAttribute("inert")).toBe(true)

    fireEvent.click(trigger)

    expect(trigger.getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector('[data-slot="tool-call"]')?.getAttribute("data-state")).toBe("open")
    expect(region.className).toContain("grid-rows-[1fr]")
    expect(region.hasAttribute("inert")).toBe(false)
    expect(screen.getByText(/RELAY-0420/)).toBeTruthy()
    expect(screen.getByText("uptime: 99.2%")).toBeTruthy()
  })

  it("renders open by default and rolls the status word", () => {
    const { container, rerender } = render(
      <ToolCall name="vector_search" status="running" defaultOpen duration="812ms" />,
    )
    expect(screen.getByRole("button", { name: /vector_search/ }).getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector('[data-motion="roll"]')?.textContent).toBe("running")

    rerender(<ToolCall name="vector_search" status="complete" defaultOpen duration="812ms" />)
    expect(container.querySelector('[data-motion="roll"]')?.textContent).toBe("complete")
    expect(container.querySelector('[data-motion="roll"]')?.className).toContain("motion-reduce:animate-none")
  })

  it("keeps content scroll contained and the trigger at a touch target", () => {
    render(<ToolCall name="deploy_relay" defaultOpen result={"line\n".repeat(80)} />)
    const pre = screen.getByText(/line/).closest("pre")
    expect(pre?.className).toContain("overscroll-contain")
    expect(screen.getByRole("button", { name: /deploy_relay/ }).className).toContain("min-h-11")
  })
})
