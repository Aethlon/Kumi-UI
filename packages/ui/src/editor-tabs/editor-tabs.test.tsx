/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { fireEvent, screen } from "@testing-library/react"

import { EditorTabs } from "./editor-tabs"
import Example from "./examples/editor-tabs"

const Story = () => <Example />

describe("editor-tabs", () => {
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

  it("marks dirty tabs in words, exposes a touch-visible close, and moves with arrows", () => {
    const onClose = vi.fn()
    render(
      <EditorTabs
        tabs={[
          { id: "1", label: "settings.tsx", dirty: true },
          { id: "2", label: "tokens.ts" },
        ]}
        defaultActiveId="1"
        onClose={onClose}
      />,
    )
    const first = screen.getByRole("tab", { name: /settings\.tsx/ })
    expect(first.getAttribute("aria-selected")).toBe("true")
    expect(screen.getByText("unsaved changes")).toBeTruthy()
    const close = screen.getByRole("button", { name: "Close settings.tsx" })
    expect(close.className).toContain("min-h-11")
    expect(close.className).toContain("sm:opacity-0")
    fireEvent.keyDown(first, { key: "ArrowRight" })
    expect(screen.getByRole("tab", { name: /tokens\.ts/ }).getAttribute("aria-selected")).toBe("true")
    fireEvent.click(close)
    expect(onClose).toHaveBeenCalledWith("1")
  })
})
