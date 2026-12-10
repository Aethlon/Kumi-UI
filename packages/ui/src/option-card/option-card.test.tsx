import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { OptionCard } from "./option-card"

afterEach(cleanup)

describe("OptionCard", () => {
  it("renders a pressable card that is not pressed by default", () => {
    render(<OptionCard title="Analytics" description="Dashboards" meta="+$6" />)
    const card = screen.getByRole("button", { name: /Analytics/ })
    expect(card.getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText("Dashboards")).toBeTruthy()
  })

  it("toggles pressed state on click uncontrolled", () => {
    const onSelectedChange = vi.fn()
    render(<OptionCard value="analytics" title="Analytics" onSelectedChange={onSelectedChange} />)
    const card = screen.getByRole("button", { name: /Analytics/ })
    fireEvent.click(card)
    expect(card.getAttribute("aria-pressed")).toBe("true")
    expect(onSelectedChange).toHaveBeenCalledWith(true, "analytics")
    fireEvent.click(card)
    expect(card.getAttribute("aria-pressed")).toBe("false")
  })

  it("does not toggle while disabled", () => {
    const onSelectedChange = vi.fn()
    render(<OptionCard title="Analytics" disabled onSelectedChange={onSelectedChange} />)
    fireEvent.click(screen.getByRole("button", { name: /Analytics/ }))
    expect(onSelectedChange).not.toHaveBeenCalled()
  })
})
