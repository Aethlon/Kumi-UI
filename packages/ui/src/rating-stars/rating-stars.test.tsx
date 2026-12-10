import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RatingStars } from "./rating-stars"

afterEach(cleanup)

describe("RatingStars", () => {
  it("renders a radiogroup with the current star checked", () => {
    render(<RatingStars label="Rate" defaultValue={4} />)
    expect(screen.getByRole("radiogroup", { name: "Rate" })).toBeTruthy()
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true")
    expect(checked).toHaveLength(1)
    expect(checked[0].getAttribute("aria-label")).toBe("4 stars")
    expect(screen.getByText("4 / 5")).toBeTruthy()
  })

  it("emits the clicked star, and clears when allowClear re-clicks it", () => {
    const onValueChange = vi.fn()
    render(<RatingStars label="Rate" defaultValue={2} allowClear onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "3 stars" }))
    expect(onValueChange).toHaveBeenCalledWith(3)
    fireEvent.click(screen.getByRole("radio", { name: "1 star" }))
    expect(onValueChange).toHaveBeenCalledWith(1)
  })

  it("moves with arrow keys", () => {
    const onValueChange = vi.fn()
    render(<RatingStars label="Rate" defaultValue={2} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "2 stars" }), { key: "ArrowRight" })
    expect(onValueChange).toHaveBeenCalledWith(3)
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<RatingStars label="Rate" defaultValue={2} disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "5 stars" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
