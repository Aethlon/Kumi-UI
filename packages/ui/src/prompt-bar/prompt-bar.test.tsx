import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PromptBar } from "./prompt-bar"
import { promptBarVariants } from "./prompt-bar.variants"

afterEach(cleanup)

describe("PromptBar", () => {
  it("renders the prompt field with agent-console defaults", () => {
    render(<PromptBar />)
    expect(screen.getByLabelText("Prompt")).toBeTruthy()
    expect(screen.getByPlaceholderText("Ask anything…")).toBeTruthy()
    expect(screen.getByText("send")).toBeTruthy()
  })

  it("submits on Enter via the composed PromptComposer", () => {
    const onSubmit = vi.fn()
    render(<PromptBar onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Prompt")
    fireEvent.change(field, { target: { value: "summarise the logs" } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("summarise the logs")
  })

  it("swaps send for stop while streaming", () => {
    const onStop = vi.fn()
    render(<PromptBar streaming onStop={onStop} />)
    fireEvent.click(screen.getByRole("button", { name: "Stop generating" }))
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("exposes prompt-bar state on its wrapper", () => {
    const { container } = render(<PromptBar streaming variant="hero" />)
    const root = container.querySelector('[data-slot="prompt-bar"]')
    expect(root?.getAttribute("data-state")).toBe("streaming")
    expect(root?.getAttribute("data-variant")).toBe("hero")
    expect(root?.getAttribute("aria-busy")).toBe("true")
  })

  it("promptBarVariants maps compact/hero to shell padding", () => {
    expect(promptBarVariants({ variant: "compact" })).toContain("p-1.5")
    expect(promptBarVariants({ variant: "hero" })).toContain("p-3")
  })
})
