import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { PromptActions } from "./prompt-actions"
import { promptActionsVariants } from "./prompt-actions.variants"

afterEach(cleanup)

describe("PromptActions", () => {
  it("renders context children before the send button", () => {
    render(
      <PromptActions onSubmit={() => {}} canSend>
        <span>Agent mode</span>
      </PromptActions>
    )
    expect(screen.getByText("Agent mode")).toBeTruthy()
    expect(screen.getByRole("button", { name: "Send message" })).toBeTruthy()
  })

  it("fires send, and hides attach until onAttach is given", () => {
    const onSubmit = vi.fn()
    const { rerender } = render(<PromptActions onSubmit={onSubmit} canSend />)
    expect(screen.queryByRole("button", { name: "Attach a file" })).toBeNull()
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    const onAttach = vi.fn()
    rerender(<PromptActions onSubmit={onSubmit} onAttach={onAttach} canSend />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
  })

  it("swaps to stop while streaming and keeps stop enabled", () => {
    const onStop = vi.fn()
    const { container } = render(<PromptActions streaming canSend={false} onStop={onStop} onSubmit={() => {}} />)
    const stop = screen.getByRole("button", { name: "Stop generating" }) as HTMLButtonElement
    expect(stop.disabled).toBe(false)
    const root = container.querySelector('[data-slot="prompt-actions"]')
    expect(root?.getAttribute("data-state")).toBe("streaming")
    expect(root?.getAttribute("aria-busy")).toBe("true")
    expect(screen.getByRole("status").textContent).toBe("Agent running")
    fireEvent.click(stop)
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("disables send when canSend is false and not streaming", () => {
    render(<PromptActions canSend={false} onSubmit={() => {}} />)
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("promptActionsVariants maps compact to tighter gap", () => {
    expect(promptActionsVariants({ variant: "compact" })).toContain("gap-1")
  })
})
