import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { GeneratedTextCard } from "./generated-text-card"
import Example from "./examples/generated-text-card"

const FIRST = "Alpha beta gamma delta"
const SECOND = "One two three four five six seven"
const THIRD = "Red orange yellow green blue"

describe("GeneratedTextCard", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container.querySelectorAll('[data-slot="generated-text-card"]').length).toBe(2)
    expect(container.textContent).toContain("Release summary")
    expect(container.textContent).toContain("consolidated the release notes")
    expect(container.textContent).toContain("No draft yet")
  })

  it("renders the header, streaming body, and derived footer meta", () => {
    const { container } = render(<GeneratedTextCard text={FIRST} />)

    expect(screen.getByText("Generated text")).toBeTruthy()
    expect(screen.getByText("AI")).toBeTruthy()
    expect(container.textContent).toContain(FIRST)
    expect(screen.getByText(/4 words · 1 min read · 6 tokens/)).toBeTruthy()
    expect(screen.getByRole("button", { name: /copy/i })).toBeTruthy()
    expect(screen.getByRole("button", { name: /regenerate/i })).toBeTruthy()
  })

  it("applies the quiet variant and compact size", () => {
    const { container } = render(
      <GeneratedTextCard text={FIRST} variant="quiet" size="sm" title="Draft" />,
    )
    const card = container.querySelector('[data-slot="generated-text-card"]')
    expect(card?.getAttribute("data-variant")).toBe("quiet")
    expect(card?.getAttribute("data-size")).toBe("sm")
    expect(card?.className).toContain("bg-background")
    expect(card?.className).toContain("p-3")
  })

  it("regenerate cycles through texts and restarts the stream", async () => {
    const onRegenerate = vi.fn()
    const { container } = render(
      <GeneratedTextCard texts={[FIRST, SECOND, THIRD]} onRegenerate={onRegenerate} />,
    )
    const card = () => container.querySelector('[data-slot="generated-text-card"]')

    expect(card()?.getAttribute("data-cycle")).toBe("0")
    expect(card()?.getAttribute("data-stream-run")).toBe("0")
    expect(screen.getByText(/4 words · 1 min read/)).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: /regenerate/i }))
    await waitFor(() => expect(card()?.getAttribute("data-cycle")).toBe("1"))
    expect(card()?.getAttribute("data-stream-run")).toBe("1")
    expect(container.textContent).toContain(SECOND)
    expect(container.textContent).not.toContain(FIRST)
    expect(screen.getByText(/7 words · 1 min read/)).toBeTruthy()
    expect(onRegenerate).toHaveBeenCalledWith(1, SECOND)

    fireEvent.click(screen.getByRole("button", { name: /regenerate/i }))
    await waitFor(() => expect(card()?.getAttribute("data-cycle")).toBe("2"))
    expect(container.textContent).toContain(THIRD)

    fireEvent.click(screen.getByRole("button", { name: /regenerate/i }))
    await waitFor(() => expect(card()?.getAttribute("data-cycle")).toBe("0"))
    expect(container.textContent).toContain(FIRST)
    expect(onRegenerate).toHaveBeenCalledTimes(3)
  })

  it("regenerate replays a single text by advancing the stream run", async () => {
    const { container } = render(<GeneratedTextCard text={FIRST} />)
    const card = container.querySelector('[data-slot="generated-text-card"]')

    fireEvent.click(screen.getByRole("button", { name: /regenerate/i }))

    await waitFor(() => expect(card?.getAttribute("data-stream-run")).toBe("1"))
    expect(card?.getAttribute("data-cycle")).toBe("0")
    expect(container.textContent).toContain(FIRST)
  })

  it("copy flips its label to Copied and writes the current text", async () => {
    const writeText = vi.fn(async () => undefined)
    const onCopy = vi.fn()
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText },
    })
    render(<GeneratedTextCard texts={[FIRST, SECOND]} onCopy={onCopy} />)

    fireEvent.click(screen.getByRole("button", { name: /^copy$/i }))

    expect(await screen.findByRole("button", { name: /copied/i })).toBeTruthy()
    expect(writeText).toHaveBeenCalledWith(FIRST)
    expect(onCopy).toHaveBeenCalledWith(FIRST)
  })

  it("disables copy for empty text and both actions when disabled", () => {
    const { rerender } = render(<GeneratedTextCard texts={[]} />)
    expect(
      screen.getByRole("button", { name: /copy/i }).hasAttribute("disabled"),
    ).toBe(true)
    expect(
      screen.getByRole("button", { name: /regenerate/i }).hasAttribute("disabled"),
    ).toBe(true)

    rerender(<GeneratedTextCard text={FIRST} disabled />)
    expect(
      screen.getByRole("button", { name: /copy/i }).hasAttribute("disabled"),
    ).toBe(true)
    expect(
      screen.getByRole("button", { name: /regenerate/i }).hasAttribute("disabled"),
    ).toBe(true)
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

describe("Generated Text Card living example", () => {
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

describe("GeneratedTextCard interaction upgrade", () => {
  it("gives Copy and Regenerate 44px touch heights", () => {
    render(<Example />)
    expect(screen.getAllByRole("button", { name: /^copy$/i })[0]?.className).toContain("min-h-11")
    expect(screen.getAllByRole("button", { name: /regenerate/i })[0]?.className).toContain("min-h-11")
  })
})
