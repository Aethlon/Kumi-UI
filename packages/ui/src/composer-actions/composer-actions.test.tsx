import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { ComposerActions } from "./composer-actions"
import { composerActionsVariants } from "./composer-actions.variants"

afterEach(cleanup)

describe("ComposerActions", () => {
  it("fires attach and send handlers", () => {
    const onAttach = vi.fn()
    const onSubmit = vi.fn()
    render(<ComposerActions onAttach={onAttach} onSubmit={onSubmit} canSend />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onAttach).toHaveBeenCalledTimes(1)
    expect(onSubmit).toHaveBeenCalledTimes(1)
  })

  it("hides attach/mic until handlers are provided", () => {
    render(<ComposerActions onSubmit={() => {}} />)
    expect(screen.queryByRole("button", { name: "Attach a file" })).toBeNull()
    expect(screen.queryByRole("button", { name: "Voice input" })).toBeNull()
  })

  it("toggles the mic pressed state", () => {
    render(<ComposerActions onMic={() => {}} onSubmit={() => {}} />)
    const mic = screen.getByRole("button", { name: "Voice input" })
    expect(mic.getAttribute("aria-pressed")).toBe("false")
    fireEvent.click(mic)
    expect(screen.getByRole("button", { name: "Voice input" }).getAttribute("aria-pressed")).toBe("true")
  })

  it("disables send when canSend is false", () => {
    render(<ComposerActions onSubmit={() => {}} canSend={false} />)
    expect((screen.getByRole("button", { name: "Send message" }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("swaps send for stop while streaming", () => {
    const onStop = vi.fn()
    render(<ComposerActions streaming onStop={onStop} onSubmit={() => {}} />)
    fireEvent.click(screen.getByRole("button", { name: "Stop generating" }))
    expect(onStop).toHaveBeenCalledTimes(1)
  })

  it("composerActionsVariants maps sm to tighter gap", () => {
    expect(composerActionsVariants({ size: "sm" })).toContain("gap-1")
  })
})
