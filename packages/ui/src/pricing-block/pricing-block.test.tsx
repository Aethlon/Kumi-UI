import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PricingBlock } from "./pricing-block"
import {
  pricingBlockVariants,
  pricingPlanVariants,
} from "./pricing-block.variants"

afterEach(cleanup)

describe("PricingBlock", () => {
  it("renders three plans with monthly prices and a highlighted middle plan", () => {
    const { container } = render(<PricingBlock />)

    expect(screen.getByText("Simple, transparent pricing")).toBeTruthy()
    expect(screen.getByText("$12")).toBeTruthy()
    expect(screen.getByText("$29")).toBeTruthy()
    expect(screen.getByText("$59")).toBeTruthy()
    expect(screen.getByText("Most popular")).toBeTruthy()

    const plans = container.querySelectorAll('[data-slot="pricing-plan"]')
    expect(plans).toHaveLength(3)
    expect(plans[1]?.getAttribute("data-highlighted")).toBe("true")
    expect(plans[1]?.getAttribute("data-plan-id")).toBe("pro")
    expect(plans[0]?.getAttribute("data-highlighted")).toBeNull()
  })

  it("changes every price when the billing period switch is toggled to yearly", () => {
    render(<PricingBlock yearlySavingsLabel="Save 20%" />)

    expect(screen.getByText("$29")).toBeTruthy()
    expect(screen.getByText("Save 20%")).toBeTruthy()

    const toggle = screen.getByRole("switch", { name: "Billing period" })
    expect(toggle.getAttribute("aria-checked")).toBe("false")

    fireEvent.click(toggle)

    expect(toggle.getAttribute("aria-checked")).toBe("true")
    expect(screen.getByText("$9")).toBeTruthy()
    expect(screen.getByText("$23")).toBeTruthy()
    expect(screen.getByText("$47")).toBeTruthy()
    expect(screen.queryByText("$29")).toBeNull()
    expect(screen.getByText(/YEARLY BILLING/)).toBeTruthy()
  })

  it("reports the next period when controlled, without changing prices itself", () => {
    const onPeriodChange = vi.fn()
    render(
      <PricingBlock period="yearly" onPeriodChange={onPeriodChange} />,
    )

    expect(screen.getByText("$23")).toBeTruthy()

    fireEvent.click(
      screen.getByRole("switch", { name: "Billing period" }),
    )

    expect(onPeriodChange).toHaveBeenCalledTimes(1)
    expect(onPeriodChange).toHaveBeenCalledWith("monthly")
    // Controlled: the parent owns the period, so the yearly price stays.
    expect(screen.getByText("$23")).toBeTruthy()
  })

  it("marks a plan selected when its CTA is activated", () => {
    const onPlanSelect = vi.fn()
    const { container } = render(<PricingBlock onPlanSelect={onPlanSelect} />)

    fireEvent.click(screen.getByRole("button", { name: "Choose Starter" }))

    expect(onPlanSelect).toHaveBeenCalledTimes(1)
    expect(onPlanSelect.mock.calls[0]?.[0]).toBe("starter")

    const starter = container.querySelector('[data-plan-id="starter"]')
    expect(starter?.getAttribute("data-selected")).toBe("true")
    expect(
      screen.getByRole("button", { name: "Choose Starter" }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("prints the selected word on the chosen plan article", () => {
    const { container } = render(<PricingBlock />)

    fireEvent.click(screen.getByRole("button", { name: "Choose Starter" }))

    const starter = container.querySelector('[data-plan-id="starter"]')
    expect(starter?.getAttribute("data-selected")).toBe("true")
    expect(starter?.textContent).toContain("SELECTED PLAN")
    const pro = container.querySelector('[data-plan-id="pro"]')
    expect(pro?.textContent).not.toContain("SELECTED PLAN")
  })

  it("defaults the selection to the highlighted plan", () => {
    const { container } = render(<PricingBlock />)

    const pro = container.querySelector('[data-plan-id="pro"]')
    expect(pro?.getAttribute("data-selected")).toBe("true")
    expect(
      screen.getByRole("button", { name: "Choose Pro" }).getAttribute("aria-pressed"),
    ).toBe("true")
  })

  it("renders excluded features with muted copy and disables CTAs for disabled plans", () => {
    render(
      <PricingBlock
        showPeriodToggle={false}
        plans={[
          {
            id: "solo",
            name: "Solo",
            monthlyPrice: 5,
            yearlyPrice: 4,
            features: ["1 project", { label: "SSO", included: false }],
          },
          {
            id: "legacy",
            name: "Legacy",
            monthlyPrice: 99,
            yearlyPrice: 99,
            disabled: true,
            features: ["1 project"],
          },
        ]}
      />,
    )

    expect(
      screen.queryByRole("switch", { name: "Billing period" }),
    ).toBeNull()
    expect(screen.getByText("SSO")).toBeTruthy()
    expect(
      (screen.getByRole("button", {
        name: "Choose Legacy",
      }) as HTMLButtonElement).disabled,
    ).toBe(true)
  })

  it("renders an empty state when there are no plans", () => {
    const { container } = render(<PricingBlock plans={[]} />)

    expect(screen.getByText("No plans available.")).toBeTruthy()
    expect(
      container.querySelector('[data-slot="pricing-block-empty"]'),
    ).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<PricingBlock />)
    expect(container.querySelector('[data-slot="pricing-block"]')).toBeTruthy()
  })

  it("pricingPlanVariants applies the brand hairline ring when highlighted", () => {
    const highlighted = pricingPlanVariants({ highlighted: true })

    expect(highlighted).toContain("border-brand/35")
    expect(highlighted).toContain("ring-brand/35")
    expect(highlighted).toContain("rounded-2xl")
    expect(highlighted).not.toContain("font-bold")
  })

  it("pricingBlockVariants panel uses the /35 hairline panel chrome", () => {
    const panel = pricingBlockVariants({ variant: "panel" })

    expect(panel).toContain("border-border/35")
    expect(panel).toContain("rounded-2xl")
    expect(panel).toContain("bg-card")
  })
})
