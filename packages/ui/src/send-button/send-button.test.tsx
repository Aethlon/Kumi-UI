import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { SendButton } from "./send-button"
import Example from "./examples/send-button"

describe("send-button", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="send-button"]').length).toBeGreaterThanOrEqual(3)
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })

  it("crossfades send and stop states in one control", () => {
    const onSend = vi.fn()
    const onStop = vi.fn()
    const { container, rerender } = render(<SendButton onSend={onSend} onStop={onStop} />)
    const send = screen.getByRole("button", { name: "Send message" })
    expect(send.getAttribute("data-state")).toBe("send")
    const layers = container.querySelectorAll('[data-slot="send-button"] > span')
    expect(layers[0].className).toContain("opacity-100")
    expect(layers[1].className).toContain("opacity-0")
    fireEvent.click(send)
    expect(onSend).toHaveBeenCalledTimes(1)

    rerender(<SendButton onSend={onSend} onStop={onStop} state="stop" />)
    const stop = screen.getByRole("button", { name: "Stop generating" })
    expect(stop.getAttribute("data-state")).toBe("stop")
    expect(layers[0].className).toContain("opacity-0")
    fireEvent.click(stop)
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("keeps press feedback, 44px touch targets and reduced-motion end states", () => {
    render(<SendButton />)
    const button = screen.getByRole("button", { name: "Send message" })
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("max-sm:min-h-11")
    expect(button.className).toContain("motion-reduce:transition-none")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(screen.getAllByLabelText("Message")[0])
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
