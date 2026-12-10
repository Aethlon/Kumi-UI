import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { PromptLibrary } from "./prompt-library"
import Example from "./examples/prompt-library"

const TEMPLATES = [
  { id: "summarize", title: "Summarize", template: "Summarize {{topic}} for {{audience}}." },
  { id: "plain", title: "Plain", template: "No variables here." },
]

describe("prompt-library", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Example />)
    expect(container).toBeTruthy()
  })

  it("fills variables and reports readiness in the preview", () => {
    const onUse = vi.fn()
    const { container } = render(<PromptLibrary templates={TEMPLATES} onUse={onUse} />)
    const meter = container.querySelector('[data-slot="prompt-library-progress"] > div') as HTMLElement
    expect(meter.style.width).toBe("0%")
    expect(screen.getByText("2 TO FILL")).toBeTruthy()
    expect((screen.getByRole("button", { name: "Use prompt" }) as HTMLButtonElement).disabled).toBe(true)

    fireEvent.change(screen.getByLabelText("topic"), { target: { value: "relay logs" } })
    expect(meter.style.width).toBe("50%")

    fireEvent.change(screen.getByLabelText("audience"), { target: { value: "on-call" } })
    expect(meter.style.width).toBe("100%")
    expect(screen.getByText("READY")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Use prompt" }))
    expect(onUse).toHaveBeenCalledWith("Summarize relay logs for on-call.")
  })

  it("keeps a template with no variables ready", () => {
    render(<PromptLibrary templates={[TEMPLATES[1]]} />)
    expect(screen.getByText("READY")).toBeTruthy()
    expect(screen.getByText("No variables — ready to use as-is.")).toBeTruthy()
  })
})
