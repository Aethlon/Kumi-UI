/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, describe, expect, it } from "vitest"

import { FileUpload } from "./file-upload"
import Example from "./examples/file-upload"

afterEach(cleanup)

const Story = () => <Example />

describe("file-upload", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("supports controlled files and removes them with a 44px button", () => {
    const file = new File(["hello"], "notes.txt", { type: "text/plain" })
    const { container, rerender } = render(<FileUpload files={[file]} />)
    expect(screen.getByText("notes.txt")).toBeTruthy()
    expect(screen.getByText("1 file queued")).toBeTruthy()
    expect(container.querySelector('[data-slot="file-upload-list"]')?.className).toContain("grid-rows-[1fr]")
    const remove = screen.getByRole("button", { name: "Remove notes.txt" })
    expect(remove.className).toContain("min-h-11")
    expect(remove.className).toContain("min-w-11")
    expect(remove.className).toContain("focus-visible:ring-3")
    rerender(<FileUpload files={[]} />)
    expect(screen.queryByText("notes.txt")).toBeNull()
    expect(container.querySelector('[data-slot="file-upload-list"]')?.className).toContain("grid-rows-[0fr]")
  })

  it("marks the dropzone while dragging over it", () => {
    const { container } = render(<FileUpload label="Drop files here" />)
    const zone = screen.getByRole("button", { name: "Drop files here" })
    fireEvent.dragOver(zone)
    expect(zone.getAttribute("data-dragging")).toBe("true")
    expect(container.querySelector('[data-slot="file-upload"]')?.getAttribute("data-dragging")).toBe("true")
    fireEvent.dragLeave(zone)
    expect(zone.getAttribute("data-dragging")).toBeNull()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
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
