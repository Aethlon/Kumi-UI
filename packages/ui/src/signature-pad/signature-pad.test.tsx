import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SignaturePad } from "./signature-pad"

function draw(canvas: HTMLElement) {
  fireEvent.pointerDown(canvas, { pointerId: 1, clientX: 40, clientY: 30 })
  fireEvent.pointerMove(canvas, { pointerId: 1, clientX: 90, clientY: 60 })
  fireEvent.pointerUp(canvas, { pointerId: 1, clientX: 90, clientY: 60 })
}

describe("SignaturePad", () => {
  it("renders a labelled canvas with an unsigned state", () => {
    render(<SignaturePad />)
    expect(screen.getByRole("img", { name: "Signature" })).toBeTruthy()
    expect(screen.getByText("Unsigned")).toBeTruthy()
    expect(screen.getByText("0 strokes")).toBeTruthy()
    expect(screen.getByRole("button", { name: /clear/i })).toHaveProperty("disabled", true)
  })

  it("counts strokes and clears the pad", () => {
    const onStrokeCountChange = vi.fn()
    render(<SignaturePad onStrokeCountChange={onStrokeCountChange} />)
    const canvas = screen.getByRole("img", { name: "Signature" })
    draw(canvas)
    expect(screen.getByText("1 stroke")).toBeTruthy()
    expect(screen.getByText("Signed")).toBeTruthy()
    expect(onStrokeCountChange).toHaveBeenCalledWith(1)
    fireEvent.click(screen.getByRole("button", { name: /clear/i }))
    expect(screen.getByText("0 strokes")).toBeTruthy()
    expect(screen.getByText("Unsigned")).toBeTruthy()
  })

  it("undoes the last stroke", () => {
    render(<SignaturePad />)
    const canvas = screen.getByRole("img", { name: "Signature" })
    draw(canvas)
    draw(canvas)
    expect(screen.getByText("2 strokes")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: /undo/i }))
    expect(screen.getByText("1 stroke")).toBeTruthy()
  })

  it("does not draw when disabled", () => {
    render(<SignaturePad disabled />)
    draw(screen.getByRole("img", { name: "Signature" }))
    expect(screen.getByText("0 strokes")).toBeTruthy()
  })
})
