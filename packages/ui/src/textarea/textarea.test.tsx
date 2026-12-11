import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { Textarea } from "./textarea"
import Example from "./examples/textarea"

const Story = () => <Example />

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("textarea", () => {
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

describe("Textarea", () => {
  it("carries eased hover/focus states, a 44px+ height, and a destructive invalid ring", () => {
    render(<Textarea aria-label="Note" aria-invalid placeholder="Write" />)
    const el = screen.getByLabelText("Note")
    expect(el.className).toContain("min-h-16")
    expect(el.className).toContain("var(--ease-snappy)")
    expect(el.className).toContain("focus-visible:ring-3")
    expect(el.className).toContain("focus-visible:ring-ring/50")
    expect(el.className).toContain("motion-reduce:transition-none")
    expect(el.className).toContain("overscroll-contain")
    expect(el.className).toContain("aria-invalid:ring-destructive/40")
    fireEvent.change(el, { target: { value: "hello" } })
    expect((el as HTMLTextAreaElement).value).toBe("hello")
  })

  it("stays static under the reduced-motion test setup, then hands over on interaction", () => {
    vi.useFakeTimers()
    const { container } = render(<Story />)
    const note = screen.getByLabelText("Operator note") as HTMLTextAreaElement
    const stage = container.firstElementChild as HTMLElement
    // jsdom setup mocks prefers-reduced-motion: the loop must not run.
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    const first = note.value
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(note.value).toBe(first)
    fireEvent.pointerDown(note)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(note.value).toBe(first)
  })
})
