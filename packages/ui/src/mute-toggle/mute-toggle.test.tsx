import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { MuteToggle } from "./mute-toggle"
import { muteToggleVariants } from "./mute-toggle.variants"
import Example from "./examples/mute-toggle"

afterEach(cleanup)

describe("MuteToggle", () => {
  it("renders a Mute button while unmuted", () => {
    render(<MuteToggle label="Design crit" />)
    const button = screen.getByRole("button", { name: "Mute Design crit" })
    expect(button.getAttribute("aria-pressed")).toBe("false")
  })

  it("mutes when uncontrolled and shows duration + unmute", () => {
    render(<MuteToggle label="Design crit" />)
    fireEvent.click(screen.getByRole("button", { name: "Mute Design crit" }))
    expect(screen.getByText(/MUTED · 1H/)).toBeTruthy()
    expect(screen.getByRole("combobox", { name: "Mute duration Design crit" })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Unmute Design crit" }))
    expect(screen.queryByText(/MUTED/)).toBeNull()
  })

  it("reports controlled mute and duration changes", async () => {
    const onMutedChange = vi.fn()
    const onDurationChange = vi.fn()
    const { rerender } = render(
      <MuteToggle label="Design crit" muted={false} onMutedChange={onMutedChange} />,
    )
    fireEvent.click(screen.getByRole("button", { name: "Mute Design crit" }))
    expect(onMutedChange).toHaveBeenCalledWith(true)

    rerender(
      <MuteToggle
        label="Design crit"
        muted
        duration="1h"
        onDurationChange={onDurationChange}
      />,
    )
    fireEvent.click(screen.getByRole("combobox", { name: "Mute duration Design crit" }))
    const option = await screen.findByRole("option", { name: "8 hours" })
    fireEvent.pointerDown(option)
    fireEvent.pointerUp(option)
    fireEvent.click(option)
    expect(onDurationChange).toHaveBeenCalledWith("8h")
  })

  it("exposes token-only variants", () => {
    expect(muteToggleVariants({ variant: "quiet" })).toContain("rounded-lg")
  })
})

describe("MuteToggleExample", () => {
  it("mutes and unmutes from the example itself", () => {
    render(<Example />)
    expect(screen.getByText(/Not muted/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mute Design crit" }))
    expect(screen.getByText(/Muted for 1h/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Unmute Design crit" }))
    expect(screen.getByText(/Not muted/)).toBeTruthy()
  })

  it("keeps the muted pill and unmute target touch-safe", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Mute Design crit" }))
    const unmute = screen.getByRole("button", { name: "Unmute Design crit" })
    expect(unmute.className).toContain("min-h-11")
    expect(unmute.className).toContain("active:scale-[0.98]")
    expect(screen.getByText(/MUTED/).className).toContain("s02-item-in")
  })

  it("autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
  })

  it("autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]") as Element
      expect(stage.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage)
      fireEvent.pointerDown(stage)
      expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })
})
