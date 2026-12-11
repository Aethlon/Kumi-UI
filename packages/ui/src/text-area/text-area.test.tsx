import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TextArea } from "./text-area"
import Example from "./examples/text-area"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("text-area", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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
})

describe("TextArea interactions", () => {
  it("toggles the expanded height with aria-expanded and a 44px target", () => {
    const { container } = render(<TextArea label="Notes" defaultValue="hello" />)
    const button = screen.getByRole("button", { name: "Expand editor height" })
    expect(button.getAttribute("aria-expanded")).toBe("false")
    expect(button.className).toContain("min-h-11")
    fireEvent.click(button)
    expect(screen.getByRole("button", { name: "Compact editor height" }).getAttribute("aria-expanded")).toBe("true")
    expect(container.querySelector('[data-slot="text-area"]')?.getAttribute("data-expanded")).toBe("true")
  })

  it("marks the count near the limit with an amber readout", () => {
    const { container } = render(<TextArea label="Notes" defaultValue="123456789" maxLength={10} />)
    const count = container.querySelector('[data-slot="text-area-count"]')
    expect(count?.getAttribute("data-count")).toBe("9")
    expect(count?.getAttribute("data-near-limit")).toBe("true")
    expect(count?.className).toContain("text-rx-amber")
  })

  it("shows a printed Sent status after Cmd/Ctrl+Enter, then settles", () => {
    vi.useFakeTimers()
    const onSubmit = vi.fn()
    const { container } = render(<TextArea label="Notes" defaultValue="hi" onSubmit={onSubmit} />)
    fireEvent.keyDown(screen.getByLabelText("Notes"), { key: "Enter", ctrlKey: true })
    expect(onSubmit).toHaveBeenCalledWith("hi")
    const sent = container.querySelector('[data-slot="text-area-submitted"]')
    expect(sent?.textContent).toContain("Sent")
    expect(sent?.className).toContain("s02-pop-in")
    act(() => {
      vi.advanceTimersByTime(1600)
    })
    expect(container.querySelector('[data-slot="text-area-submitted"]')).toBeNull()
  })
})
