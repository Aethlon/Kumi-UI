import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it, vi } from "vitest"

import { CodeEditorInput } from "./code-editor-input"

afterEach(cleanup)

describe("CodeEditorInput", () => {
  it("renders a language badge and line numbers for multi-line code", () => {
    const { container } = render(<CodeEditorInput label="Snippet" language="ts" defaultValue={"one\ntwo\nthree"} />)
    expect(screen.getByText("ts")).toBeTruthy()
    expect(screen.getByText("Ln 3 / 13 chars")).toBeTruthy()
    const gutter = container.querySelector('[aria-hidden="true"]')
    expect(gutter?.textContent).toContain("3")
  })

  it("confirms a copy click", async () => {
    render(<CodeEditorInput label="Snippet" defaultValue="code" />)
    fireEvent.click(screen.getByRole("button", { name: "Copy code" }))
    expect(await screen.findByRole("button", { name: /copied/i })).toBeTruthy()
    expect(screen.getByText("Copied to clipboard")).toBeTruthy()
  })

  it("presses the copy button at 0.98 and restages its confirmation", async () => {
    render(<CodeEditorInput label="Snippet" defaultValue="code" />)
    const button = screen.getByRole("button", { name: "Copy code" })
    expect(button.className).toContain("active:scale-[0.98]")
    expect(button.className).toContain("max-sm:min-h-11")
    expect(button.className).toContain("duration-150")

    fireEvent.click(button)
    const copiedButton = await screen.findByRole("button", { name: /copied/i })
    expect(copiedButton.querySelector(".s02-pop-in")).toBeTruthy()
    const message = screen.getByText("Copied to clipboard")
    expect(message.className).toContain("s02-pop-in")
    expect(message.querySelector(".bg-rx-emerald")).toBeTruthy()

    // Editing resets the confirmation back to the copy action.
    fireEvent.change(screen.getByLabelText("Snippet"), { target: { value: "code!" } })
    expect(screen.getByRole("button", { name: "Copy code" })).toBeTruthy()
    expect(screen.queryByText("Copied to clipboard")).toBeNull()
  })

  it("fires onValueChange on edit and tab-indents", () => {
    const onValueChange = vi.fn()
    render(<CodeEditorInput label="Snippet" defaultValue="ab" onValueChange={onValueChange} />)
    const field = screen.getByLabelText("Snippet")
    fireEvent.change(field, { target: { value: "abc" } })
    expect(onValueChange).toHaveBeenCalledWith("abc")
    ;(field as HTMLTextAreaElement).setSelectionRange(3, 3)
    fireEvent.keyDown(field, { key: "Tab" })
    expect(onValueChange).toHaveBeenLastCalledWith("abc  ")
  })
})
