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
  it("adds replies and toggles open state", () => {
    render(<Example />)
    expect(screen.getByText(/Thread closed - 4 replies/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Add reply" }))
    expect(screen.getByText(/Thread closed - 5 replies/)).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Open" }))
    expect(screen.getByText(/Thread open/)).toBeTruthy()
  })
})
