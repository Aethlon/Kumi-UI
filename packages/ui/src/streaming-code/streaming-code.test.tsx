import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { StreamingCode } from "./streaming-code"
import { streamingCodeVariants } from "./streaming-code.variants"
import Example from "./examples/streaming-code"

const CODE = "const answer = 42\nconsole.log(answer)"

describe("StreamingCode", () => {
  it("renders the language header and the full code", () => {
    const { container } = render(<StreamingCode code={CODE} language="typescript" />)
    expect(container.querySelector('[data-slot="streaming-code"]')?.getAttribute("data-language")).toBe("typescript")
    expect(screen.getByText("typescript")).toBeTruthy()
    expect(container.textContent).toContain("const answer = 42")
  })

  it("reserves the final height so streamed lines never shift layout", () => {
    const { container } = render(<StreamingCode code={CODE} language="typescript" />)
    const pre = container.querySelector('[data-slot="streaming-code-body"]')
    expect(pre?.getAttribute("data-lines")).toBe("2")
    expect((pre as HTMLElement).style.minHeight).toBe("calc(3.25em + 1.5rem)")
  })

  it("fires onComplete once the reveal settles", async () => {
    const onComplete = vi.fn()
    const { container } = render(<StreamingCode code={CODE} onComplete={onComplete} />)
    await waitFor(() => expect(onComplete).toHaveBeenCalled())
    expect(container.querySelector('[data-slot="streaming-code"]')?.getAttribute("data-complete")).toBe("true")
  })

  it("settles the stream into a completed, non-busy state", async () => {
    const { container } = render(<StreamingCode code={CODE} language="typescript" />)
    const pre = container.querySelector('[data-slot="streaming-code-body"]')
    await waitFor(() => expect(pre?.getAttribute("aria-busy")).toBe("false"))
    expect(pre?.getAttribute("data-complete")).toBe("true")
    const dot = container.querySelector('[data-slot="streaming-code-dot"]')
    expect(dot?.className).not.toContain("s02-breathe")
    expect(screen.getByRole("status").textContent).toBe("typescript code complete")
  })

  it("settles the language label with a keyed fade on change", () => {
    const { container, rerender } = render(<StreamingCode code={CODE} language="typescript" />)
    const first = container.querySelector("[data-language-label]")
    expect(first?.className).toContain("s02-overlay-in")
    rerender(<StreamingCode code={CODE} language="python" />)
    const second = container.querySelector("[data-language-label]")
    expect(second).not.toBe(first)
    expect(second?.textContent).toBe("python")
  })

  it("copy button reports the copy and pops the check", async () => {
    const onCopy = vi.fn()
    const { container } = render(<StreamingCode code={CODE} onCopy={onCopy} />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    await waitFor(() => expect(onCopy).toHaveBeenCalledTimes(1))
    const icon = container.querySelector("[data-copied]")
    expect(icon?.getAttribute("data-copied")).toBe("true")
    expect(icon?.querySelector(".s02-check-pop")).toBeTruthy()
  })

  it("hides the header when showHeader is false", () => {
    render(<StreamingCode code={CODE} language="python" showHeader={false} />)
    expect(screen.queryByRole("button", { name: "Copy code" })).toBeNull()
    expect(screen.queryByText("python")).toBeNull()
  })

  it("variant classes keep the /35 hairline and no bold", () => {
    const classes = streamingCodeVariants({ size: "sm" })
    expect(classes).toContain("border-border/35")
    expect(classes).not.toContain("font-bold")
  })

  it("example autoplay stays static under reduced motion (jsdom default)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector("[data-autoplay]")?.getAttribute("data-autoplay")).toBe("static")
  })

  it("example autoplay pauses on hover and hands over on interaction", () => {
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

  it("example language switcher replays with the new snippet", async () => {
    const { container } = render(<Example />)
    expect(container.textContent).toContain("greet")
    fireEvent.click(screen.getByRole("button", { name: "Python" }))
    await waitFor(() => expect(container.textContent).toContain("print"))
  })
})
