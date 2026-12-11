import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ThreadList } from "./thread-list"
import Example from "./examples/thread-list"

const THREADS = [
  {
    id: "a",
    author: "Maya Chen",
    text: "Ship tonight.",
    time: "09:41",
    replies: [{ author: "Jonas Berg", text: "Build is green.", time: "09:44" }],
  },
  { id: "b", author: "Priya Nair", text: "No replies here.", time: "10:03" },
]

describe("ThreadList", () => {
  it("renders threads with the first reply thread expanded by default", () => {
    const { container } = render(<ThreadList threads={THREADS} />)
    expect(container.querySelector('[data-slot="thread-list"]')).toBeTruthy()
    expect(screen.getByText("Build is green.")).toBeTruthy()
    const region = container.querySelector('[data-slot="thread-list-replies"]')
    expect(region?.getAttribute("data-open")).toBe("true")
    expect(region?.className).toContain("[grid-template-rows:1fr]")
  })

  it("toggles replies with staged grid state and inert collapse", () => {
    const { container } = render(<ThreadList threads={THREADS} />)
    const toggle = screen.getByRole("button", { expanded: true })
    const region = container.querySelector('[data-slot="thread-list-replies"]')
    expect(toggle.className).toContain("min-h-11")
    expect(toggle.className).toContain("active:scale-[0.98]")
    expect(toggle.getAttribute("aria-controls")).toBe(region?.id)
    expect(region?.hasAttribute("inert")).toBe(false)

    fireEvent.click(toggle)
    expect(screen.getByRole("button", { expanded: false })).toBeTruthy()
    expect(region?.getAttribute("data-open")).toBeNull()
    expect(region?.className).toContain("[grid-template-rows:0fr]")
    expect(region?.className).toContain("opacity-0")
    expect(region?.hasAttribute("inert")).toBe(true)
    // The replies stay mounted for the exit tween; inert removes them from AT.
    expect(screen.getByText("Build is green.")).toBeTruthy()
  })

  it("expands again from the collapsed state", () => {
    const { container } = render(<ThreadList threads={THREADS} defaultExpandedIds={[]} />)
    expect(screen.getByRole("button", { expanded: false })).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { expanded: false }))
    expect(screen.getByRole("button", { expanded: true })).toBeTruthy()
    expect(
      container.querySelector('[data-slot="thread-list-replies"]')?.getAttribute("data-open"),
    ).toBe("true")
  })

  it("omits the toggle and region for threads without replies", () => {
    const { container } = render(<ThreadList threads={[THREADS[1] as (typeof THREADS)[number]]} />)
    expect(screen.queryByRole("button")).toBeNull()
    expect(container.querySelector('[data-slot="thread-list-replies"]')).toBeNull()
  })
})

describe("ThreadListExample", () => {
  it("autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/expanded: Maya Chen$/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
  })

  it("autoplay pauses on hover and hands over on interaction", () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({
      ...original(query),
      matches: false,
    })) as typeof window.matchMedia
    try {
      const { container } = render(<Example />)
      const stage = container.querySelector("[data-autoplay]")
      expect(stage?.getAttribute("data-autoplay")).toBe("on")
      fireEvent.mouseEnter(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("paused")
      fireEvent.mouseLeave(stage as Element)
      fireEvent.pointerDown(stage as Element)
      expect(stage?.getAttribute("data-autoplay")).toBe("handed-over")
    } finally {
      window.matchMedia = original
    }
  })

  it("reply toggle still works after handover", () => {
    render(<Example />)
    const toggle = screen.getAllByRole("button", { expanded: true })[0] as HTMLElement
    fireEvent.click(toggle)
    expect(screen.getByText(/expanded: none/)).toBeTruthy()
  })
})
