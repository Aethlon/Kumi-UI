import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ThreadDivider } from "./thread-divider"
import { threadDividerFallbackVariants, threadDividerVariants } from "./thread-divider.variants"
import Example from "./examples/thread-divider"

afterEach(cleanup)

const PEOPLE = [
  { name: "Miko Tanaka", tone: "sky" as const },
  { name: "Keropunk", tone: "emerald" as const },
  { name: "Yuki Oni", tone: "rose" as const },
  { name: "Ada Lovelace", tone: "amber" as const },
]

describe("ThreadDivider", () => {
  it("renders reply count, participants and last-active", () => {
    render(<ThreadDivider label="Launch plan" replyCount={4} participants={PEOPLE} lastActive="2M AGO" />)
    const divider = screen.getByRole("separator")
    expect(divider.getAttribute("aria-label")).toContain("4 replies")
    expect(screen.getByText("Launch plan")).toBeTruthy()
    expect(screen.getByText(/4 participants|4 replies/)).toBeTruthy()
  })

  it("folds extra participants into a +N count", () => {
    const { container } = render(<ThreadDivider participants={PEOPLE} maxParticipants={2} />)
    expect(container.textContent).toContain("+2")
  })

  it("uses singular wording for one reply", () => {
    render(<ThreadDivider replyCount={1} />)
    expect(screen.getByText("1 reply")).toBeTruthy()
  })

  it("calls onOpen from the open button", () => {
    const onOpen = vi.fn()
    render(<ThreadDivider label="Launch plan" onOpen={onOpen} />)
    fireEvent.click(screen.getByRole("button", { name: "Open thread Launch plan" }))
    expect(onOpen).toHaveBeenCalledTimes(1)
  })

  it("exposes token-only variants", () => {
    expect(threadDividerVariants({ variant: "quiet" })).toContain("text-muted-foreground")
    expect(threadDividerFallbackVariants({ tone: "sky" })).toContain("bg-rx-sky/15")
  })
})

describe("ThreadDividerExample", () => {
  it("toggles open state from the divider button and hands the loop over", () => {
    const { container } = render(<Example />)
    expect(screen.getByText(/Thread closed - 4 replies/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "static",
    )
    fireEvent.click(screen.getByRole("button", { name: "Open thread Launch plan" }))
    expect(screen.getByText(/Thread open - 4 replies/)).toBeTruthy()
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe(
      "handed-over",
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

  it("exposes reply and participant counts as data state", () => {
    const { container, rerender } = render(
      <ThreadDivider label="Launch plan" replyCount={4} participants={PEOPLE} />,
    )
    const divider = container.querySelector('[data-slot="thread-divider"]')
    expect(divider?.getAttribute("data-replies")).toBe("4")
    expect(divider?.getAttribute("data-participants")).toBe("4")
    const first = screen.getByText("4 replies")
    rerender(<ThreadDivider label="Launch plan" replyCount={7} participants={PEOPLE} />)
    expect(divider?.getAttribute("data-replies")).toBe("7")
    const next = screen.getByText("7 replies")
    expect(next).not.toBe(first)
    expect(next.className).toContain("motion-reduce:animate-none")
  })
})
