import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { QuotaBar } from "./quota-bar"
import { QuotaBarExample } from "./examples/quota-bar"

describe("QuotaBar", () => {
  it("renders its label and exposes meter values", () => {
    render(<QuotaBar label="Requests / min" used={720} quota={1000} resetLabel="Resets each minute" />)
    expect(screen.getByText("Requests / min")).toBeTruthy()
    const meter = screen.getByRole("meter")
    expect(meter.getAttribute("aria-valuenow")).toBe("720")
    expect(meter.getAttribute("aria-valuemax")).toBe("1000")
    expect(meter.getAttribute("aria-valuemin")).toBe("0")
    expect(meter.getAttribute("aria-label")).toBe("Requests / min")
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<QuotaBar label="Requests / min" used={720} quota={1000} resetLabel="Resets each minute" />)
    expect(container.querySelector('[data-slot="quota-bar"]')).toBeTruthy()
  })

  it("shows the reset caption", () => {
    render(<QuotaBar label="Requests / min" used={10} quota={100} resetLabel="Resets each minute" />)
    expect(screen.getByText("Resets each minute")).toBeTruthy()
  })

  it("prints the tone word beside the percentage, never colour alone", () => {
    const { container: warn } = render(
      <QuotaBar label="Requests / min" used={950} quota={1000} />,
    )
    expect(warn.querySelector('[data-slot="quota-bar"]')?.getAttribute("data-tone")).toBe("amber")
    expect(screen.getByText("WARNING")).toBeTruthy()
  })

  it("prints LIMIT REACHED at a full quota", () => {
    const { container } = render(<QuotaBar label="Requests / min" used={1000} quota={1000} />)
    expect(container.querySelector('[data-slot="quota-bar"]')?.getAttribute("data-tone")).toBe("rose")
    expect(screen.getByText("LIMIT REACHED")).toBeTruthy()
  })

  it("starts the living example at 720 used and hands over on interaction", () => {
    const { container } = render(<QuotaBarExample />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("720")
    expect(screen.getByText("WITHIN QUOTA")).toBeTruthy()
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    expect(screen.getAllByRole("meter")[0]?.getAttribute("aria-valuenow")).toBe("720")
  })
})
