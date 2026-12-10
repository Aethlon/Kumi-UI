import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { SplitButton } from "./split-button"
import Example from "./examples/split-button"

describe("split-button", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
    expect(screen.getByRole("button", { name: "Deploy relay" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "More actions" })).toBeTruthy()
  })

  it("rotates the chevron with the menu state and keeps a coarse touch target", () => {
    render(<SplitButton label="Deploy" items={[{ label: "Staging" }]} />)
    const trigger = screen.getByRole("button", { name: "More actions" })
    expect(trigger.className).toContain("pointer-coarse:min-h-11")
    const chevron = trigger.querySelector("svg")
    expect(chevron?.getAttribute("class")).toContain(
      "group-data-[popup-open]/split-trigger:rotate-180",
    )
  })

  it("disables the menu trigger when there are no items", () => {
    render(<SplitButton label="Deploy" items={[]} />)
    const trigger = screen.getByRole("button", { name: "More actions" }) as HTMLButtonElement
    expect(trigger.disabled).toBe(true)
  })

  it("hands its living loop over after interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-autoplay]")
    expect(root?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(screen.getByRole("button", { name: "Deploy relay" }))
    expect(root?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
