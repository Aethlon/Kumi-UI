import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { DirectionProvider, flipDirection, useDirection } from "./direction"
import Example from "./examples/direction"

function Probe() {
  const { dir, setDir } = useDirection()
  return (
    <div>
      <span>dir is {dir}</span>
      <button type="button" onClick={() => setDir("rtl")}>
        To RTL
      </button>
      <button type="button" onClick={() => setDir(flipDirection(dir))}>
        Flip
      </button>
    </div>
  )
}

describe("Direction", () => {
  it("renders its canonical example in LTR", () => {
    const { container } = render(<Example />)
    const wrapper = container.querySelector('[data-slot="direction"]')
    expect(wrapper?.getAttribute("dir")).toBe("ltr")
    expect(screen.getByText(/dir \/ ltr/)).toBeTruthy()
  })

  it("switches the example to RTL from the toggle", () => {
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Right to left" }))
    expect(container.querySelector('[data-slot="direction"]')?.getAttribute("dir")).toBe("rtl")
    expect(screen.getByText(/dir \/ rtl/)).toBeTruthy()
  })

  it("exposes and updates direction through useDirection", () => {
    const onDirChange = vi.fn()
    render(
      <DirectionProvider onDirChange={onDirChange}>
        <Probe />
      </DirectionProvider>,
    )
    expect(screen.getByText("dir is ltr")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "To RTL" }))
    expect(screen.getByText("dir is rtl")).toBeTruthy()
    expect(onDirChange).toHaveBeenCalledWith("rtl")
    fireEvent.click(screen.getByRole("button", { name: "Flip" }))
    expect(screen.getByText("dir is ltr")).toBeTruthy()
  })

  it("honors a controlled dir", () => {
    const { container } = render(
      <DirectionProvider dir="rtl">
        <span>Controlled</span>
      </DirectionProvider>,
    )
    expect(container.querySelector('[data-slot="direction"]')?.getAttribute("dir")).toBe("rtl")
  })

  it("flips directions", () => {
    expect(flipDirection("ltr")).toBe("rtl")
    expect(flipDirection("rtl")).toBe("ltr")
  })
})
