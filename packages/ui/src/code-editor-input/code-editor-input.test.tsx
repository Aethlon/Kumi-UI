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
