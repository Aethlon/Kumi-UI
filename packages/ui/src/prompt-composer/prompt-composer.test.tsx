import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptComposer } from "./prompt-composer"
import Example from "./examples/prompt-composer"

describe("prompt-composer", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("submits trimmed text on Enter and clears the field", () => {
    const onSubmit = vi.fn()
    render(<PromptComposer defaultValue="  run the eval  " onSubmit={onSubmit} />)
    fireEvent.keyDown(screen.getByLabelText("Prompt"), { key: "Enter" })
    expect(onSubmit).toHaveBeenCalledWith("run the eval")
    expect((screen.getByLabelText("Prompt") as HTMLTextAreaElement).value).toBe("")
  })

  it("reveals attachments inline and collapses them when removed", () => {
    const { container, rerender } = render(
      <PromptComposer attachments={<span>file.png</span>} />
    )
    const tray = container.querySelector('[data-state="open"]')
    expect(tray).toBeTruthy()
    expect(tray?.getAttribute("aria-hidden")).toBe("false")
    expect(tray?.className).toContain("[grid-template-rows:1fr]")

    rerender(<PromptComposer />)
    const closed = container.querySelector('[data-state="closed"]')
    expect(closed).toBeTruthy()
    expect(closed?.getAttribute("aria-hidden")).toBe("true")
    expect(closed?.className).toContain("[grid-template-rows:0fr]")
    expect(closed?.className).toContain("motion-reduce:transition-none")
  })

  it("blocks submit while streaming", () => {
    const onSubmit = vi.fn()
    render(<PromptComposer defaultValue="draft" streaming onStop={() => {}} onSubmit={onSubmit} />)
    fireEvent.keyDown(screen.getByLabelText("Prompt"), { key: "Enter" })
    expect(onSubmit).not.toHaveBeenCalled()
  })
})
