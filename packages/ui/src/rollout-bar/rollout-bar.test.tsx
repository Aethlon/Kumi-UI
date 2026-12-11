import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RolloutBar } from "./rollout-bar"
import { rolloutBarVariants } from "./rollout-bar.variants"
import Example from "./examples/rollout-bar"

describe("RolloutBar", () => {
  it("steps and presets update the percentage and status", () => {
    const onValueChange = vi.fn()
    render(<RolloutBar defaultValue={25} onValueChange={onValueChange} />)
    expect(screen.getAllByText("25%").length).toBeGreaterThan(0)
    expect(screen.getByText("ROLLING OUT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Increase rollout by 5" }))
    expect(onValueChange).toHaveBeenCalledWith(30)
    expect(screen.getAllByText("30%").length).toBeGreaterThan(0)
    fireEvent.click(screen.getByRole("button", { name: "Set rollout to 100%" }))
    expect(screen.getByText("FULLY ROLLED OUT")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Set rollout to 0%" }))
    expect(screen.getByText("PAUSED")).toBeTruthy()
  })

  it("clamps steppers at the bounds", () => {
    render(<RolloutBar defaultValue={100} />)
    expect(screen.getByRole("button", { name: "Increase rollout by 5" }).hasAttribute("disabled")).toBe(true)
    expect(rolloutBarVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("steppers and presets are 44px targets", () => {
    render(<RolloutBar defaultValue={25} />)
    expect(screen.getByRole("button", { name: "Increase rollout by 5" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Set rollout to 50%" }).className).toContain("min-h-11")
    expect(screen.getByRole("button", { name: "Set rollout to 50%" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("example readout follows the bar", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Set rollout to 50%" }))
    expect(screen.getByText("ROLLOUT / 50%")).toBeTruthy()
  })
})
