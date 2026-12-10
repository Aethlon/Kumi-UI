import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { ToolResultCard } from "./tool-result-card"

describe("ToolResultCard", () => {
  it("renders the header, status pill and output", () => {
    const { container } = render(<ToolResultCard title="fetch_telemetry" duration="0.4s" output="uptime: 99.2%" />)
    expect(screen.getByText("fetch_telemetry")).toBeTruthy()
    expect(screen.getByText("Duration · 0.4s")).toBeTruthy()
    expect(screen.getByText("uptime: 99.2%")).toBeTruthy()
    expect(screen.getByText("success")).toBeTruthy()
    expect(container.querySelector('[data-slot="tool-result-card"]')?.className).toContain("s02-list-in")
  })

  it("copies the output and pops the confirmation icon", async () => {
    const writeText = vi.spyOn(navigator.clipboard, "writeText")
    const { container } = render(<ToolResultCard output="payload" />)
    expect(container.querySelector(".s02-check-pop")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Copy result" }))
    expect(writeText).toHaveBeenCalledWith("payload")
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy()
  })

  it("tweens the error treatment when status flips", () => {
    const { container, rerender } = render(<ToolResultCard output="ok" />)
    expect(container.querySelector('[data-slot="tool-result-card"]')?.getAttribute("data-status")).toBe("success")

    rerender(<ToolResultCard output="boom" status="error" />)

    expect(container.querySelector('[data-slot="tool-result-card"]')?.getAttribute("data-status")).toBe("error")
    const pre = container.querySelector("pre")
    expect(pre?.className).toContain("shadow-[inset_2px_0_0_var(--rx-rose)]")
    expect(pre?.className).toContain("overscroll-contain")
    expect(pre?.className).toContain("motion-reduce:transition-none")
  })
})
