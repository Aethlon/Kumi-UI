import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { RatingHearts } from "./rating-hearts"

afterEach(cleanup)

describe("RatingHearts", () => {
  it("renders a radiogroup with the current heart checked", () => {
    render(<RatingHearts label="Love" defaultValue={3} />)
    expect(screen.getByRole("radiogroup", { name: "Love" })).toBeTruthy()
    const checked = screen.getAllByRole("radio").filter((r) => r.getAttribute("aria-checked") === "true")
    expect(checked).toHaveLength(1)
    expect(checked[0].getAttribute("aria-label")).toBe("3 hearts")
  })

  it("emits the clicked heart", () => {
    const onValueChange = vi.fn()
    render(<RatingHearts label="Love" defaultValue={1} onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "5 hearts" }))
    expect(onValueChange).toHaveBeenCalledWith(5)
  })

  it("moves with arrow keys and Home resets to one", () => {
    const onValueChange = vi.fn()
    render(<RatingHearts label="Love" defaultValue={3} onValueChange={onValueChange} />)
    fireEvent.keyDown(screen.getByRole("radio", { name: "3 hearts" }), { key: "ArrowLeft" })
    expect(onValueChange).toHaveBeenCalledWith(2)
    fireEvent.keyDown(screen.getByRole("radio", { name: "3 hearts" }), { key: "Home" })
    expect(onValueChange).toHaveBeenCalledWith(1)
  })

  it("blocks selection while disabled", () => {
    const onValueChange = vi.fn()
    render(<RatingHearts label="Love" defaultValue={1} disabled onValueChange={onValueChange} />)
    fireEvent.click(screen.getByRole("radio", { name: "4 hearts" }))
    expect(onValueChange).not.toHaveBeenCalled()
  })
})
