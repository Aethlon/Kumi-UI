import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ContentFrame } from "./content-frame"
import Example from "./examples/content-frame"

afterEach(() => {
  vi.useRealTimers()
})

describe("ContentFrame", () => {
  it("renders the example with title wired to aria-labelledby", () => {
    const { container } = render(<Example />)
    const frame = container.querySelector('[data-slot="content-frame"]')
    expect(frame?.getAttribute("data-width")).toBe("prose")
    const heading = screen.getByRole("heading", { name: "Relay routing, quietly rebuilt" })
    expect(frame?.getAttribute("aria-labelledby")).toBe(heading.id)
    expect(screen.getByText(/Changelog/i)).toBeTruthy()
  })

  it("starts collapsed and expands from the read-more toggle", () => {
    render(<Example />)
    expect(screen.queryByText(/Expanded sections stay/)).toBeNull()
    const toggle = screen.getByRole("button", { name: "Read more" })
    expect(toggle.getAttribute("aria-expanded")).toBe("false")
    fireEvent.click(toggle)
    expect(screen.getByText(/Expanded sections stay/)).toBeTruthy()
    expect(screen.getByRole("button", { name: "Read less" })).toBeTruthy()
  })

  it("wires the toggle to the body with aria-controls", () => {
    render(<Example />)
    const toggle = screen.getByRole("button", { name: "Read more" })
    fireEvent.click(toggle)
    expect(document.getElementById(toggle.getAttribute("aria-controls")!)).toBeTruthy()
  })

  it("stages the collapse: data-closed while the body is still mounted, then unmount", () => {
    vi.useFakeTimers()
    const { container } = render(
      <ContentFrame collapsible title="Reveal">
        Body copy
      </ContentFrame>,
    )
    fireEvent.click(screen.getByRole("button", { name: "Read less" }))
    const reveal = container.querySelector('[data-slot="content-frame-reveal"]') as HTMLElement
    expect(reveal.hasAttribute("data-closed")).toBe(true)
    expect(reveal.className).toContain("[grid-template-rows:0fr]")
    expect(screen.getByText("Body copy")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(screen.queryByText("Body copy")).toBeNull()
  })

  it("living example is static under reduced motion and hands over on interaction", () => {
    const { container } = render(<Example />)
    const stage = container.firstElementChild as HTMLElement
    expect(stage.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("renders children immediately when not collapsible", () => {
    render(<ContentFrame title="Note">Body copy</ContentFrame>)
    expect(screen.getByText("Body copy")).toBeTruthy()
    expect(screen.queryByRole("button", { name: /Read/ })).toBeNull()
  })

  it("applies the wide reading width", () => {
    const { container } = render(<ContentFrame width="wide" title="Wide" />)
    const frame = container.querySelector('[data-slot="content-frame"]')
    expect(frame?.className).toContain("max-w-4xl")
  })
})
