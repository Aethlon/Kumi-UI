import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SpawnButton } from "./spawn-button"
import { spawnButtonVariants } from "./spawn-button.variants"
import Example from "./examples/spawn-button"

describe("SpawnButton", () => {
  it("renders the idle label and fires onSpawn on click", () => {
    const onSpawn = vi.fn()
    render(<SpawnButton onSpawn={onSpawn} />)
    fireEvent.click(screen.getByRole("button", { name: /Spawn subagent/ }))
    expect(onSpawn).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Spawning…")).toBeTruthy()
  })

  it("transitions to spawned when onSpawn resolves", async () => {
    render(<SpawnButton onSpawn={() => Promise.resolve()} />)
    fireEvent.click(screen.getByRole("button", { name: /Spawn subagent/ }))
    expect(await screen.findByText("Spawned")).toBeTruthy()
  })

  it("renders controlled spawning and spawned states", () => {
    const { rerender } = render(<SpawnButton state="spawning" label="Spawn Builder" />)
    const button = screen.getByRole("button", { name: /Spawning/ })
    expect(button.hasAttribute("disabled")).toBe(true)
    expect(button.getAttribute("aria-busy")).toBe("true")
    rerender(<SpawnButton state="spawned" label="Spawn Builder" />)
    expect(screen.getByText("Spawned")).toBeTruthy()
  })

  it("honours custom labels", () => {
    render(<SpawnButton state="idle" label="Spawn reviewer" />)
    expect(screen.getByText("Spawn reviewer")).toBeTruthy()
  })

  it("exposes variant classes", () => {
    expect(spawnButtonVariants({ variant: "ghost", size: "sm" })).toContain("font-normal")
  })

  it("replays the state entrance and keeps a 44px touch target", () => {
    const { container } = render(<SpawnButton />)
    const before = container.querySelector('[data-motion="state"]')
    fireEvent.click(screen.getByRole("button", { name: /Spawn subagent/ }))
    expect(container.querySelector('[data-motion="state"]')).not.toBe(before)
    const button = screen.getByRole("button", { name: /Spawning/ })
    expect(button.className).toContain("min-h-11")
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.getAttribute("data-state")).toBe("spawning")
  })

  it("example spawns through the controlled flow", async () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Spawn Builder/ }))
    expect(await screen.findByText(/STATE SPAWNING/)).toBeTruthy()
  })
})
