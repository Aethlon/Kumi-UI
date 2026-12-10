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
    expect(screen.getByText(/Left to right/)).toBeTruthy()
  })

  it("flips the example to RTL from the keyboard and hands the loop over", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector('[data-autoplay]') as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    const group = screen.getByRole("group", { name: /Reading direction demo/ })
    fireEvent.keyDown(group, { key: "Enter" })
    expect(container.querySelector('[data-slot="direction"]')?.getAttribute("dir")).toBe("rtl")
    expect(screen.getByText(/Right to left/)).toBeTruthy()
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
