import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { AssistantMessage } from "./assistant-message"
import { assistantMessageVariants } from "./assistant-message.variants"
import Example from "./examples/assistant-message"

/* jsdom reports prefers-reduced-motion: reduce by default (tests/setup.ts),
   which parks every autoplay loop; this helper observes the motion-allowed
   states instead. */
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


describe("AssistantMessage", () => {
  it("renders author, time, text and meta", () => {
    const { container } = render(
      <AssistantMessage time="08:41" meta="1.2s · 3 sources">
        Scored 128 chunks
      </AssistantMessage>,
    )
    expect(container.querySelector('[data-slot="assistant-message"]')).toBeTruthy()
    expect(screen.getByText("Scored 128 chunks")).toBeTruthy()
    expect(screen.getByText("08:41")).toBeTruthy()
    expect(screen.getByText("1.2s · 3 sources")).toBeTruthy()
  })

  it("marks streaming state on the root", () => {
    const { container } = render(<AssistantMessage streaming>Working</AssistantMessage>)
    expect(container.querySelector('[data-slot="assistant-message"]')?.getAttribute("data-streaming")).toBe("true")
  })

  it("exposes variants", () => {
    expect(assistantMessageVariants({ variant: "quiet" })).toContain("text-muted-foreground")
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("AssistantMessageExample", () => {
  it("finishes as the loop advances and carries a printed streaming word", () => {
    motionEnabled()
    vi.useFakeTimers()
    render(<Example />)
    expect(screen.getByText("scoring relevance")).toBeTruthy()
    expect(screen.getByText("Streaming")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("1.2s · 3 sources")).toBeTruthy()
    expect(screen.queryByText("Streaming")).toBeNull()
  })

  it("hands over permanently on the first pointer interaction", () => {
    motionEnabled()
    const { container } = render(<Example />)
    const host = container.querySelector("[data-autoplay]")
    expect(host?.getAttribute("data-autoplay")).toBe("on")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
