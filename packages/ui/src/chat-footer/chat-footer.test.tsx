import { act, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ChatFooter } from "./chat-footer"
import { chatFooterVariants } from "./chat-footer.variants"
import Example from "./examples/chat-footer"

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


describe("ChatFooter", () => {
  it("renders composer content and hint", () => {
    const { container } = render(
      <ChatFooter hint="Enter to send">
        <span>Composer slot</span>
      </ChatFooter>,
    )
    expect(container.querySelector('[data-slot="chat-footer"]')).toBeTruthy()
    expect(screen.getByText("Composer slot")).toBeTruthy()
    expect(screen.getByText("Enter to send")).toBeTruthy()
  })

  it("exposes variants", () => {
    expect(chatFooterVariants({ variant: "borderless" })).toContain("bg-transparent")
    expect(chatFooterVariants({ size: "sm" })).toContain("pt-2")
    expect(chatFooterVariants({ size: "sm" })).toContain("safe-area-inset-bottom")
    expect(chatFooterVariants({ size: "md" })).toContain("safe-area-inset-bottom")
  })

  it("tweens background and border on variant change", () => {
    expect(chatFooterVariants({})).toContain("transition-[background-color,border-color]")
    expect(chatFooterVariants({})).toContain("motion-reduce:transition-none")
  })
})

afterEach(() => {
  vi.useRealTimers()
  vi.restoreAllMocks()
})

describe("ChatFooterExample", () => {
  it("reports send state", () => {
    render(<Example />)
    fireEvent.click(screen.getByRole("button", { name: "Send" }))
    expect(screen.getByText("sent · just now")).toBeTruthy()
  })

  it("toggles the borderless variant as the loop steps and hands over on interaction", () => {
    motionEnabled()
    vi.useFakeTimers()
    const { container } = render(<Example />)
    const footer = container.querySelector('[data-slot="chat-footer"]')
    expect(footer?.className).toContain("bg-card")

    act(() => {
      vi.advanceTimersByTime(2600)
    })
    expect(footer?.className).toContain("bg-transparent")

    const host = container.querySelector("[data-autoplay]")
    fireEvent.pointerDown(host as Element)
    expect(host?.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
