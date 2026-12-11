import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatHeader } from "./chat-header"
import { chatHeaderVariants } from "./chat-header.variants"
import Example from "./examples/chat-header"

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


describe("ChatHeader", () => {
  it("renders title, subtitle and presence", () => {
    const { container } = render(
      <ChatHeader title="Design ops" subtitle="4 members" presence="online" />,
    )
    const root = container.querySelector('[data-slot="chat-header"]')
    expect(root?.getAttribute("data-presence")).toBe("online")
    expect(screen.getByText("Design ops")).toBeTruthy()
    expect(screen.getByText("4 members")).toBeTruthy()
    expect(screen.getByText("Online")).toBeTruthy()
  })

  it("fires the back handler from the leading button", () => {
    const onBack = vi.fn()
    render(<ChatHeader title="Room" onBack={onBack} />)
    fireEvent.click(screen.getByRole("button", { name: "Back" }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })

  it("exposes variants", () => {
    expect(chatHeaderVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatHeaderVariants({ size: "sm" })).toContain("py-2")
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatHeaderExample", () => {
  it("advances presence as the loop steps", () => {
    motionEnabled()
    vi.useFakeTimers()
    render(<Example />)
    expect(screen.getByText("Online")).toBeTruthy()

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(screen.getByText("Away")).toBeTruthy()
  })

  it("reports header actions and hands over on interaction", () => {
    motionEnabled()
    const { container } = render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Voice call" }))
    expect(screen.getByText("Voice call")).toBeTruthy()

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })

  it("tweens the presence dot color on change", () => {
    const { container } = render(<ChatHeader title="Room" presence="online" />)
    const dot = Array.from(container.querySelectorAll("span")).find((el) =>
      el.className.includes("bg-rx-emerald"),
    )
    expect(dot?.className).toContain("transition-[background-color]")
    expect(dot?.className).toContain("motion-reduce:transition-none")
  })
})
