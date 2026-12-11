/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { Dropzone } from "./dropzone"
import Example from "./examples/dropzone"

const Story = () => <Example />

describe("dropzone", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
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

describe("Dropzone micro-interactions", () => {
  it("stages file rows and prints every status word beside its colored dot", () => {
    const { container } = render(<Dropzone />)
    const dropArea = screen.getByText(/Drop files here/).closest("[role='button']") as HTMLElement
    expect(dropArea.className).toContain("duration-200")
    expect(dropArea.className).toContain("ease-[var(--ease-snappy)]")
    expect(dropArea.className).toContain("focus-visible:ring-3")
    expect(dropArea.className).toContain("active:scale-[0.99]")

    const rows = container.querySelectorAll("[data-status]")
    expect(rows.length).toBe(3)
    for (const row of Array.from(rows)) {
      expect(row.className).toContain("s02-list-in")
    }
    expect(container.textContent).toContain("DONE")
    expect(container.textContent).toContain("UPLOADING 64%")
    expect(container.textContent).toContain("FAILED")
    expect(container.innerHTML).toContain("bg-rx-emerald")
    expect(container.innerHTML).toContain("bg-rx-sky")
    expect(container.innerHTML).toContain("bg-rx-rose")
  })

  it("gives remove and retry 44px mobile targets and removes the row on click", () => {
    const { container } = render(<Dropzone />)
    const remove = screen.getByRole("button", { name: "Remove spans-corrupt.csv" })
    expect(remove.className).toContain("min-h-11")
    const retry = screen.getByRole("button", { name: "Retry spans-corrupt.csv" })
    expect(retry.className).toContain("min-h-11")
    fireEvent.click(retry)
    expect(container.querySelectorAll('[data-status="done"]').length).toBe(2)
    expect(container.querySelectorAll('[data-status="error"]').length).toBe(0)
    fireEvent.click(remove)
    expect(screen.queryByText("spans-corrupt.csv")).toBeNull()
  })

  it("marks the drop area while dragging over", () => {
    const { container } = render(<Dropzone initialFiles={[]} />)
    const dropArea = screen.getByText(/Drop files here/).closest("[role='button']") as HTMLElement
    fireEvent.dragOver(dropArea)
    expect(dropArea.getAttribute("data-drag-over")).toBe("true")
    expect(dropArea.className).toContain("border-foreground")
    fireEvent.dragLeave(dropArea)
    expect(container.querySelector("[data-drag-over]")).toBeNull()
  })
})
