import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { WritingAssistant } from "./writing-assistant"
import Example from "./examples/writing-assistant"

describe("WritingAssistant", () => {
  it("renders the initial draft with a char count", () => {
    const { container } = render(<WritingAssistant />)
    const textarea = screen.getByLabelText("Draft copy") as HTMLTextAreaElement
    expect(textarea.value).toContain("checkout retries")
    expect(screen.getByText(/CHARS/)).toBeTruthy()
    expect(container.querySelector('[data-slot="writing-assistant"]')).toBeTruthy()
  })

  it("marks the applied tone pressed and swaps the draft on a preset click", () => {
    const { container } = render(<WritingAssistant />)
    const concise = screen.getByRole("button", { name: "Concise" })
    expect(concise.getAttribute("aria-pressed")).toBe("false")
    expect(concise.className).toContain("min-h-11")
    fireEvent.click(concise)
    expect(concise.getAttribute("aria-pressed")).toBe("true")
    expect((screen.getByLabelText("Draft copy") as HTMLTextAreaElement).value).toContain("capped retries at 5")
    expect(
      container.querySelector('[data-slot="writing-assistant"]')?.getAttribute("data-active-suggestion"),
    ).toBe("Concise")
    expect(screen.getByText("Concise applied")).toBeTruthy()
  })

  it("clears the active tone when the draft is edited manually", () => {
    render(<WritingAssistant />)
    fireEvent.click(screen.getByRole("button", { name: "Formal" }))
    expect(screen.getByRole("button", { name: "Formal" }).getAttribute("aria-pressed")).toBe("true")
    fireEvent.change(screen.getByLabelText("Draft copy"), { target: { value: "Edited by hand" } })
    expect(screen.getByRole("button", { name: "Formal" }).getAttribute("aria-pressed")).toBe("false")
  })

  it("toggles dictation with a pressed state and a printed Listening pill", () => {
    const { container } = render(<WritingAssistant />)
    const dictate = screen.getByRole("button", { name: /dictation/i })
    fireEvent.click(dictate)
    expect(dictate.getAttribute("aria-pressed")).toBe("true")
    expect(screen.getAllByText("Listening").length).toBeGreaterThan(0)
    expect(container.querySelector('[data-slot="writing-assistant"]')?.getAttribute("data-dictating")).toBe("true")
    fireEvent.click(dictate)
    expect(dictate.getAttribute("aria-pressed")).toBe("false")
  })

  it("drives the preset text from a controlled activeSuggestion", () => {
    const onDraftChange = vi.fn()
    const { rerender } = render(
      <WritingAssistant draft="original" onDraftChange={onDraftChange} activeSuggestion={null} onActiveSuggestionChange={() => undefined} />,
    )
    rerender(
      <WritingAssistant draft="original" onDraftChange={onDraftChange} activeSuggestion="Formal" onActiveSuggestionChange={() => undefined} />,
    )
    expect(onDraftChange).toHaveBeenCalledWith(expect.stringContaining("root-cause verification"))
  })
})

describe("WritingAssistantExample", () => {
  it("renders its canonical example under reduced motion", () => {
    const { container } = render(<Example />)
    expect((screen.getByLabelText("Draft copy") as HTMLTextAreaElement).value).toContain("checkout retries")
    expect(container.querySelector("[data-example='writing-assistant']")).toBeTruthy()
  })

  it("hands the loop over on interaction", () => {
    const { container } = render(<Example />)
    const root = container.querySelector("[data-example='writing-assistant']") as Element
    fireEvent.pointerDown(root)
    expect(root.getAttribute("data-handover")).toBe("true")
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Example />)
    const attrs = ["aria-labelledby", "aria-describedby"]
    for (const element of container.querySelectorAll(attrs.map((a) => `[${a}]`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(`#${id}`) ?? document.getElementById(id)
          expect(target, `${attr}=${id} resolves`).toBeTruthy()
        }
      }
    }
  })
})
