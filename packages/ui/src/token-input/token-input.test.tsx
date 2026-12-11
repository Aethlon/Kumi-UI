import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { TokenInput } from "./token-input"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

describe("TokenInput", () => {
  it("adds a token on Enter", () => {
    const onTokensChange = vi.fn()
    render(<TokenInput label="Tokens" defaultTokens={[]} onTokensChange={onTokensChange} />)
    const input = screen.getByLabelText("Tokens")
    fireEvent.change(input, { target: { value: "alpha" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(onTokensChange).toHaveBeenCalledWith(["alpha"])
  })

  it("pops the last token on Backspace with an empty draft", () => {
    const onTokensChange = vi.fn()
    render(<TokenInput label="Tokens" defaultTokens={["a", "b"]} onTokensChange={onTokensChange} />)
    fireEvent.keyDown(screen.getByLabelText("Tokens"), { key: "Backspace" })
    expect(onTokensChange).toHaveBeenCalledWith(["a"])
  })

  it("removes a token via its chip button", () => {
    render(<TokenInput label="Tokens" defaultTokens={["keep", "drop"]} />)
    fireEvent.click(screen.getByRole("button", { name: "Remove drop" }))
    expect(screen.queryByText("drop")).toBeNull()
  })
})

describe("TokenInput micro-interactions", () => {
  it("shakes once when committing only duplicates, then settles", () => {
    vi.useFakeTimers()
    const onTokensChange = vi.fn()
    const { container } = render(<TokenInput label="Tokens" defaultTokens={["alpha"]} onTokensChange={onTokensChange} />)
    const root = container.querySelector('[data-slot="token-input"]') as HTMLElement
    const input = screen.getByLabelText("Tokens")
    fireEvent.change(input, { target: { value: "alpha" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(root.getAttribute("data-shaking")).toBe("true")
    expect(onTokensChange).toHaveBeenCalledWith(["alpha"])
    act(() => {
      vi.advanceTimersByTime(200)
    })
    expect(root.getAttribute("data-shaking")).toBeNull()
  })

  it("pops minted chips in and pops the count when it changes", () => {
    const { container, rerender } = render(<TokenInput label="Tokens" tokens={["a"]} />)
    expect(container.querySelector('[data-slot="chip"]')?.className).toContain("s02-pop-in")
    const count = () => container.querySelector('[data-slot="token-input-count"]')
    expect(count()?.getAttribute("data-count")).toBe("1")
    rerender(<TokenInput label="Tokens" tokens={["a", "b"]} />)
    expect(count()?.getAttribute("data-count")).toBe("2")
    expect(count()?.firstElementChild?.className).toContain("s02-pop-in")
  })

  it("turns the count amber at the cap and shakes on an over-cap commit", () => {
    vi.useFakeTimers()
    const { container } = render(<TokenInput label="Tokens" defaultTokens={["a", "b"]} maxTokens={2} />)
    const root = container.querySelector('[data-slot="token-input"]')
    expect(root?.getAttribute("data-at-max")).toBe("true")
    const count = container.querySelector('[data-slot="token-input-count"]')
    expect(count?.getAttribute("data-at-max")).toBe("true")
    expect(count?.className).toContain("text-rx-amber")
    const input = screen.getByLabelText("Tokens")
    fireEvent.change(input, { target: { value: "c" } })
    fireEvent.keyDown(input, { key: "Enter" })
    expect(root?.getAttribute("data-shaking")).toBe("true")
  })
})
