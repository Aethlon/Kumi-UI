import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { estimateTokens, TokenCount } from "./token-count"
import Example from "./examples/token-count"

describe("token-count", () => {
  it("renders the example", () => {
    render(<Example />)
    expect(screen.getByLabelText("Prompt")).toBeTruthy()
    expect(screen.getByText(/tokens/)).toBeTruthy()
  })

  it("pins the living example under reduced motion (jsdom stub)", () => {
    const { container } = render(<Example />)
    expect(container.querySelector('[data-living="static"]')).toBeTruthy()
  })

  it("estimates tokens deterministically", () => {
    expect(estimateTokens("")).toBe(0)
    expect(estimateTokens("hello world")).toBe(3)
    expect(estimateTokens("aaaa")).toBe(1)
  })

  it("updates readout and reports tokens to onChange", () => {
    const onChange = vi.fn()
    render(<TokenCount value="" onChange={onChange} maxTokens={10} label="Draft" />)
    fireEvent.change(screen.getByLabelText("Draft"), {
      target: { value: "hello world again" },
    })
    expect(onChange).toHaveBeenCalledWith("hello world again", expect.any(Number))
  })

  it("flags over-budget readout-only mode", () => {
    render(<TokenCount showInput={false} tokens={120} maxTokens={100} />)
    expect(screen.getByText(/~120 tokens/)).toBeTruthy()
    expect(screen.getByText(/20 over/)).toBeTruthy()
  })

  it("crosses ok → warn → over as state attributes, not just colour", () => {
    const { container, rerender } = render(<TokenCount showInput={false} tokens={10} maxTokens={100} />)
    const root = container.querySelector('[data-slot="token-count"]')
    const notice = () => container.querySelector('[data-slot="token-count-notice"]')
    expect(root?.getAttribute("data-state")).toBe("ok")
    expect(root?.getAttribute("data-tokens")).toBe("10")
    expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe("10 of 100 tokens")
    expect(notice()?.className).toContain("[grid-template-rows:0fr]")

    rerender(<TokenCount showInput={false} tokens={90} maxTokens={100} />)
    expect(root?.getAttribute("data-state")).toBe("warn")
    expect(notice()?.className).toContain("[grid-template-rows:1fr]")
    expect(screen.getByText(/Near the 100 token limit/)).toBeTruthy()
    expect(container.querySelector('[data-slot="token-count-bar"]')?.className).toContain("bg-rx-amber")

    rerender(<TokenCount showInput={false} tokens={120} maxTokens={100} />)
    expect(root?.getAttribute("data-state")).toBe("over")
    expect(container.querySelector('[data-slot="token-count-bar"]')?.className).toContain("bg-rx-rose")
    expect(screen.getByText(/Over budget by 20 tokens/)).toBeTruthy()
  })

  it("marks the field invalid when over budget", () => {
    render(<TokenCount label="Budgeted" tokens={120} maxTokens={100} />)
    expect(screen.getByLabelText("Budgeted").getAttribute("aria-invalid")).toBe("true")
  })
})
