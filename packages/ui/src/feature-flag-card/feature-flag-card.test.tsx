import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FeatureFlagCard } from "./feature-flag-card"
import { featureFlagCardVariants } from "./feature-flag-card.variants"
import Example from "./examples/feature-flag-card"

describe("FeatureFlagCard", () => {
  it("renders environments and toggles one off", () => {
    const onEnvironmentChange = vi.fn()
    render(<FeatureFlagCard onEnvironmentChange={onEnvironmentChange} />)
    expect(screen.getByText("flags/checkout.v2")).toBeTruthy()
    expect(screen.getAllByText("100%").length).toBeGreaterThan(0)
    expect(screen.getByText("ACTIVE / 2/3 ENVS ON")).toBeTruthy()
    fireEvent.click(screen.getByRole("switch", { name: "staging for New checkout flow" }))
    expect(onEnvironmentChange).toHaveBeenCalledWith(
      expect.objectContaining({ env: "staging", enabled: false }),
      false,
    )
    expect(screen.getByText("ACTIVE / 1/3 ENVS ON")).toBeTruthy()
  })

  it("master switch off disables environment switches", () => {
    render(<FeatureFlagCard />)
    fireEvent.click(screen.getByRole("switch", { name: "New checkout flow" }))
    expect(screen.getByText("DISABLED / 2/3 ENVS ON")).toBeTruthy()
    expect(screen.getByRole("switch", { name: "staging for New checkout flow" }).getAttribute("data-disabled")).not.toBeNull()
    expect(featureFlagCardVariants({ variant: "plain" })).toContain("border-transparent")
  })

  it("example readout follows an environment toggle", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("switch", { name: "development for New checkout flow" }))
    expect(screen.getByText("LAST CHANGE / DEVELOPMENT=ON")).toBeTruthy()
  })
})
