import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SandboxPanel } from "./sandbox-panel"
import { sandboxPanelVariants } from "./sandbox-panel.variants"
import Example from "./examples/sandbox-panel"

describe("SandboxPanel", () => {
  it("renders limits as telemetry and the network profile", () => {
    render(<SandboxPanel cpuLimit="4 CPU" memoryLimit="8 GiB" allowedTools={["read_file"]} />)
    expect(screen.getByText("4 CPU")).toBeTruthy()
    expect(screen.getByText("8 GiB")).toBeTruthy()
    expect(screen.getByText(/Isolated — no egress/)).toBeTruthy()
    expect(screen.getByText("read_file")).toBeTruthy()
  })

  it("shows an empty-tools note when no tools are granted", () => {
    render(<SandboxPanel />)
    expect(screen.getByText(/No tools granted/)).toBeTruthy()
  })

  it("fires onNetworkChange from the profile buttons", () => {
    const onNetworkChange = vi.fn()
    render(<SandboxPanel network="isolated" onNetworkChange={onNetworkChange} />)
    fireEvent.click(screen.getByRole("button", { name: "open" }))
    expect(onNetworkChange).toHaveBeenCalledWith("open")
  })

  it("supports the quiet variant", () => {
    expect(sandboxPanelVariants({ variant: "quiet" })).toContain("bg-transparent")
  })

  it("example switches the network profile", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "restricted" }))
    expect(screen.getByText(/NETWORK \/ RESTRICTED/)).toBeTruthy()
  })

  it("publishes the network profile and tweens the badge between tones", () => {
    const { container, rerender } = render(
      <SandboxPanel network="isolated" onNetworkChange={() => {}} />,
    )
    const root = container.querySelector('[data-slot="sandbox-panel"]') as HTMLElement
    expect(root.getAttribute("data-network")).toBe("isolated")
    expect(screen.getByText("Isolated — no egress").className).toContain("motion-safe:animate")

    rerender(<SandboxPanel network="open" onNetworkChange={() => {}} />)
    expect(root.getAttribute("data-network")).toBe("open")
    expect(screen.getByText("Open network")).toBeTruthy()
  })

  it("keeps the network chips touch sized and staggers its lists", () => {
    const { container } = render(
      <SandboxPanel allowedTools={["read_file", "edit_file"]} onNetworkChange={() => {}} />,
    )
    expect(screen.getByRole("button", { name: "isolated" }).className).toContain("max-sm:min-h-11")
    expect(screen.getByRole("button", { name: "isolated" }).className).toContain("active:scale-[0.97]")
    expect(container.querySelectorAll(".s02-list-in").length).toBeGreaterThanOrEqual(2)
  })
})
