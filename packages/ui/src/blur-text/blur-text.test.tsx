import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { BlurText } from "./blur-text"
import Example from "./examples/blur-text"

describe("blur-text", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-slot='blur-text']")).toBeTruthy()
  })

  it("exposes the full text as its accessible name and hides animated units", () => {
    render(<BlurText text="Interfaces that resolve" />)
    const root = screen.getByLabelText("Interfaces that resolve")
    expect(root).toHaveAttribute("data-slot", "blur-text")
    expect(root).toHaveAttribute("data-motion", "reduced")
    const masks = root.querySelectorAll("[data-unit-mask]")
    expect(masks).toHaveLength(3)
    masks.forEach((mask) => expect(mask).toHaveAttribute("aria-hidden"))
  })

  it("splits into per-character masks when asked", () => {
    render(<BlurText text="Kumi UI" split="chars" />)
    const root = screen.getByLabelText("Kumi UI")
    expect(root).toHaveAttribute("data-split", "chars")
    expect(root.querySelectorAll("[data-unit-index]")).toHaveLength(6)
  })

  it("compresses the stagger for long strings instead of trailing off", () => {
    const text = Array.from({ length: 40 }, (_, index) => `w${index}`).join(" ")
    render(<BlurText text={text} />)
    const root = screen.getByLabelText(text)
    expect(root).toHaveAttribute("data-units", "40")
    expect(Number(root.getAttribute("data-stagger"))).toBeLessThanOrEqual(19)
    expect(root.querySelector("[data-unit-index='39']")).toBeTruthy()
  })

  it("marks itself paused on pointer enter and focus, resuming on leave and blur", () => {
    render(<BlurText text="Hold the line" loop />)
    const root = screen.getByLabelText("Hold the line")
    expect(root).not.toHaveAttribute("data-paused")
    fireEvent.mouseEnter(root)
    expect(root).toHaveAttribute("data-paused", "true")
    fireEvent.mouseLeave(root)
    expect(root).not.toHaveAttribute("data-paused")
    fireEvent.focus(root)
    expect(root).toHaveAttribute("data-paused", "true")
    fireEvent.blur(root)
    expect(root).not.toHaveAttribute("data-paused")
  })

  it("renders a stable empty shell for whitespace-only text", () => {
    const { container } = render(<BlurText text="   " />)
    const root = container.querySelector("[data-slot='blur-text']")
    expect(root).toBeTruthy()
    expect(root?.querySelector("[data-unit-mask]")).toBeNull()
  })
})
