/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { fireEvent, render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import Example from "./examples/document-viewer"
import { DocumentViewer } from "./document-viewer"

const Story = () => <Example />

describe("document-viewer", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("turns pages with a staged reveal and a live page indicator", () => {
    const { container } = render(
      <DocumentViewer title="Handbook" pages={["Page one", "Page two", "Page three"]} />,
    )
    const root = container.querySelector('[data-slot="document-viewer"]')
    expect(root?.getAttribute("data-page")).toBe("0")
    expect(screen.getByText("Page one")).toBeTruthy()

    fireEvent.click(screen.getByRole("button", { name: "Next page" }))
    expect(root?.getAttribute("data-page")).toBe("1")
    expect(screen.getByText("2 / 3")).toBeTruthy()
    const turned = screen.getByText("Page two")
    expect(turned.className).toContain("s02-list-in")
    expect((turned as HTMLElement).style.animationDuration).toBe("250ms")

    fireEvent.click(screen.getByRole("button", { name: "Previous page" }))
    expect(root?.getAttribute("data-page")).toBe("0")
    expect(screen.getByText("1 / 3")).toBeTruthy()
  })

  it("follows a new defaultPage instead of freezing the first page", () => {
    const { container, rerender } = render(
      <DocumentViewer title="Handbook" pages={["One", "Two"]} defaultPage={0} />,
    )
    rerender(<DocumentViewer title="Handbook" pages={["One", "Two"]} defaultPage={1} />)
    expect(container.querySelector('[data-slot="document-viewer"]')?.getAttribute("data-page")).toBe(
      "1",
    )
    expect(screen.getByText("Two")).toBeTruthy()
  })

  it("disables paging at the ends and keeps controls at 44px on coarse pointers", () => {
    render(<DocumentViewer title="Handbook" pages={["Only"]} />)
    const previous = screen.getByRole("button", { name: "Previous page" }) as HTMLButtonElement
    const next = screen.getByRole("button", { name: "Next page" }) as HTMLButtonElement
    expect(previous.disabled).toBe(true)
    expect(next.disabled).toBe(true)
    expect(next.className).toContain("pointer-coarse:min-h-11")
  })

  it("renders the example in the autoplay state and hands over on pointer down", () => {
    const { container } = render(<Story />)
    const stage = container.querySelector("[data-autoplay]") as HTMLElement
    expect(stage?.getAttribute("data-autoplay")).toBe("static")
    fireEvent.pointerDown(stage)
    expect(stage.getAttribute("data-autoplay")).toBe("handed-over")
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
