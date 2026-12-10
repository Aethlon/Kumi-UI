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
})
