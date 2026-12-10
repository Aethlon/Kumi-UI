import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PromptField } from "./prompt-field"
import { promptFieldVariants } from "./prompt-field.variants"

afterEach(cleanup)

describe("PromptField", () => {
  it("defaults to the Prompt label and agent placeholder", () => {
    render(<PromptField />)
    expect(screen.getByLabelText("Prompt")).toBeTruthy()
    expect(screen.getByPlaceholderText("Message the agent…")).toBeTruthy()
  })

  it("submits trimmed text on Enter", () => {
    const onSubmit = vi.fn()
    render(<PromptField onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Prompt")
    fireEvent.change(field, { target: { value: "  run the eval  " } })
    fireEvent.keyDown(field, { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("run the eval")
  })

  it("blocks submit while streaming", () => {
    const onSubmit = vi.fn()
    const { container } = render(<PromptField onSubmit={onSubmit} streaming defaultValue="draft" />)
    fireEvent.keyDown(screen.getByLabelText("Prompt"), { key: "Enter" })
    expect(onSubmit).not.toHaveBeenCalled()
    expect(container.querySelector('[data-slot="prompt-field"]')?.getAttribute("data-state")).toBe("streaming")
  })

  it("keeps Shift+Enter as a newline", () => {
    const onSubmit = vi.fn()
    render(<PromptField onSubmit={onSubmit} />)
    const field = screen.getByLabelText("Prompt")
    fireEvent.change(field, { target: { value: "line" } })
    fireEvent.keyDown(field, { key: "Enter", shiftKey: true })
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it("promptFieldVariants defaults to the bare in-shell surface", () => {
    expect(promptFieldVariants()).toContain("bg-transparent")
    expect(promptFieldVariants()).toContain("max-h-50")
  })
})
