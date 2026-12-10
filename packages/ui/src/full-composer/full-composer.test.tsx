import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { FullComposer } from "./full-composer"
import Example from "./examples/full-composer"

describe("FullComposer", () => {
  it("renders title, mode selector and attach control", () => {
    render(<FullComposer />)
    expect(screen.getByText("New prompt")).toBeTruthy()
    expect(screen.getByRole("group", { name: "Agent mode" })).toBeTruthy()
    expect(screen.getByRole("button", { name: "Attach a file" })).toBeTruthy()
  })

  it("attaches the next pooled file as a removable chip", async () => {
    render(<FullComposer />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    expect(screen.getByText("brief.md")).toBeTruthy()
    fireEvent.click(screen.getByRole("button", { name: "Remove brief.md" }))
    await waitFor(() => expect(screen.queryByText("brief.md")).toBeNull())
  })

  it("submits text with the selected mode and attachments", () => {
    const onSubmit = vi.fn()
    render(<FullComposer onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole("button", { name: "Attach a file" }))
    fireEvent.change(screen.getByLabelText("Prompt"), { target: { value: "ship the composer" } })
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ text: "ship the composer", mode: "agent" }),
    )
    const payload = onSubmit.mock.calls[0][0] as { attachments: { name: string }[] }
    expect(payload.attachments.map((a) => a.name)).toEqual(["brief.md"])
  })

  it("tweens the footer between mode hints and the streaming state", () => {
    const { container, rerender } = render(<FullComposer defaultMode="plan" />)
    const root = container.querySelector('[data-slot="full-composer"]') as HTMLElement
    expect(root.getAttribute("data-mode")).toBe("plan")
    const footer = screen.getByText(/OUTLINES STEPS/).parentElement as HTMLElement
    expect(footer.className).toContain("s02-pop-in")
    rerender(<FullComposer defaultMode="plan" streaming />)
    expect(screen.getByText(/AGENT IS RUNNING/)).toBeTruthy()
    const streamingFooter = screen.getByText(/AGENT IS RUNNING/).parentElement as HTMLElement
    expect(streamingFooter.getAttribute("data-streaming")).toBe("true")
    expect(streamingFooter.querySelector(".s02-breathe")).toBeTruthy()
    expect(root.getAttribute("data-streaming")).toBe("true")
  })

  it("living example marks its autoplay state and hands over on interaction", () => {
    render(<Example />)
    const root = document.querySelector("[data-autoplay]") as HTMLElement
    expect(root.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-autoplay")).toBe("handed-over")
  })
})
