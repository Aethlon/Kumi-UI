import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { CodeComposer } from "./code-composer"

describe("CodeComposer", () => {
  it("renders language chips with TypeScript pressed and the language badge", () => {
    render(<CodeComposer />)
    expect(screen.getByRole("button", { name: "Python" }).getAttribute("aria-pressed")).toBe("false")
    expect(screen.getByRole("button", { name: "TypeScript" }).getAttribute("aria-pressed")).toBe("true")
    expect(screen.getByText("typescript")).toBeTruthy()
    expect(screen.getByLabelText("Code snippet")).toBeTruthy()
  })

  it("inserts a fenced code block into the prompt and submits all three fields", () => {
    const onSubmit = vi.fn()
    render(<CodeComposer onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole("button", { name: "Python" }))
    fireEvent.change(screen.getByLabelText("Code snippet"), { target: { value: "print(total)" } })
    fireEvent.click(screen.getByRole("button", { name: /Insert code block/ }))
    const prompt = screen.getByLabelText("Prompt") as HTMLTextAreaElement
    expect(prompt.value).toContain("```python")
    expect(prompt.value).toContain("print(total)")
    fireEvent.click(screen.getByRole("button", { name: "Send message" }))
    const payload = onSubmit.mock.calls[0][0] as { prompt: string; code: string; language: string }
    expect(payload.language).toBe("Python")
    expect(payload.code).toBe("print(total)")
    expect(payload.prompt).toContain("```python")
  })

  it("disables Insert until code exists", () => {
    render(<CodeComposer />)
    expect((screen.getByRole("button", { name: /Insert code block/ }) as HTMLButtonElement).disabled).toBe(true)
  })

  it("marks readiness, announces the language, and pops the footer", () => {
    const { container } = render(<CodeComposer defaultCode="x = 1" />)
    const root = container.querySelector('[data-slot="code-composer"]') as HTMLElement
    expect(root.getAttribute("data-state")).toBe("ready")
    expect(
      container.querySelector('[data-slot="code-composer-language"]')?.getAttribute("aria-live"),
    ).toBe("polite")
    expect(screen.getByText(/READY TO INSERT/).className).toContain("s02-pop-in")
    expect(screen.getByLabelText("Code snippet").className).toContain("overscroll-contain")
  })
})
