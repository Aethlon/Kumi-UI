import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { RunControls } from "./run-controls"
import Example from "./examples/run-controls"

describe("run-controls", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-slot="run-controls"]')).toBeTruthy()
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

  it("stops and resumes with a tweened state swap", () => {
    const { container } = render(<RunControls initialState="running" />)
    const root = container.querySelector('[data-slot="run-controls"]')
    expect(root?.getAttribute("data-state")).toBe("running")
    fireEvent.click(screen.getByRole("button", { name: "Stop" }))
    expect(root?.getAttribute("data-state")).toBe("stopped")
    const resume = screen.getByRole("button", { name: "Resume" })
    expect(resume.className).toContain("s02-tooltip-in")
    expect(resume.className).toContain("motion-reduce:animate-none")
    fireEvent.click(resume)
    expect(root?.getAttribute("data-state")).toBe("running")
    expect(screen.getByRole("button", { name: "Stop" })).toBeTruthy()
  })

  it("moves the mode indicator with press feedback and 44px targets", () => {
    render(<RunControls initialMode="act" />)
    const chat = screen.getByRole("button", { name: "chat" })
    expect(chat.getAttribute("aria-pressed")).toBe("false")
    expect(chat.className).toContain("active:scale-[0.98]")
    expect(chat.className).toContain("max-sm:min-h-11")
    expect(chat.className).toContain("motion-reduce:transition-none")
    fireEvent.click(chat)
    expect(chat.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByRole("button", { name: "act" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("staggers queued instructions into a live list", () => {
    render(<RunControls />)
    fireEvent.change(screen.getByLabelText("Steer or queue prompt"), {
      target: { value: "check the relay logs" },
    })
    fireEvent.click(screen.getByRole("button", { name: "Queue" }))
    const chip = screen.getByText(/QUEUED: check the relay logs/)
    expect(chip.closest("ul")?.className).toContain("s02-list-in")
    expect(chip.closest("ul")?.getAttribute("aria-live")).toBe("polite")
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-autoplay="static"]')).toBeTruthy()
    fireEvent.pointerDown(container.querySelector('[data-slot="run-controls"]') as HTMLElement)
    expect(container.querySelector('[data-autoplay="handed-over"]')).toBeTruthy()
  })
})
