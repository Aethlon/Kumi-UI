import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import {
  LatLongInput,
  formatDMS,
  validateLatitude,
  validateLongitude,
} from "./lat-long-input"

describe("LatLongInput", () => {
  it("reports typed values and shows a DMS readout", () => {
    const onValueChange = vi.fn()
    render(<LatLongInput label="Site location" onValueChange={onValueChange} />)
    fireEvent.change(screen.getByLabelText("Latitude"), { target: { value: "51.5074" } })
    fireEvent.change(screen.getByLabelText("Longitude"), { target: { value: "-0.1278" } })
    expect(onValueChange).toHaveBeenLastCalledWith({ latitude: "51.5074", longitude: "-0.1278" })
    expect(screen.getByText(/51° 30′/)).toBeTruthy()
    expect(screen.getByText(/7′ 40/)).toBeTruthy()
  })

  it("rejects out-of-range latitude after blur", () => {
    render(<LatLongInput label="Site location" />)
    const latitude = screen.getByLabelText("Latitude")
    fireEvent.change(latitude, { target: { value: "91" } })
    fireEvent.blur(latitude)
    expect(screen.getByRole("alert").textContent).toContain("between -90 and 90")
    expect(latitude.getAttribute("aria-invalid")).toBe("true")
  })

  it("validates ranges and formats DMS", () => {
    expect(validateLatitude("90")).toBe(true)
    expect(validateLatitude("-90.1")).toBe(false)
    expect(validateLongitude("180")).toBe(true)
    expect(validateLongitude("181")).toBe(false)
    expect(formatDMS(-33.8688, "N", "S")).toContain("S")
    expect(formatDMS(Number.NaN, "N", "S")).toBe("")
  })
})
describe("LatLongInput feedback reveal", () => {
  it("opens the valid readout with an emerald indicator and the printed DMS", () => {
    const { container } = render(<LatLongInput label="Site" defaultValue={{ latitude: "51.5074", longitude: "-0.1278" }} />)
    const feedback = container.querySelector('[data-slot="lat-long-input-feedback"]')
    expect(feedback?.getAttribute("data-open")).toBe("true")
    expect(feedback?.className).toContain("[grid-template-rows:1fr]")
    expect(container.querySelector('[data-slot="lat-long-input-readout"]')).toBeTruthy()
  })

  it("keeps feedback closed when empty and untouched", () => {
    const { container } = render(<LatLongInput label="Site" />)
    expect(container.querySelector('[data-slot="lat-long-input-feedback"]')?.getAttribute("data-closed")).toBe("true")
    expect(container.querySelector('[data-slot="lat-long-input-feedback"]')?.className).toContain("[grid-template-rows:0fr]")
  })
})
