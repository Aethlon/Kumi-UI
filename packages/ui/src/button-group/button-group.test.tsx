import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { Button } from "../button/button"
import { ButtonGroup } from "./button-group"
import Example from "./examples/button-group"

describe("ButtonGroup", () => {
  it("renders a labelled group at the given orientation", () => {
    const { container } = render(
      <ButtonGroup orientation="vertical" aria-label="Zoom">
        <Button>+</Button>
      </ButtonGroup>,
    )
    const group = container.querySelector('[role="group"]')
    expect(group?.getAttribute("aria-label")).toBe("Zoom")
    expect(group?.getAttribute("data-orientation")).toBe("vertical")
    expect(group?.className).toContain("flex-col")
    expect(group?.className).toContain("pointer-coarse:[&>*]:min-h-11")
    expect(group?.className).toContain("[&>*:active]:z-10")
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

  it("moves the selected page when a segment is pressed", () => {
    render(<Example />)
    expect(screen.getByRole("button", { name: "1" }).getAttribute("aria-pressed")).toBe("true")

    fireEvent.click(screen.getByRole("button", { name: "2" }))
    expect(screen.getByRole("button", { name: "2" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "1" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByText(/Page 2 \/ 3/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /Next/ }))
    expect(screen.getByText(/Page 3 \/ 3/)).toBeTruthy()
  })
})

/* jsdom reports prefers-reduced-motion: reduce by default; this helper lets a
   test observe the motion-allowed states without touching wall-clock timers. */
function motionEnabled() {
  return vi.spyOn(window, "matchMedia").mockImplementation(
    (query: string) =>
      ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(() => false),
      }) as unknown as MediaQueryList,
  )
}

describe("ButtonGroup living example", () => {
  it("stays static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("static")

    fireEvent.pointerDown(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("pauses on hover when motion is allowed", () => {
    const spy = motionEnabled()
    const { container } = render(<Example />)
    spy.mockRestore()

    const stage = container.querySelector("[data-autoplay]")
    expect(stage?.getAttribute("data-autoplay")).toBe("on")

    fireEvent.pointerEnter(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("paused")

    fireEvent.pointerLeave(stage as Element)
    expect(stage?.getAttribute("data-autoplay")).toBe("on")
  })
})
