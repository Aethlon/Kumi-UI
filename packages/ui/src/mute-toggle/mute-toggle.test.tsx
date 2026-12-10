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
  it("cycles durations and mutes from the example", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: /Cycle duration: 1h/ }))
    expect(screen.getByRole("button", { name: /Cycle duration: 8h/ })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Mute Design crit" }))
    expect(screen.getByText(/Muted for 8h/)).toBeTruthy()
  })
})
