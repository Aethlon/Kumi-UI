import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

function mockMotionAllowed() {
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as MediaQueryList,
  )
}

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

  it("footer count pops on change and env dots carry the printed env word", () => {
    render(<FeatureFlagCard />)
    const footer = screen.getByText("ACTIVE / 2/3 ENVS ON")
    expect(footer.className).toContain("s02-pop-in")
    expect(screen.getByText("staging")).toBeTruthy()
  })

  describe("living example", () => {
    afterEach(() => {
      vi.useRealTimers()
      vi.restoreAllMocks()
    })

    it("cycles environments every 2.6s and hands over on interaction", () => {
      mockMotionAllowed()
      vi.useFakeTimers()
      const { container } = render(<Example />)
      expect(screen.getByText("ACTIVE / 2/3 ENVS ON")).toBeTruthy()
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("ACTIVE / 3/3 ENVS ON")).toBeTruthy()
      expect(screen.getByText("LAST CHANGE / DEVELOPMENT=ON")).toBeTruthy()

      fireEvent.pointerDown(container.querySelector("[data-autoplay]") as Element)
      expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("handed-over")
      act(() => {
        vi.advanceTimersByTime(2600)
      })
      expect(screen.getByText("ACTIVE / 3/3 ENVS ON")).toBeTruthy()
    })
  })
})
