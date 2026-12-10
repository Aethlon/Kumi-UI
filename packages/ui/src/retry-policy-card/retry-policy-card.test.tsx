import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { RetryPolicyCard } from "./retry-policy-card"

describe("RetryPolicyCard", () => {
  it("renders the policy fields and defaults", () => {
    const { container } = render(<RetryPolicyCard />)
    expect(container.querySelector('[data-slot="number-input"] input')).toBeTruthy()
    expect(screen.getByRole("button", { name: "Fixed" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Exponential" })).toBeTruthy()
    expect(screen.getByRole("switch", { name: "Add jitter" })).toBeTruthy()
    expect(screen.getByText("500ms")).toBeTruthy()
    expect(container.querySelector("form")?.getAttribute("data-strategy")).toBe("exponential")
  })

  it("replays the strategy readout pop when the strategy changes", () => {
    const { container } = render(<RetryPolicyCard />)
    const header = () => container.querySelector("form > div > p:last-child")
    expect(header()?.textContent).toBe("exponential")
    expect(header()?.className).toContain("s02-pop-in")

    fireEvent.click(screen.getByRole("button", { name: "Fixed" }))
    expect(container.querySelector("form")?.getAttribute("data-strategy")).toBe("fixed")
    expect(header()?.textContent).toBe("fixed")
    expect(header()?.className).toContain("motion-reduce:animate-none")
  })

  it("saves the current policy and stages the saved state", () => {
    const onSave = vi.fn()
    const { container } = render(
      <RetryPolicyCard defaultPolicy={{ maxRetries: 5, strategy: "fixed", jitter: false }} onSave={onSave} />,
    )
    const form = container.querySelector("form")
    expect(form?.getAttribute("data-saved")).toBe("false")

    fireEvent.submit(form as HTMLFormElement)
    expect(onSave).toHaveBeenCalledWith(
      expect.objectContaining({ maxRetries: 5, strategy: "fixed", jitter: false }),
    )
    expect(form?.getAttribute("data-saved")).toBe("true")
    expect(screen.getByRole("button", { name: /Saved/ })).toBeTruthy()
  })

  it("keeps eased-tween motion classes and 44px-safe controls under reduced motion", () => {
    expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(true)
    const { container } = render(<RetryPolicyCard />)
    const reveal = container.querySelector(".s02-reveal")
    expect(reveal).toBeTruthy()
    expect(reveal?.className).toContain("motion-reduce:animate-none")
    expect(screen.getByRole("button", { name: /Save policy/ }).className).toContain("active:scale-[0.98]")
    expect(screen.getByRole("button", { name: /Save policy/ }).className).toContain("min-h-11")
  })
})
